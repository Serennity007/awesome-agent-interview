# 64 Papers Every Agent Engineer Should Know

> 读论文的目标不是背结论，而是能在面试里说清：**它解决什么问题、核心机制是什么、代价是什么、什么场景不适用。**
>
> 建议用“三遍法”：第一遍读摘要/图/结论；第二遍读方法；第三遍复现关键公式或实验。每篇整理成 5 行卡片。

## A. LLM 基础与高效推理（17）

| # | Paper | Venue | 为什么读 |
|---|---|---|---|
| 1 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) | NeurIPS 2017 | Transformer 的起点，必须能默写结构 |
| 2 | [BERT](https://arxiv.org/abs/1810.04805) | NAACL 2019 | 双向预训练与 MLM，理解 encoder 路线 |
| 3 | [GPT-3: Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) | NeurIPS 2020 | in-context learning 与 scaling 的里程碑 |
| 4 | [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361) | arXiv 2020 | 参数量/数据/计算的幂律关系 |
| 5 | [Chinchilla](https://arxiv.org/abs/2203.15556) | NeurIPS 2022 | compute-optimal，约 20 tokens/param |
| 6 | [LLaMA](https://arxiv.org/abs/2302.13971) | arXiv 2023 | 开源 LLM 的工程配方 |
| 7 | [Llama 2](https://arxiv.org/abs/2307.09288) | arXiv 2023 | 训练/对齐/安全卡片的完整披露 |
| 8 | [DeepSeek-V3](https://arxiv.org/abs/2412.19437) | arXiv 2024 | MoE + MLA + FP8 训练的系统实践 |
| 9 | [Qwen3](https://arxiv.org/abs/2505.09388) | arXiv 2025 | 2025 年开源模型训练与推理路线 |
| 10 | [FlashAttention](https://arxiv.org/abs/2205.14135) | NeurIPS 2022 | IO-aware 精确注意力，推理优化必读 |
| 11 | [FlashAttention-2](https://arxiv.org/abs/2307.08691) | arXiv 2023 | 并行度与工作划分的进一步优化 |
| 12 | [vLLM / PagedAttention](https://arxiv.org/abs/2309.06180) | SOSP 2023 | KV Cache 分页与高吞吐 serving |
| 13 | [GQA](https://arxiv.org/abs/2305.13245) | EMNLP 2023 | 多查询注意力的工程折中 |
| 14 | [Fast Transformer Decoding (MQA)](https://arxiv.org/abs/1911.02150) | arXiv 2019 | 解码阶段 KV Cache 的带宽瓶颈 |
| 15 | [RoFormer / RoPE](https://arxiv.org/abs/2104.09864) | arXiv 2021 | 旋转位置编码与长上下文扩展 |
| 16 | [GPTQ](https://arxiv.org/abs/2210.17323) | ICLR 2023 | 训练后 4-bit 量化 |
| 17 | [AWQ](https://arxiv.org/abs/2306.00978) | MLSys 2024 | 激活感知量化，保留关键权重 |

## B. 后训练与对齐（7）

| # | Paper | Venue | 为什么读 |
|---|---|---|---|
| 18 | [LoRA](https://arxiv.org/abs/2106.09685) | ICLR 2022 | 低秩适配的原理与工程 |
| 19 | [QLoRA](https://arxiv.org/abs/2305.14314) | NeurIPS 2023 | 4-bit 基座 + LoRA + paged optimizer |
| 20 | [PPO](https://arxiv.org/abs/1707.06347) | arXiv 2017 | RLHF 的优化器基础 |
| 21 | [InstructGPT](https://arxiv.org/abs/2203.02155) | NeurIPS 2022 | RLHF 三阶段范式 |
| 22 | [DPO](https://arxiv.org/abs/2305.18290) | NeurIPS 2023 | 跳过奖励模型的偏好优化 |
| 23 | [DeepSeekMath / GRPO](https://arxiv.org/abs/2402.03300) | arXiv 2024 | 群体相对策略优化 |
| 24 | [Constitutional AI](https://arxiv.org/abs/2212.08073) | arXiv 2022 | 用原则与 AI 反馈做对齐 |

## C. 推理、规划与工具（9）

| # | Paper | Venue | 为什么读 |
|---|---|---|---|
| 25 | [Chain-of-Thought](https://arxiv.org/abs/2201.11903) | NeurIPS 2022 | 逐步推理的起点与边界 |
| 26 | [Self-Consistency](https://arxiv.org/abs/2203.11171) | ICLR 2023 | 多路径投票提升准确率 |
| 27 | [ReAct](https://arxiv.org/abs/2210.03629) | ICLR 2023 | Agent 循环的经典范式 |
| 28 | [Reflexion](https://arxiv.org/abs/2303.11366) | NeurIPS 2023 | 语言化反思与自我改进 |
| 29 | [Toolformer](https://arxiv.org/abs/2302.04761) | NeurIPS 2023 | 模型自学调用工具 |
| 30 | [Tree of Thoughts](https://arxiv.org/abs/2305.10601) | NeurIPS 2023 | 思维树与搜索 |
| 31 | [LATS](https://arxiv.org/abs/2310.04406) | ICML 2024 | 语言 Agent + MCTS |
| 32 | [ReWOO](https://arxiv.org/abs/2305.18323) | arXiv 2023 | 推理与观察解耦，降低 token |
| 33 | [Plan-and-Solve](https://arxiv.org/abs/2305.04091) | ACL 2023 | 先计划再执行的提示范式 |

## D. Agent 架构与多 Agent（8）

| # | Paper | Venue | 为什么读 |
|---|---|---|---|
| 34 | [Voyager](https://arxiv.org/abs/2305.16291) | arXiv 2023 | 开放世界具身 Agent + 技能库 |
| 35 | [Generative Agents](https://arxiv.org/abs/2304.03442) | UIST 2023 | 记忆、反思、计划的社会模拟 |
| 36 | [ToolLLM](https://arxiv.org/abs/2307.16789) | ICLR 2024 | 大规模 API 工具调用训练 |
| 37 | [AutoGen](https://arxiv.org/abs/2308.08155) | COLM 2024 | 多 Agent 对话编排 |
| 38 | [MetaGPT](https://arxiv.org/abs/2308.00352) | ICLR 2024 | SOP 驱动的多 Agent 协作 |
| 39 | [CoALA](https://arxiv.org/abs/2309.02427) | arXiv 2023 | 语言 Agent 的认知架构框架 |
| 40 | [A Survey on LLM-based Autonomous Agents](https://arxiv.org/abs/2308.11432) | arXiv 2023 |  Agent 研究全景 |
| 41 | [The Rise and Potential of LLM Agents](https://arxiv.org/abs/2309.07864) | arXiv 2023 | 另一篇高引综述，互补阅读 |

## E. RAG、记忆与检索（9）

| # | Paper | Venue | 为什么读 |
|---|---|---|---|
| 42 | [RAG](https://arxiv.org/abs/2005.11401) | NeurIPS 2020 | 检索增强生成的原始论文 |
| 43 | [Lost in the Middle](https://arxiv.org/abs/2307.03172) | TACL 2024 | 长上下文的位置偏差 |
| 44 | [MemGPT](https://arxiv.org/abs/2310.08560) | arXiv 2023 | 上下文分页与长期记忆 |
| 45 | [GraphRAG](https://arxiv.org/abs/2404.16130) | arXiv 2024 | 图 + 社区摘要的全局问答 |
| 46 | [Self-RAG](https://arxiv.org/abs/2310.11511) | ICLR 2024 | 自反思检索与生成 |
| 47 | [Corrective RAG](https://arxiv.org/abs/2401.15884) | arXiv 2024 | 检索质量差时纠正 |
| 48 | [RAPTOR](https://arxiv.org/abs/2401.18059) | ICLR 2024 | 递归摘要树索引 |
| 49 | [HyDE](https://arxiv.org/abs/2212.10496) | ACL 2023 | 用假设答案做零样本检索 |
| 50 | [DPR](https://arxiv.org/abs/2004.04906) | EMNLP 2020 | 稠密检索的双塔基础 |

## F. 评测与基准（9）

| # | Paper | Venue | 为什么读 |
|---|---|---|---|
| 51 | [RAGAS](https://arxiv.org/abs/2309.15217) | EACL 2024 | RAG 自动评测指标 |
| 52 | [WebArena](https://arxiv.org/abs/2307.13854) | ICLR 2024 | 真实网页 Agent 环境 |
| 53 | [SWE-bench](https://arxiv.org/abs/2310.06770) | ICLR 2024 | 真实 GitHub issue 修复基准 |
| 54 | [AgentBench](https://arxiv.org/abs/2308.03688) | ICLR 2024 | 多环境 Agent 评测 |
| 55 | [τ-bench](https://arxiv.org/abs/2406.12045) | arXiv 2024 | 工具-用户多轮交互基准 |
| 56 | [GAIA](https://arxiv.org/abs/2311.12983) | ICLR 2024 | 通用助手真实任务基准 |
| 57 | [OSWorld](https://arxiv.org/abs/2404.07972) | NeurIPS 2024 | 真实操作系统 Computer Use |
| 58 | [WebVoyager](https://arxiv.org/abs/2401.13919) | ICML 2024 | 端到端多模态网页 Agent |
| 59 | [Agent-as-a-Judge](https://arxiv.org/abs/2410.10934) | arXiv 2024 | 用 Agent 评 Agent |

## G. Agentic RL 与前沿（5）

| # | Paper | Venue | 为什么读 |
|---|---|---|---|
| 60 | [DeepSeek-R1](https://arxiv.org/abs/2501.12948) | arXiv 2025 | 纯 RL 激发推理能力 |
| 61 | [TheAgentCompany](https://arxiv.org/abs/2412.14161) | arXiv 2024 | 真实企业任务 Agent 基准 |
| 62 | [Search-R1](https://arxiv.org/abs/2503.09516) | arXiv 2025 | 搜索 + RL 的多步训练 |
| 63 | [ReTool](https://arxiv.org/abs/2504.11536) | arXiv 2025 | 工具使用的策略 RL |
| 64 | [WebThinker](https://arxiv.org/abs/2504.21776) | arXiv 2025 | 深度研究 Agent 的 RL 训练 |

## 怎么读（面试导向）

1. **先读问题**：这篇论文解决什么失败模式？没有它之前大家怎么做？
2. **记住机制图**：能在白板上画出 3-5 个模块和箭头。
3. **记一个数字**：提升多少、成本多少、在哪个 benchmark 上。
4. **记一个局限**：作者自己说的、或你推断的失败场景。
5. **连到面试题**：它对应本仓库哪一道题？例如 vLLM → KV Cache/PagedAttention。

## 延伸：非论文但必读

- [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [OpenAI: A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)
- [Google: Agents whitepaper](https://www.kaggle.com/whitepaper-agents)
- [12-Factor Agents](https://github.com/humanlayer/12-factor-agents)
- [Model Context Protocol spec](https://modelcontextprotocol.io/specification)
- [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)

---

[← 返回题库索引](question-bank.md) · [项目实战 →](projects.md)
