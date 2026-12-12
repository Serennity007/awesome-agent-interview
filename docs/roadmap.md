# Roadmap · 从 0 到 Agent 面试

> 三条路线：**7 天冲刺**（面试在即）、**30 天系统准备**（校招/转行）、**90 天作品集**（社招/进阶）。
>
> 原则：先建立框架，再补细节；每学一个概念，必须能落到一道题或一个项目。

## 岗位地图

| 岗位 | 核心考察 | 重点章节 | 作品集 |
|---|---|---|---|
| Agent 应用工程师 | 工具、RAG、编排、评测 | 02/04/05/06/10/12/15/16 | 一个可用的 Agent 产品 |
| LLM 算法工程师 | 训练、后训练、推理、评测 | 01/03/08/09/10/14/16 | 微调/RL 实验 + 评测 |
| AI Infra 工程师 | 推理、显存、并行、 serving | 01/09/10 | 推理服务 benchmark |
| FDE / AI 产品工程师 | 需求、方案、交付、ROI | 02/06/10/12/15 | 客户场景落地案例 |
| Agent 研究员 | 规划、记忆、多 Agent、RL | 03/07/08 + 论文 | 复现 + 新实验 |

## 7 天冲刺

| Day | 上午 | 下午 | 晚上 |
|---|---|---|---|
| 1 | LLM 基础 Q1-Q8 | Agent 基础 Q1-Q9 | 手写 attention |
| 2 | Agent 基础 Q10-Q17 | 规划与反思 | 自测 36 题 |
| 3 | RAG 全链路 | 工具与 MCP | 手写 KV Cache |
| 4 | 记忆与上下文 | 多 Agent | 系统设计 2 题 |
| 5 | 训练与 RL 基础 | 推理与部署 | 手写 LoRA/采样 |
| 6 | 评测与可观测 | 安全与注入 | 模拟面试 1 |
| 7 | 错题复盘 | 系统设计 3 题 | 模拟面试 2 |

**7 天目标：** 能流畅回答 36 道必背题；能画 3 个系统设计；能手写 4 段代码。

## 30 天系统准备

### Week 1：地基

- Transformer/注意力/位置编码/训练显存。
- 手写 attention、KV Cache、采样。
- 读论文：Attention、Chinchilla、FlashAttention、vLLM。
- 产出：一页 LLM 基础 cheat sheet。

### Week 2：Agent 与 RAG

- Agent 循环、工具、MCP、记忆、上下文工程。
- RAG 全链路：解析、chunk、embedding、混合检索、rerank、评测。
- 产出：一个带引用、可评测的 RAG demo。
- 读论文：ReAct、Toolformer、RAG、Lost in the Middle、MemGPT。

### Week 3：工程与系统设计

- 多 Agent、编排、human-in-the-loop、可观测性。
- 推理 serving：vLLM、KV Cache、量化、容量规划。
- 系统设计：企业 RAG、coding agent、deep research、客服。
- 产出：2 个系统设计白板稿 + 1 个压测报告。

### Week 4：评测、安全与面试

- Eval 体系、LLM judge、Agent 评测、CI 门禁。
- Prompt injection、权限、沙箱、OWASP。
- 模拟面试、简历项目打磨、行为题。
- 产出：评测报告 + 项目 README + 3 分钟项目介绍。

## 90 天作品集

| 阶段 | 目标 | 交付 |
|---|---|---|
| Day 1-30 | 基础 + 一个 RAG 应用 | 可运行 demo + 评测 |
| Day 31-60 | Agent 工程 + 工具/MCP | 带工具、记忆、审批的 Agent |
| Day 61-75 | 训练/后训练或 Infra | 微调实验或 serving benchmark |
| Day 76-90 | 系统设计 + 开源 | 技术报告 + GitHub 项目 |

**作品集标准：**
- 有明确问题、架构图、评测数据、失败案例。
- 能说清取舍：为什么不用更简单的方案。
- 代码可运行、README 可复现、有 trace/截图。
- 至少一个项目能讲 10 分钟不重复。

## 每日 routine（建议）

- 30 min：复习 5 道旧题（间隔重复）。
- 60 min：学 1 个新主题 + 做笔记。
- 60 min：动手（代码/项目/论文复现）。
- 30 min：自测/写面试答案。
- 15 min：记录一个问题到错题本。

## 自评表

| 能力 | 0 分 | 1 分 | 2 分 | 3 分 |
|---|---|---|---|---|
| LLM 基础 | 只会名词 | 能解释 attention | 能推导/估算 | 能读源码/改结构 |
| Agent | 会用框架 | 能设计工具/循环 | 能处理失败/评测 | 能设计平台 |
| RAG | 会调 API | 能调 chunk/召回 | 能做混合/rerank/评测 | 能做企业级权限/更新 |
| 训练 | 知道 SFT | 会 LoRA | 懂 DPO/GRPO | 能设计 Agentic RL |
| Infra | 会部署 | 懂 KV Cache | 能压测/容量规划 | 能优化 kernel/调度 |
| 系统设计 | 没做过 | 能画架构 | 能讲取舍 | 能扛追问 |
| 表达 | 说不清 | 能答定义 | 有结构/数字 | 能引导面试 |

**目标：** 核心岗位至少 2 分，优势项 3 分；不要所有都 1 分。

---

[← 题库索引](question-bank.md) · [面试流程 →](interview-loop.md) · [项目实战 →](projects.md)


