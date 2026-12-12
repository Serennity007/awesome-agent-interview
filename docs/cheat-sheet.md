# Cheat Sheet · 一页纸公式与模板

> 面试前 10 分钟扫一遍。所有公式都按“能白板写出来”的精度整理。

## 1. Attention

```text
Attention(Q,K,V) = softmax(QKᵀ / √d_k) V
```

- 复杂度：`O(n² d)`；注意力矩阵 `O(n²)`。
- 因果掩码：上三角 `-inf`。
- 多头：每个头独立 `d_k = d/h`，拼接后投影。

## 2. KV Cache

```text
KV bytes = 2 × layers × kv_heads × head_dim × seq_len × batch × bytes
```

- 7B / 32 层 / 32 头 / 128 dim / 4k / FP16 ≈ 2.1 GB（batch=1）。
- GQA：`kv_heads` 减少 → 缓存按比例下降。
- 量化到 FP8/INT8：再减半/四分之一。

## 3. 训练显存（粗略）

| 项目 | 字节/参数 |
|---|---:|
| 权重 BF16 | 2 |
| 梯度 BF16 | 2 |
| Adam m/v FP32 | 8 |
| FP32 master | 4 |
| **合计** | **~16** |

- 7B ≈ 112 GB + 激活 + 通信 buffer。
- LoRA：只存适配器 + 激活；基座不存梯度/优化器。
- ZeRO-1/2/3 分别切优化器/梯度/参数。

## 4. 量化与推理

- GPTQ/AWQ：4-bit 权重，GPU 推理。
- GGUF：2-8-bit，CPU/端侧。
- FP8：H100+，训练/推理。
- 投机解码：草稿 k 个 token，大模型并行验证；分布不变（正确实现）。

## 5. 关键指标

```text
TTFT   = 首 token 时间（prefill + 排队）
TPOT   = 每输出 token 时间（decode）
Goodput = 满足 SLA 的有效吞吐
成本/请求 = 输入 token×单价 + 输出 token×单价 + 工具费用
```

## 6. 容量估算

```text
所需 GPU ≈ QPS × (输入 token / prefill_tps + 输出 token / decode_tps)
           × 峰值系数 × (1 + 冗余/碎片)
```

- 峰值系数 2-3；冗余 N+1；碎片 20-30%。
- 用压测校准，不要只用理论值。

## 7. LoRA

```text
y = Wx + (α/r) · B A x
```

- `A: r×d`，`B: d×r`；B 初始化为 0。
- 参数量：`r × (d_in + d_out)` 每层。
- 常见 `r=8-64`，`α=16-32`。

## 8. DPO

```text
L = -log σ( β log π(y_w|x)/π_ref(y_w|x)
           - β log π(y_l|x)/π_ref(y_l|x) )
```

- 不需要奖励模型；依赖偏好对质量。

## 9. GRPO

```text
A_i = (r_i - mean(r_group)) / std(r_group)
```

- 组内相对优势，不需要 critic；适合可验证奖励。
- 全对/全错时优势为 0，需要难度采样。

## 10. RAG 指标

```text
Recall@k = 前 k 中相关文档数 / 全部相关文档数
MRR      = 1 / 第一个相关结果的排名
nDCG@k   = DCG@k / IDCG@k
RRF      = Σ 1/(k + rank_i)，k 常取 60
```

- 生成：faithfulness、answer relevancy、context precision/recall。
- 端到端：任务成功率、采纳率、P95、单任务成本。

## 11. Agent 循环（伪代码）

```python
while not done and steps < max_steps and cost < budget:
    observation = env.observe()
    action = llm(history, tools, observation)
    if action.is_final:
        break
    result = execute(action, sandbox=True)
    history.append(result)
```

## 12. 工具 Schema 模板

```json
{
  "name": "search_orders",
  "description": "Search orders by user id and date range. Read-only. Use when the user asks about order status; do not use for refunds.",
  "parameters": {
    "type": "object",
    "properties": {
      "user_id": {"type": "string", "description": "Internal user id, not email"},
      "from": {"type": "string", "format": "date"},
      "to": {"type": "string", "format": "date"}
    },
    "required": ["user_id"],
    "additionalProperties": false
  }
}
```

## 13. RAG Prompt 模板

```text
Answer using only the evidence below.
Cite sources as [id]. If evidence is insufficient, say "I don't know".

Evidence:
[id] ...
[id] ...

Question: ...
```

## 14. 安全 Checklist

- [ ] 工具最小权限、读/写分离
- [ ] 高风险动作人工审批
- [ ] 代码执行沙箱、网络白名单
- [ ] 工具返回内容视为不可信数据
- [ ] 输入/输出护栏、PII 脱敏
- [ ] 审计日志、可回放
- [ ] 预算/步数/超时上限
- [ ] 红队与回归

## 15. 数字记忆卡

| 数字 | 含义 |
|---|---|
| 20 tokens/param | Chinchilla compute-optimal |
| 16 bytes/param | Adam + BF16 训练显存粗估 |
| 2 bytes | BF16 权重 |
| 60 | RRF 常用 k |
| 1.5 / 0.75 | BM25 k1 / b 默认值 |
| 0.9 | top-p 常用阈值 |
| 50 | top-k 常用阈值 |

## 16. 一句话区分

- **Agent vs Workflow**：谁决定下一步。
- **RAG vs 微调**：外部知识 vs 行为/风格。
- **MCP vs Function Calling**：协议 vs 模型输出格式。
- **PRM vs ORM**：过程奖励 vs 结果奖励。
- **pass@k vs pass^k**：至少一次成功 vs 每次都成功。
- **Prefill vs Decode**：compute-bound vs memory-bound。

---

[← 面试流程](interview-loop.md) · [题库索引](question-bank.md) · [项目实战 →](projects.md)
