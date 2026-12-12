# 09 · 推理、部署与 AI Infra

> 高频指数：★★★★☆ · 适用：Infra / 算法 / 平台 · 建议复习：2 小时
>
> Agent 的体验最终落在推理系统上：TTFT、并发、成本、长上下文。这一节要能用数字和公式回答。

## Q1. Prefill 和 Decode 有什么区别？

| 阶段 | 输入 | 计算特征 | 瓶颈 |
|---|---|---|---|
| Prefill | 整段 prompt | 矩阵乘，高度并行 | Compute-bound |
| Decode | 每次 1 个 token | 矩阵向量乘，串行 | Memory-bound |

- Prefill 决定 **TTFT**（首 token 延迟）；Decode 决定 **TPOT**（每 token 时间）和吞吐。
- Decode 每步都要读取全部权重和 KV Cache，算力利用率低，所以 batch 越大越划算。
- 优化方向不同：Prefill 用 chunked prefill/并行；Decode 用 continuous batching/PagedAttention/量化。

**追问：** 为什么 decode 是 memory-bound？每生成一个 token 要把模型权重读一遍，计算量远小于访存量；GPU 算力吃不满。

---

## Q2. KV Cache 的显存怎么算？

```text
KV bytes = 2 × layers × kv_heads × head_dim × seq_len × batch × bytes_per_elem
```

- 以 LLaMA-2 7B 为例：32 层、32 头、head_dim 128、FP16、4k 序列：
  `2 × 32 × 32 × 128 × 4096 × 2 ≈ 2.1 GB`（batch=1）。
- GQA 把 `kv_heads` 从 32 降到 8，KV 直接降到 1/4。
- 长上下文/大 batch 时，KV 可能超过模型权重；这就是 PagedAttention、KV 量化、驱逐策略的动机。
- 估算容量时要给权重、KV、激活、碎片留余量（通常 20-30%）。

**追问：** 为什么 batch 增大吞吐但延迟可能变差？KV 读取和调度竞争增加，单请求的 TPOT 可能上升；要做取舍。

---

## Q3. PagedAttention 和 Continuous Batching 解决了什么？

- **PagedAttention**：把 KV Cache 切成固定大小的 block，用页表映射，按需分配；减少碎片，支持共享前缀。
- **Continuous Batching**：请求完成即退出、新请求随时加入，而不是等整批结束；显著提升 GPU 利用率。
- 两者结合让 vLLM 在高并发下吞吐大幅提升。
- 代价：调度复杂、block 管理开销、长请求可能影响短请求（需要公平调度）。

**追问：** 没有 PagedAttention 会怎样？KV 需要预分配最大长度，碎片和浪费严重，能并发多少请求受限。

---

## Q4. Prefix Caching / RadixAttention 是什么？

- 缓存相同前缀的 KV，后续请求直接复用，跳过重复 prefill。
- **RadixAttention**（SGLang）用基数树管理前缀，支持多请求共享、自动淘汰。
- 适合：固定系统提示、多轮对话、few-shot 示例、Agent 工具定义。
- 收益：降低 TTFT、提升吞吐；对长 system prompt 尤其明显。
- 注意：前缀必须完全一致；多租户要隔离缓存，避免侧信道。

**追问：** 为什么 Agent 特别适合 prefix caching？每轮都带相同的系统提示和工具 schema，只有尾部 observation 变化。

---

## Q5. 常见量化方法怎么选？

| 方法 | 精度 | 特点 | 适用 |
|---|---|---|---|
| GPTQ | 4/8-bit | 训练后量化，校准集敏感 | GPU 推理 |
| AWQ | 4-bit | 激活感知，保留关键权重 | GPU 推理 |
| GGUF | 2-8-bit | llama.cpp 生态，CPU/端侧 | 本地部署 |
| FP8 | 8-bit | 硬件支持，精度较好 | H100+ |
| INT8 | 8-bit | 通用，需校准 | 通用 |

- 量化收益：显存下降、带宽需求下降、吞吐提升；代价：精度损失、某些层敏感。
- 建议：先量化权重，再评估 KV Cache 量化；用业务评测集验证，不只看 perplexity。
- 长上下文/小模型对量化更敏感。

**追问：** 为什么 4-bit 量化后模型可能“变笨”？离群值/关键权重被压掉，注意力分布变化；AWQ/GPTQ 的校准和 group size 很关键。

---

## Q6. 投机解码（Speculative Decoding）是什么？

- 用小模型/草稿模型先快速生成 k 个候选 token，大模型一次并行验证，接受匹配的前缀。
- 数学上可保证输出分布与大模型一致（拒绝采样校正）。
- 收益：在草稿命中率高时显著加速 decode；草稿质量差时反而变慢。
- 变体：Medusa、EAGLE、lookahead decoding、self-speculative。
- 适合：大模型延迟敏感、草稿模型容易获得；不适合高并发满载场景（算力可能更紧张）。

**追问：** 投机解码会改变输出吗？正确实现下分布不变，只是采样路径不同；近似实现可能改变质量。

---

## Q7. 推理时 TP、PP、DP 怎么选？

- **TP**：层内切分，适合单机 NVLink；通信频繁，跨机不划算。
- **PP**：按层切分，适合跨机；有 pipeline bubble，需要多 micro-batch。
- **DP**：复制模型切请求，适合模型能单卡放下；吞吐扩展简单。
- **EP**：MoE 专家分片，依赖 all-to-all。
- 大模型多机：TP within node + PP across nodes + DP across replicas。
- 推理还要考虑 KV Cache 分片：TP 会切 KV 头，减少单卡显存。

**追问：** 为什么推理 TP 常比训练 TP 更常见？推理要低延迟，单请求无法靠 batch 填满；TP 能降低单请求延迟，但成本高。

---

## Q8. 推理服务的核心指标有哪些？

- **TTFT**：首 token 时间；受 prefill、排队、网络影响。
- **TPOT / ITL**：每输出 token 时间；受 decode、batch、KV 影响。
- **Throughput**：tokens/s、requests/s；看总吞吐还是单请求。
- **Goodput**：满足 SLA 的有效吞吐（不是所有 token 都算）。
- **P50/P95/P99 延迟**：尾延迟决定用户体验。
- **GPU 利用率 / 显存利用率 / KV 命中率**。
- **成本**：每百万 token 成本、每请求成本。

**追问：** 为什么高吞吐不等于低成本？如果为了吞吐牺牲延迟/浪费算力，单位有效请求成本可能更高；要看 goodput。

---

## Q9. Chunked Prefill 是什么？解决什么问题？

- 把长 prompt 的 prefill 切成多个 chunk，与 decode 请求交错调度。
- 避免一个长 prompt 阻塞所有 decode 请求，降低尾延迟。
- 需要处理 chunk 间的 KV 拼接和注意力边界。
- 适合长上下文/混合负载；短 prompt 收益不明显。
- 与 continuous batching 配合，提升整体公平性。

**追问：** Chunked prefill 会影响精度吗？正确实现不会；它只是把同一计算分块，注意力仍能看到完整前缀。

---

## Q10. MoE 推理的挑战是什么？

- 专家权重总量大，但每 token 只激活少数专家；显存占用高、计算量低。
- **路由**：token 分配到专家，需 all-to-all 通信；负载不均衡会导致热点。
- **显存**：所有专家都要驻留/换入换出；EP 分片是常见方案。
- **Batch**：不同 token 走不同专家，kernel 效率低；需要 group GEMM。
- **延迟**：路由/通信开销可能抵消稀疏计算的收益。
- 优化：专家并行、capacity factor、负载均衡损失、token dropping（谨慎）。

**追问：** 为什么 MoE 推理吞吐高但延迟不一定低？计算省了，但通信和路由复杂；小 batch 下优势不明显。

---

## Q11. 长上下文推理有哪些优化？

- **KV 压缩**：GQA/MLA、KV 量化、低秩投影。
- **KV 驱逐/稀疏**：只保留重要 token（H2O、SnapKV 等）；有损，要评估。
- **注意力优化**：FlashAttention、Ring Attention、稀疏/分块注意力。
- **前缀缓存**：复用系统提示/文档前缀。
- **分块处理**：map-reduce、层次摘要，避免单次超长。
- **调度**：chunked prefill、长请求隔离，避免阻塞短请求。

**追问：** 长上下文最贵的是哪部分？Prefill 的 O(n²) 注意力和 KV 显存；decode 每步还要读长 KV，带宽压力也大。

---

## Q12. vLLM、SGLang、TensorRT-LLM、llama.cpp 怎么选？

| 框架 | 优势 | 适用 |
|---|---|---|
| vLLM | 生态成熟、PagedAttention、易用 | 通用 GPU 服务 |
| SGLang | RadixAttention、结构化生成、性能强 | 高并发/Agent 场景 |
| TensorRT-LLM | NVIDIA 深度优化、极致性能 | 固定模型/生产 GPU |
| llama.cpp | CPU/端侧、GGUF、轻量 | 本地/边缘 |
| TGI | HF 生态、简单 | HF 模型服务 |

- 选型看：硬件、模型支持、延迟/吞吐目标、运维能力、社区。
- 先做小规模 benchmark，用真实流量分布测 TTFT/TPOT/goodput。

**追问：** 为什么不能只看官方 benchmark？负载、序列长度、batch、模型版本不同；必须用业务数据压测。

---

## Q13. LLM Gateway 的作用是什么？

- 统一接入多家模型 API（OpenAI/Anthropic/本地），屏蔽接口差异。
- **路由**：按任务/成本/延迟/可用性选模型。
- **限流/配额**：按用户/租户/密钥。
- **缓存**：语义缓存、精确缓存。
- **可观测**：token、成本、延迟、错误率。
- **降级/重试**：主模型失败切备用。
- **安全**：密钥管理、审计、内容护栏。

- 代表：LiteLLM、OpenRouter、内部网关。
- 风险：单点故障、路由错误、缓存越权。

**追问：** 网关会不会增加延迟？会，但通常远小于模型推理；用连接复用/流式/就近部署降低开销。

---

## Q14. 给定 QPS 和 SLA，如何估算 GPU 数量？

1. 估算平均输入/输出 token 数。
2. 测单卡在目标模型/量化下的 tokens/s（prefill 和 decode 分开）。
3. 计算每请求 GPU 时间：`prefill_tokens / prefill_tps + output_tokens / decode_tps`。
4. 乘 QPS 得总 GPU 秒/秒，即所需等效 GPU 数。
5. 加峰值系数（2-3x）、冗余（N+1）、碎片/调度损耗（20-30%）。
6. 用压测校准，不要只靠理论值。

**追问：** 为什么按平均 QPS 算会不够？流量有峰谷和突发；要按 P95/P99 峰值 + 弹性扩容设计。

---

## Q15. 推理成本优化清单有哪些？

- 模型：蒸馏/小模型路由/量化/剪枝。
- 缓存：prefix cache、语义缓存、工具结果缓存。
- 调度：continuous batching、chunked prefill、请求优先级。
- 上下文：裁剪、摘要、RAG 少而精。
- 输出：限制 max_tokens、结构化输出、早停。
- 硬件：合适 GPU、FP8、KV 量化。
- 采购：按需/预留/竞价实例组合。
- 监控：每请求成本、缓存命中率、GPU 利用率。

**追问：** 最容易被忽略的成本是什么？失败重试和长尾请求；它们可能占 20-30% 的无效开销。

---

## 自测清单

- [ ] 能区分 prefill/decode 的瓶颈
- [ ] 能算 KV Cache 显存
- [ ] 能解释 PagedAttention、continuous batching、prefix caching
- [ ] 能对比量化/投机解码/并行策略
- [ ] 能定义 TTFT/TPOT/goodput
- [ ] 能做容量规划和成本优化

---

[← 上一节：训练与 RL](08-training-and-rl.md) · [返回题库索引](../question-bank.md) · [下一节：评测与可观测性 →](10-evaluation-and-observability.md)
