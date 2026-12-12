# Projects · 12 个能讲 10 分钟的 Agent 项目

> 面试官不看你做了多少项目，只看你能不能把一个项目讲深：问题、方案、取舍、失败、指标。
>
> 下面每个项目都给了“最小可交付”和“加分项”，按 2-4 周估算。

## P1. 企业知识库 RAG（带引用与评测）

**问题：** 文档多、权限复杂、答案要可追溯。

**最小交付：**
- 解析 PDF/Word/网页；chunk + 元数据。
- 混合检索（向量 + BM25）+ rerank。
- 引用 + 拒答；100 条评测集。
- 指标：Recall@5、faithfulness、P95。

**加分：** 权限过滤、增量更新、表格问答、A/B。

**参考：** RAGFlow、LlamaIndex、RAGAS、pgvector。

**面试讲点：** 为什么混合检索？chunk 怎么调？权限怎么不泄露？

---

## P2. 内部 API 的 MCP Server

**问题：** 让 Agent 安全访问公司内部系统。

**最小交付：**
- 用官方 SDK 暴露 3-5 个工具（查询/创建/更新）。
- 工具 schema、错误码、权限、审计。
- 一个 Host 端到端 demo（Claude Desktop/Cursor/自写 client）。

**加分：** OAuth、速率限制、工具检索、审计日志。

**参考：** modelcontextprotocol/python-sdk、FastMCP、mcp-for-beginners。

**面试讲点：** MCP 与 function calling 的区别？如何防 tool poisoning？

---

## P3. Coding Agent（SWE-bench 子集）

**问题：** 自动修 GitHub issue。

**最小交付：**
- 仓库索引 + 相关文件检索。
- 读/写/测试工具；容器沙箱。
- 在 20 个 SWE-bench 样本上跑通，报告通过率/成本。

**加分：** LSP、diff 编辑、测试失败重试、PR 生成。

**参考：** SWE-agent、OpenHands、Aider、SWE-bench。

**面试讲点：** 大仓库上下文怎么选？测试反馈怎么用？如何防止改坏？

---

## P4. Deep Research Agent

**问题：** 多源检索、交叉验证、带引用报告。

**最小交付：**
- Planner + 并行搜索 + 证据抽取。
- claim-source 表；冲突标注。
- 生成带引用报告；20 个问题的评测。

**加分：** 来源信誉、时间过滤、图表、人工审阅。

**参考：** WebThinker、Search-R1、GPT Researcher。

**面试讲点：** 如何防止编造来源？冲突怎么处理？成本怎么控？

---

## P5. 浏览器 Agent

**问题：** 完成网页任务（填表/查询/预订）。

**最小交付：**
- Playwright + DOM/a11y 观察；点击/输入/等待。
- 3 个网站的任务脚本；成功率/步数统计。
- 域名白名单、凭据隔离。

**加分：** 视觉回退、弹窗恢复、并行会话。

**参考：** browser-use、Stagehand、Playwright MCP、WebVoyager。

**面试讲点：** DOM vs 截图？元素定位？失败恢复？合规？

---

## P6. 客服 Agent（含人工接管）

**问题：** 多轮对话、查订单、退款、转人工。

**最小交付：**
- 状态机 + RAG + 订单 API。
- 身份验证、退款审批、人工接管。
- 50 条对话评测：解决率、转人工率、错误承诺率。

**加分：** 坐席辅助、情绪识别、工单闭环。

**参考：** Dify、LangGraph、OpenAI Agents SDK。

**面试讲点：** 高风险动作怎么审批？怎么防止乱承诺？

---

## P7. 多 Agent 软件团队

**问题：** 从需求到代码/测试/文档。

**最小交付：**
- PM/Architect/Coder/Reviewer/Tester 五角色。
- 共享任务板 + 结构化消息。
- 一个小功能端到端；对比单 Agent 的成功率/成本。

**加分：** 代码所有权、PR 门禁、冲突解决。

**参考：** MetaGPT、ChatDev、AutoGen、CrewAI。

**面试讲点：** 多 Agent 真的更好吗？怎么评测？怎么防循环？

---

## P8. Agent 评测平台

**问题：** 团队需要持续评测 Agent，而不是拍脑袋。

**最小交付：**
- 数据集管理 + 并行运行器 + 规则/LLM judge。
- 报告：成功率、成本、延迟、回归 diff。
- 接入 CI；保存 trace。

**加分：** 人工校准、置信区间、生产采样。

**参考：** promptfoo、DeepEval、Langfuse、Phoenix。

**面试讲点：** 怎么防污染？judge 怎么校准？如何定位回归？

---

## P9. LLM Gateway

**问题：** 多模型接入、路由、限流、成本。

**最小交付：**
- OpenAI 兼容 API；2-3 个 provider 适配。
- 路由（成本/延迟）、重试/降级、token 统计。
- 压测报告：P95、成本、故障切换。

**加分：** 语义缓存、租户配额、审计。

**参考：** LiteLLM、OpenRouter。

**面试讲点：** 路由策略？缓存一致性？单点故障？

---

## P10. 推理服务 Benchmark

**问题：** 选型/容量规划需要真实数据。

**最小交付：**
- vLLM/SGLang 部署同一模型。
- 不同输入/输出长度、并发下的 TTFT/TPOT/吞吐。
- 容量估算与成本对比。

**加分：** 量化对比、prefix caching、chunked prefill。

**参考：** vLLM、SGLang、TensorRT-LLM、GenAI-Perf。

**面试讲点：** 为什么 decode 是 memory-bound？GQA 影响？怎么估 GPU？

---

## P11. 微调 + 评测（LoRA/DPO）

**问题：** 通用模型在领域任务上不够。

**最小交付：**
- 1000 条 SFT 数据 + LoRA 微调。
- 与 base 对比：任务指标、通用能力回归。
- 报告训练成本/显存/超参。

**加分：** DPO/GRPO、数据清洗、消融。

**参考：** LLaMA-Factory、unsloth、TRL、PEFT。

**面试讲点：** LoRA rank 怎么选？SFT 数据怎么构造？怎么防遗忘？

---

## P12. Agent 记忆系统

**问题：** 跨会话记住用户偏好，且可更新/删除。

**最小交付：**
- 事实抽取 + 结构化存储 + 向量检索。
- 冲突检测/版本化/TTL。
- 多会话评测：召回、准确、删除合规。

**加分：** 图记忆、多租户、记忆压缩。

**参考：** Mem0、Letta、Zep、Graphiti。

**面试讲点：** 记什么？怎么忘？怎么防污染/泄露？

---

## 作品集包装清单

- [ ] 一句话问题 + 目标用户
- [ ] 架构图（含数据流）
- [ ] 关键取舍（2-3 个）
- [ ] 评测数据（基线 vs 优化）
- [ ] 失败案例与修复
- [ ] 成本/延迟数字
- [ ] 可运行 demo / 视频
- [ ] README：quickstart、架构、评测、限制

---

[← 论文清单](papers.md) · [题库索引](question-bank.md) · [返回首页](../README.md)
