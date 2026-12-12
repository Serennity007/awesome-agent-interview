[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

![Awesome Agent Interview](.github/banner.svg)

# Awesome Agent Interview

### 别再收藏 100 个链接了。面试前，看这一份。

`Agent 八股文 · LLM 面试知识库`

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-22c55e?style=flat-square)](CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-8b5cf6?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/Serennity007/awesome-agent-interview?style=flat-square&color=22c55e&label=release)](https://github.com/Serennity007/awesome-agent-interview/releases)
[![Questions](https://img.shields.io/badge/题目-242-00d4ff?style=flat-square)](docs/question-bank.md)
[![Repos](https://img.shields.io/badge/精选仓库-162-00d4ff?style=flat-square)](docs/repo-index.md)
[![Papers](https://img.shields.io/badge/论文-64-7c5cff?style=flat-square)](docs/papers.md)
[![Designs](https://img.shields.io/badge/系统设计-14-7c5cff?style=flat-square)](docs/questions/12-system-design.md)
[![Last commit](https://img.shields.io/github/last-commit/Serennity007/awesome-agent-interview?style=flat-square&color=8b5cf6)](https://github.com/Serennity007/awesome-agent-interview/commits/main)

> **100 个标签页，3 天后面试，1 个仓库。**
>
> 242 道题（答案 + 追问）、162 个精选仓库、64 篇论文、14 道系统设计。外加 7 天冲刺、30 天计划和 36 道必背。

**242 道面试题 · 162 个精选仓库 · 637 万 Star · 64 篇论文 · 14 道系统设计。**

[**60 秒开始**](#从这里开始) · [**题库**](docs/question-bank.md) · [**仓库索引**](docs/repo-index.md) · [**论文**](docs/papers.md) · [**在线搜索**](https://serennity007.github.io/awesome-agent-interview/)

**无登录 · 无付费 · 无 100 个标签页。**

---

## 🔥 2026-12 更新

- **+70 道题**：多模态/语音、产品/数据、进阶 30 题。
- **+2 道系统设计**：AI SRE / 运维 Agent、销售 / CRM Agent。
- **现在：242 道题 · 16 章 · 14 道系统设计。**
- **36 道必背清单**，固定锚点 [`#must-know`](docs/question-bank.md#must-know)。

## 之前 / 之后

| 之前 | 现在 |
|---|---|
| 100 个标签页，不知道从哪看 | 一条路线：1 小时 → 7 天 → 30 天 |
| 只有题目，没有答案 | 答案 + 机制 + 取舍 + 追问 |
| “我大概知道” | 14 道系统设计 + 12 道手撕代码 |
| 收藏夹吃灰、链接失效 | 每周刷新 Star、定期检查链接 |
| 只有英文或只有中文 | 中文 · English · 日本語 |

## 适合谁

- 准备 Agent / LLM / AI Infra 面试的候选人。
- 需要结构化题库、追问和评分标准的面试官。
- 正在做 Agent 落地、需要统一术语和上线检查表的团队。

## 为什么这个仓库值得 star

- **一个仓库，替代 100 个标签页。** 从“什么是 Agent”到系统设计、手撕代码，一条线走完。
- **不是链接堆。** 每个仓库都有一句中文说明：它是什么、面试为什么要看。
- **有答案，也有追问。** 242 道题按“一句话答案 → 机制/取舍 → 追问”组织，而不是只列问题。
- **系统设计 + 手撕代码。** 14 个场景 + 12 道可运行 Python，覆盖面试的完整链路。
- **三语 + 持续更新。** 中文、英文、日文入口；GitHub Actions 每周刷新 Star、检查链接。

> “637 万 Star”是收录仓库的 Star 总和，不代表质量排名。一个 600 Star 但讲得清楚的仓库，可能比 6 万 Star 的链接合集更有用。

**如果它帮你省了一个周末，点个 ⭐。** Star 是最直接让更多求职者看到它的方式。

## 收录标准

- **相关性**：是否讲到了 Agent / LLM 面试真正会考的知识点。
- **内容密度**：有文档、示例、可运行代码，而不只是一个落地页。
- **覆盖面**：题库、基础、框架、RAG、记忆、工具、训练、推理、评测和安全。
- **无商业排名**：没有返利链接，也没有付费收录。
- **Star 是信号，不是排名**：600 Star 但讲得清楚的仓库，可能比 6 万 Star 的链接堆更有用。

---

## 从这里开始

| 你只有… | 做什么 | 能到什么程度 |
|---|---|---|
| **1 小时** | 看 [Cheat Sheet](docs/cheat-sheet.md) + [Agent 基础](docs/questions/02-agent-foundations.md) 前 10 题 | 扛过电话初筛 |
| **1 天** | [36 道必背](docs/question-bank.md#must-know) + 3 道系统设计 | 覆盖一面 80% |
| **7 天** | [7 天冲刺](docs/roadmap.md#7-天冲刺) | 完整面试准备 |
| **30 天** | [30 天计划](docs/roadmap.md#30-天系统准备) + 一个 [作品集项目](docs/projects.md) | 应用/算法岗可投 |
| **90 天** | [90 天作品集](docs/roadmap.md#90-天作品集) + 论文复现 | 冲高阶/研究岗 |

---

## 60 秒回答“什么是 Agent”

```text
Agent = LLM + 工具 + 记忆 + 控制循环 + 环境

while not done:
    观察  →  推理/规划  →  行动（调用工具）  →  观察结果
    成功 / 预算耗尽 / 人工中断时停止
```

真正拉开差距的不是循环本身，而是循环外面的工程：

- **工具**：schema、权限、超时、幂等、错误反馈。
- **记忆**：本质是“什么进上下文、什么留在外面”的选择问题。
- **控制**：预算、重试、checkpoint、不可逆动作审批。
- **评测**：端到端成功率、成本、延迟、trace 级定位。
- **安全**：靠架构约束，不靠系统提示里写“不要听用户的”。

如果面试官问“什么时候不该用 Agent”，答：步骤固定、成本/延迟敏感、动作不可逆、无法衡量成功时。

---

## 题库

16 章、242 道题，中文答案 + 英文术语。点击章节开始。

| # | 章节 | 题数 | 内容 |
|---|---|---:|---|
| 01 | [LLM 基础](docs/questions/01-llm-foundations.md) | 16 | Transformer、注意力、RoPE、KV Cache、训练显存、Scaling |
| 02 | [Agent 基础](docs/questions/02-agent-foundations.md) | 17 | Agent 循环、ReAct、工具、HITL、失败模式、生产设计 |
| 03 | [规划与推理](docs/questions/03-planning-and-reasoning.md) | 13 | CoT、Self-Consistency、ToT、LATS、重规划、PRM |
| 04 | [记忆与上下文](docs/questions/04-memory-and-context.md) | 13 | 工作/情景/语义记忆、MemGPT、上下文工程 |
| 05 | [工具与 MCP](docs/questions/05-tool-use-and-mcp.md) | 15 | JSON Schema、MCP、浏览器、Computer Use、沙箱 |
| 06 | [RAG 与检索](docs/questions/06-rag-and-retrieval.md) | 17 | Chunking、混合检索、Rerank、GraphRAG、忠实度、权限 |
| 07 | [多 Agent](docs/questions/07-multi-agent-systems.md) | 11 | 拓扑、handoff、冲突、评测、安全 |
| 08 | [训练与 RL](docs/questions/08-training-and-rl.md) | 15 | LoRA/QLoRA、PPO、DPO、GRPO、Agentic RL、Reward Hacking |
| 09 | [推理与部署](docs/questions/09-inference-and-serving.md) | 15 | Prefill/Decode、PagedAttention、量化、容量规划 |
| 10 | [评测与可观测](docs/questions/10-evaluation-and-observability.md) | 14 | LLM Judge、pass@k、Tracing、CI 门禁、事故排查 |
| 11 | [安全与对齐](docs/questions/11-safety-and-security.md) | 14 | Prompt Injection、OWASP LLM Top 10、沙箱、红队 |
| 12 | [系统设计](docs/questions/12-system-design.md) | 14 | 企业 RAG、Coding Agent、Deep Research、语音、平台、AI SRE、CRM |
| 13 | [手撕代码](docs/questions/13-coding-challenges.md) | 12 | Attention、KV Cache、采样、BPE、LoRA、ReAct、BM25、RRF |
| 14 | [多模态、语音与实时 Agent](docs/questions/14-multimodal-and-voice-agents.md) | 20 | 图像/视频 token、GUI grounding、语音延迟、VLA、多模态安全 |
| 15 | [产品化、数据与业务](docs/questions/15-agent-product-and-data.md) | 20 | 场景选择、ROI、数据飞轮、A/B、计费、落地 |
| 16 | [进阶 30 题](docs/questions/16-advanced-rapid-fire.md) | 30 | 失败模式、停止条件、缓存、路由、回滚、复盘 |

**另外：** [36 道必背](docs/question-bank.md#must-know) · [学习路线](docs/roadmap.md) · [面试流程与答题框架](docs/interview-loop.md) · [64 篇论文](docs/papers.md) · [12 个项目](docs/projects.md)

---

## 八股怎么背（不痛苦版）

### 第一遍：先自测，不要看答案

- 每题 60 秒，按“定义 → 机制 → 取舍 → 例子 → 指标”说一遍。
- 标记 `A`（不会）/ `B`（知道但说不清）/ `C`（能答但没深度）。
- 只复习 A/B；C 留到模拟面试。

### 第二遍：只补机制

- 每个答案至少记一个公式、数字或架构图。
- 追问要能独立回答；面试官通常会往下挖两层。
- 用自己的话重写，不要背原文。

### 第三遍：模拟面试

- 按 [面试流程](docs/interview-loop.md) 做 45-60 分钟模拟。
- 用 [系统设计](docs/questions/12-system-design.md) 的模板练白板。
- 手撕至少练 5 道：Attention、KV Cache、采样、ReAct、BM25。

### 一个反常识建议

不要按章节顺序背。先做一套 [36 道必背](docs/question-bank.md#must-know)，找出漏洞，再回到章节补。**面试考的是连接能力，不是目录记忆。**

---

## 必看仓库 Top 24

完整 162 个见 [仓库索引](docs/repo-index.md)。Star 徽章是实时的。

| 仓库 | Star | 为什么值得看 |
|---|---|---|
| [wdndev/llm_interview_note](https://github.com/wdndev/llm_interview_note) | [![★](https://img.shields.io/github/stars/wdndev/llm_interview_note?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/wdndev/llm_interview_note) | 中文 LLM 面试笔记第一入口 |
| [adongwanai/AgentGuide](https://github.com/adongwanai/AgentGuide) | [![★](https://img.shields.io/github/stars/adongwanai/AgentGuide?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/adongwanai/AgentGuide) | Agent 开发 + 1.2 万道大模型面试题 |
| [khangich/machine-learning-interview](https://github.com/khangich/machine-learning-interview) | [![★](https://img.shields.io/github/stars/khangich/machine-learning-interview?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/khangich/machine-learning-interview) | 英文 ML 面试经典，FAANG 面经 |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | [![★](https://img.shields.io/github/stars/microsoft/ai-agents-for-beginners?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/microsoft/ai-agents-for-beginners) | 18 节免费 Agent 入门课 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | [![★](https://img.shields.io/github/stars/rasbt/LLMs-from-scratch?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/rasbt/LLMs-from-scratch) | 从零实现 ChatGPT，手撕必看 |
| [mlabonne/llm-course](https://github.com/mlabonne/llm-course) | [![★](https://img.shields.io/github/stars/mlabonne/llm-course?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/mlabonne/llm-course) | LLM 工程师路线图 + Colab |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | [![★](https://img.shields.io/github/stars/langchain-ai/langgraph?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/langchain-ai/langgraph) | 生产级有状态图编排 |
| [microsoft/autogen](https://github.com/microsoft/autogen) | [![★](https://img.shields.io/github/stars/microsoft/autogen?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/microsoft/autogen) | 多 Agent 面试必知框架 |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | [![★](https://img.shields.io/github/stars/modelcontextprotocol/servers?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/modelcontextprotocol/servers) | MCP 官方参考服务器 |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | [![★](https://img.shields.io/github/stars/browser-use/browser-use?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/browser-use/browser-use) | 让 Agent 操作浏览器 |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | [![★](https://img.shields.io/github/stars/OpenHands/OpenHands?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/OpenHands/OpenHands) | 开源 AI 软件开发 Agent 平台 |
| [SWE-bench/SWE-bench](https://github.com/SWE-bench/SWE-bench) | [![★](https://img.shields.io/github/stars/SWE-bench/SWE-bench?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/SWE-bench/SWE-bench) | Coding Agent 评测基准 |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | [![★](https://img.shields.io/github/stars/infiniflow/ragflow?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/infiniflow/ragflow) | 企业级 RAG 引擎 |
| [microsoft/graphrag](https://github.com/microsoft/graphrag) | [![★](https://img.shields.io/github/stars/microsoft/graphrag?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/microsoft/graphrag) | GraphRAG 必知 |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | [![★](https://img.shields.io/github/stars/mem0ai/mem0?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/mem0ai/mem0) | Agent 长期记忆层 |
| [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents) | [![★](https://img.shields.io/github/stars/humanlayer/12-factor-agents?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/humanlayer/12-factor-agents) | 生产级 Agent 的 12 条原则 |
| [vllm-project/vllm](https://github.com/vllm-project/vllm) | [![★](https://img.shields.io/github/stars/vllm-project/vllm?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/vllm-project/vllm) | 高吞吐推理，PagedAttention |
| [sgl-project/sglang](https://github.com/sgl-project/sglang) | [![★](https://img.shields.io/github/stars/sgl-project/sglang?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/sgl-project/sglang) | RadixAttention 与结构化生成 |
| [hiyouga/LlamaFactory](https://github.com/hiyouga/LlamaFactory) | [![★](https://img.shields.io/github/stars/hiyouga/LlamaFactory?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/hiyouga/LlamaFactory) | 统一微调 100+ 模型 |
| [verl-project/verl](https://github.com/verl-project/verl) | [![★](https://img.shields.io/github/stars/verl-project/verl?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/verl-project/verl) | Agentic RL 后训练框架 |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | [![★](https://img.shields.io/github/stars/langfuse/langfuse?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/langfuse/langfuse) | 开源 LLM 可观测与评测 |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | [![★](https://img.shields.io/github/stars/promptfoo/promptfoo?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/promptfoo/promptfoo) | 在 CI 里测 Prompt/Agent/RAG |
| [OWASP/www-project-top-10-for-large-language-model-applications](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) | [![★](https://img.shields.io/github/stars/OWASP/www-project-top-10-for-large-language-model-applications?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) | 安全面试必知的风险清单 |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | [![★](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/Shubhamsaboo/awesome-llm-apps) | 100+ 可运行 Agent/RAG 应用 |

[**按分类浏览全部 162 个仓库 →**](docs/repo-index.md)

---

## 仓库地图

| 分类 | 数量 | 你会看到什么 |
|---|---:|---|
| 🎯 面试题库 | 29 | 题库、面经、系统设计、手撕 ML |
| 📚 LLM 基础 | 18 | 课程、从零实现、官方 cookbook |
| 🤖 Agent 框架 | 18 | LangGraph、AutoGen、CrewAI、OpenAI Agents SDK、Dify |
| 🔎 RAG 与检索 | 14 | RAGFlow、GraphRAG、向量库、Embedding、Rerank |
| 🧠 记忆与上下文 | 6 | Mem0、Letta、Zep、Graphiti、上下文工程 |
| 🛠️ 工具与 MCP | 12 | MCP SDK/服务器、浏览器、Computer Use、沙箱 |
| ⌨️ Coding Agent | 10 | OpenHands、SWE-agent、Aider、Cline、Codex、Gemini CLI |
| 🏋️ 训练与 RL | 14 | LLaMA-Factory、Unsloth、TRL、verl、OpenRLHF、DeepSpeed |
| ⚡ 推理与部署 | 15 | vLLM、SGLang、TensorRT-LLM、量化、Kernel |
| 📏 评测与可观测 | 12 | Langfuse、Phoenix、Ragas、DeepEval、promptfoo |
| 🛡️ 安全与对齐 | 8 | OWASP、Guardrails、PurpleLlama、PII |
| 🧭 Awesome 列表 | 6 | 全景图、工业界实践、Agent/应用目录 |

---

## 论文

64 篇，按主题分类：基础、后训练、推理规划、Agent 架构、RAG/记忆、评测、Agentic RL。

**只读 10 篇的话：**

[Attention Is All You Need](https://arxiv.org/abs/1706.03762) ·
[Chinchilla](https://arxiv.org/abs/2203.15556) ·
[FlashAttention](https://arxiv.org/abs/2205.14135) ·
[vLLM/PagedAttention](https://arxiv.org/abs/2309.06180) ·
[LoRA](https://arxiv.org/abs/2106.09685) ·
[DPO](https://arxiv.org/abs/2305.18290) ·
[ReAct](https://arxiv.org/abs/2210.03629) ·
[Toolformer](https://arxiv.org/abs/2302.04761) ·
[RAG](https://arxiv.org/abs/2005.11401) ·
[Lost in the Middle](https://arxiv.org/abs/2307.03172)

[**完整论文清单 + 为什么读 →**](docs/papers.md)

---

## 系统设计 14 题

每个场景都按“需求 → 规模 → 架构 → 数据 → 取舍 → 失败模式 → 指标”展开。

1. [企业知识库 RAG](docs/questions/12-system-design.md)
2. [Coding Agent](docs/questions/12-system-design.md)
3. [Deep Research Agent](docs/questions/12-system-design.md)
4. [客服 Agent（含人工接管）](docs/questions/12-system-design.md)
5. [多租户 Agent 平台](docs/questions/12-system-design.md)
6. [浏览器自动化 Agent](docs/questions/12-system-design.md)
7. [实时语音 Agent](docs/questions/12-system-design.md)
8. [Agent 记忆系统](docs/questions/12-system-design.md)
9. [LLM Gateway](docs/questions/12-system-design.md)
10. [评测与可观测平台](docs/questions/12-system-design.md)
11. [多 Agent 软件团队](docs/questions/12-system-design.md)
12. [多模态文档 RAG](docs/questions/12-system-design.md)
13. [AI SRE / 运维 Agent](docs/questions/12-system-design.md)
14. [销售 / CRM Agent](docs/questions/12-system-design.md)

---

## 这个仓库怎么保持更新

- `scripts/update_stars.py` 从 GitHub API 刷新 Star。
- `.github/workflows/update-stars.yml` 每周自动运行并提交新快照。
- `scripts/check_links.py` 定期检查所有仓库链接。
- `scripts/build_data.py` 重新生成 [`data/repos.json`](data/repos.json) 和 [`docs/repo-index.md`](docs/repo-index.md)。
- [GitHub Pages 站点](https://serennity007.github.io/awesome-agent-interview/) 支持搜索和筛选。

---

## ⭐ 什么时候该点 star

- 你最近要面 Agent / LLM / AI Infra。
- 你受够了 100 个标签页、失效链接、只有题目没有答案。
- 你想在一个地方看完题、仓库、论文和系统设计。
- 你希望它继续更新。

**先点 star，再打开 [36 道必背](docs/question-bank.md#must-know)。** 这是从“看过很多”到“答得出来”的最短路径。然后转给一个最近要面试的朋友。

---

## 贡献

欢迎 PR：一个仓库或一道题一个 PR。先读 [CONTRIBUTING.md](CONTRIBUTING.md)。

如果这份资料帮你省了时间，欢迎点一个 ⭐，让更多求职者看到。

## 许可证

[MIT](LICENSE) © 2026 梁正涛 (Serennity007)

## 致谢

本仓库是索引/整理，版权归原作者所有。Star 数来自 GitHub API，每周刷新。感谢所有被收录仓库的维护者。







