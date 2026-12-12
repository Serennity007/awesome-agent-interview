# Question Bank · 242 道 Agent / LLM 面试题

> 16 个章节 · 242 道题（含 12 道手撕代码）· 14 道系统设计（另计）
>
> 每道题都按“一句话答案 → 机制/取舍 → 追问”组织。先自己答，再看答案；能说出追问，才算掌握。

## 章节导航

| # | 章节 | 题数 | 高频指数 | 适合岗位 |
|---|---|---:|---|---|
| 01 | [LLM 基础：Transformer、注意力与训练](questions/01-llm-foundations.md) | 16 | ★★★★★ | 算法 / 应用 / Infra |
| 02 | [Agent 基础：循环、工具与生产化](questions/02-agent-foundations.md) | 17 | ★★★★★ | 所有 Agent 岗 |
| 03 | [规划、推理与反思](questions/03-planning-and-reasoning.md) | 13 | ★★★★☆ | 算法 / 应用 |
| 04 | [记忆与上下文工程](questions/04-memory-and-context.md) | 13 | ★★★★★ | 应用 / 算法 |
| 05 | [工具调用、MCP 与 Computer Use](questions/05-tool-use-and-mcp.md) | 15 | ★★★★★ | 应用 / 平台 |
| 06 | [RAG 与检索](questions/06-rag-and-retrieval.md) | 17 | ★★★★★ | 应用 / 算法 / 数据 |
| 07 | [多 Agent 系统](questions/07-multi-agent-systems.md) | 11 | ★★★★☆ | 应用 / 算法 |
| 08 | [训练、后训练与 Agentic RL](questions/08-training-and-rl.md) | 15 | ★★★★☆ | 算法 / 训练 |
| 09 | [推理、部署与 AI Infra](questions/09-inference-and-serving.md) | 15 | ★★★★☆ | Infra / 算法 |
| 10 | [评测与可观测性](questions/10-evaluation-and-observability.md) | 14 | ★★★★★ | 所有岗位 |
| 11 | [安全、对齐与 Agent 风险](questions/11-safety-and-security.md) | 14 | ★★★★☆ | 所有岗位 |
| 12 | [Agent 系统设计](questions/12-system-design.md) | 14 场景 | ★★★★★ | 应用 / 架构 |
| 13 | [手撕代码与工程实现](questions/13-coding-challenges.md) | 12 题 | ★★★★☆ | 算法 / 应用 |
| 14 | [多模态、语音与实时 Agent](questions/14-multimodal-and-voice-agents.md) | 20 | ★★★★☆ | 应用 / 算法 / 端侧 |
| 15 | [Agent 产品化、数据与业务](questions/15-agent-product-and-data.md) | 20 | ★★★★★ | 应用 / FDE / 产品 |
| 16 | [进阶 30 题：面试追问速答](questions/16-advanced-rapid-fire.md) | 30 | ★★★★★ | 所有 Agent 岗 |

<a id="must-know"></a>
## 必背清单（36 题，按优先级）

| # | 问题 | 章节 |
|---|---|---|
| 1 | 什么是 Agent？和 Chatbot、Workflow 的区别 | [02](questions/02-agent-foundations.md) |
| 2 | 描述 Agent 循环并解释 ReAct | [02](questions/02-agent-foundations.md) |
| 3 | Function Calling 的完整链路 | [02](questions/02-agent-foundations.md) |
| 4 | 什么时候不该用 Agent | [02](questions/02-agent-foundations.md) |
| 5 | Agent 的典型失败模式与对策 | [02](questions/02-agent-foundations.md) |
| 6 | 如何设计生产级 Agent | [02](questions/02-agent-foundations.md) |
| 7 | 手写 Self-Attention | [01](questions/01-llm-foundations.md) / [13](questions/13-coding-challenges.md) |
| 8 | KV Cache 显存怎么算 | [01](questions/01-llm-foundations.md) / [09](questions/09-inference-and-serving.md) |
| 9 | MHA/MQA/GQA/MLA 的区别 | [01](questions/01-llm-foundations.md) |
| 10 | RoPE 与长上下文扩展 | [01](questions/01-llm-foundations.md) |
| 11 | Pre-LN/Post-LN、RMSNorm | [01](questions/01-llm-foundations.md) |
| 12 | 7B 模型训练显存估算 | [01](questions/01-llm-foundations.md) |
| 13 | CoT 为什么有效、何时无效 | [03](questions/03-planning-and-reasoning.md) |
| 14 | ReAct vs Plan-and-Execute vs Reflexion | [03](questions/03-planning-and-reasoning.md) |
| 15 | 多步推理的错误累积 | [03](questions/03-planning-and-reasoning.md) |
| 16 | 为什么大窗口还需要记忆系统 | [04](questions/04-memory-and-context.md) |
| 17 | 记忆的写入/检索/更新/遗忘 | [04](questions/04-memory-and-context.md) |
| 18 | 上下文工程是什么 | [04](questions/04-memory-and-context.md) |
| 19 | MCP 是什么？和 function calling 的区别 | [05](questions/05-tool-use-and-mcp.md) |
| 20 | MCP 的安全风险 | [05](questions/05-tool-use-and-mcp.md) |
| 21 | 工具太多怎么选 | [05](questions/05-tool-use-and-mcp.md) |
| 22 | RAG 全链路与 chunking | [06](questions/06-rag-and-retrieval.md) |
| 23 | 向量检索 vs BM25，为什么要混合 | [06](questions/06-rag-and-retrieval.md) |
| 24 | rerank 的作用 | [06](questions/06-rag-and-retrieval.md) |
| 25 | RAG 忠实度怎么评 | [06](questions/06-rag-and-retrieval.md) |
| 26 | 多 Agent 的收益、代价与适用 | [07](questions/07-multi-agent-systems.md) |
| 27 | LoRA/QLoRA 原理 | [08](questions/08-training-and-rl.md) |
| 28 | DPO 与 GRPO | [08](questions/08-training-and-rl.md) |
| 29 | LLM-as-a-Judge 的偏差 | [10](questions/10-evaluation-and-observability.md) |
| 30 | Prompt Injection 与 OWASP LLM Top 10 | [11](questions/11-safety-and-security.md) |
| 31 | 多模态 Agent 架构与 GUI grounding | [14](questions/14-multimodal-and-voice-agents.md) |
| 32 | 语音 Agent 的级联/端到端与延迟预算 | [14](questions/14-multimodal-and-voice-agents.md) |
| 33 | 如何选第一个 Agent 场景并算 ROI | [15](questions/15-agent-product-and-data.md) |
| 34 | 数据飞轮与线上 badcase 分析 | [15](questions/15-agent-product-and-data.md) |
| 35 | Agent 为什么会“越努力越错” | [16](questions/16-advanced-rapid-fire.md) |
| 36 | 如何设计停止条件与预算 | [16](questions/16-advanced-rapid-fire.md) |

## 怎么用这套题

### 第一遍：自测（不看答案）

- 每题给自己 60 秒，用“定义 → 机制 → 取舍 → 例子 → 指标”五步回答。
- 卡住的题标记为 `A`（完全不会）/ `B`（知道但说不清）/ `C`（能答但没深度）。
- 只复习 A/B，C 留到模拟面试。

### 第二遍：补机制

- 每个答案至少记住一个公式、一个数字或一个架构图。
- 追问部分要能独立回答；面试官通常会顺着追问往下挖两层。
- 把答案改写成自己的话，不要背原文。

### 第三遍：模拟面试

- 按 [面试流程](interview-loop.md) 做 45-60 分钟模拟。
- 用 [系统设计](questions/12-system-design.md) 的模板练白板。
- 用 [手撕代码](questions/13-coding-challenges.md) 练 3-5 道高频实现。

## 答题模板

**技术题：**
1. 一句话定义/结论。
2. 核心机制（2-4 步）。
3. 关键取舍/边界。
4. 真实例子或数字。
5. 怎么评测/监控。

**系统设计：**
需求 → 规模 → 架构 → 数据 → 取舍 → 失败模式 → 指标。

**行为题：** STAR（Situation/Task/Action/Result）+ 一个反思。

---

[← 返回首页](../README.md) · [学习路线 →](roadmap.md) · [面试流程 →](interview-loop.md)
