[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

![Awesome Agent Interview](.github/banner.svg)

# Awesome Agent Interview

### Stop memorizing. Start passing.

`Agent 八股文 · LLM 面试知识库 · Agent interview handbook`

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-22c55e?style=flat-square)](CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-8b5cf6?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/Serennity007/awesome-agent-interview?style=flat-square&color=22c55e&label=release)](https://github.com/Serennity007/awesome-agent-interview/releases)
[![Questions](https://img.shields.io/badge/questions-242-00d4ff?style=flat-square)](docs/question-bank.md)
[![Repos](https://img.shields.io/badge/curated_repos-162-00d4ff?style=flat-square)](docs/repo-index.md)
[![Papers](https://img.shields.io/badge/papers-64-7c5cff?style=flat-square)](docs/papers.md)
[![Designs](https://img.shields.io/badge/system_designs-14-7c5cff?style=flat-square)](docs/questions/12-system-design.md)
[![Last commit](https://img.shields.io/github/last-commit/Serennity007/awesome-agent-interview?style=flat-square&color=8b5cf6)](https://github.com/Serennity007/awesome-agent-interview/commits/main)

> **100 tabs open. Interview in three days. One repo.**
>
> 242 questions with answers and follow-ups, 162 hand-picked repositories, 64 papers and 14 system designs — plus a 7-day sprint, a 30-day plan and 36 must-know questions.

**242 interview questions · 162 curated repositories · 6.4M combined stars · 64 papers · 14 system designs.**

[**Start in 60 seconds**](#start-here) · [**Question bank**](docs/question-bank.md) · [**Repository index**](docs/repo-index.md) · [**Papers**](docs/papers.md) · [**Searchable site**](https://serennity007.github.io/awesome-agent-interview/)

**No login. No paywall. No 100-tab chaos.**

---

## 🔥 What's new · December 2026

- **+70 questions** across three new chapters: multimodal/voice, product/data, and advanced rapid-fire.
- **+2 system designs**: AI SRE / ops agent and sales / CRM agent.
- **Now 242 questions · 16 chapters · 14 system designs.**
- **36 must-know shortlist** with a stable [`#must-know`](docs/question-bank.md#must-know) anchor.

## Before / after

| Before | After |
|---|---|
| 100 tabs, no reading order | One roadmap: 1 hour → 7 days → 30 days |
| Question lists with no answers | Answer + mechanism + trade-off + follow-up |
| “I think I know it” | 14 system designs + 12 coding tasks |
| Stale link dumps | Weekly star refresh + scheduled link checks |
| English-only or Chinese-only | English · 简体中文 · 日本語 |

## Who it's for

- **Candidates** preparing for Agent / LLM / AI Infra interviews.
- **Interviewers** who need a structured question bank, follow-ups and a grading rubric.
- **Teams** building agents who want a shared vocabulary and a production checklist.

## Why this repo hits different

- **One repo instead of 100 tabs.** A structured path from “what is an agent” to system design and coding rounds.
- **Not another link dump.** Every repository has a Chinese note explaining what it is and why an interview candidate should read it.
- **Answers, not just questions.** 242 questions with a direct answer, the mechanism/trade-offs, and a follow-up an interviewer would actually ask.
- **System design included.** 14 full scenarios: enterprise RAG, coding agent, deep research, customer service, browser agent, voice agent, memory, gateway, eval platform, AI SRE and CRM.
- **Hands-on.** 12 coding challenges with runnable Python: attention, KV cache, sampling, BPE, LoRA, ReAct, BM25, RRF, DAG scheduling.
- **Fresh.** Star counts refresh weekly via GitHub Actions; link checks run on a schedule.

> The “6.4M combined stars” is the sum of the listed repositories, not a quality score. A 600-star repo with great explanations can be more useful than a 60k-star link collection.

**If this saves you a weekend of tab-hopping, [star the repo](https://github.com/Serennity007/awesome-agent-interview/stargazers).** It is the simplest signal that helps more candidates find it.

## How we curate

- **Relevance:** does it teach something an Agent / LLM interviewer actually probes?
- **Substance:** docs, examples and maintained code — not just a landing page.
- **Coverage:** interview banks, foundations, frameworks, RAG, memory, tools, training, inference, evaluation and safety.
- **No pay-to-play:** no affiliate links, no paid placement.
- **Stars are a signal, not the ranking.** A 600-star repo with clear explanations can beat a 60k-star link dump.

---

## Start here

| If you have… | Do this | Outcome |
|---|---|---|
| **1 hour** | Read the [Cheat Sheet](docs/cheat-sheet.md) + 10 questions from [Agent basics](docs/questions/02-agent-foundations.md) | Survive a screening call |
| **1 day** | [36 must-know questions](docs/question-bank.md#must-know) + 3 system designs | Cover 80% of a first technical round |
| **7 days** | [7-day sprint](docs/roadmap.md#7-天冲刺) | End-to-end interview prep |
| **30 days** | [30-day plan](docs/roadmap.md#30-天系统准备) + one [portfolio project](docs/projects.md) | Ready for applied-agent / LLM roles |
| **90 days** | [90-day portfolio](docs/roadmap.md#90-天作品集) + paper reproductions | Competitive for senior / research roles |

---

## The 60-second answer to “What is an agent?”

```text
Agent = LLM + tools + memory + a control loop + an environment

while not done:
    observe  →  reason/plan  →  act (tool call)  →  observe result
    stop on success, budget, or human interrupt
```

The important part is not the loop itself, but the **engineering around it**:

- **Tools** need schemas, permissions, timeouts, idempotency, and error feedback.
- **Memory** is a selection problem: what enters the context, what stays outside.
- **Control** needs budgets, retries, checkpoints, and human approval for irreversible actions.
- **Evaluation** needs end-to-end success rate, cost, latency, and trace-level diagnosis.
- **Safety** must be enforced in the architecture, not in a sentence of the system prompt.

If an interviewer asks “when should you *not* use an agent?”, answer: when the steps are fixed, the cost/latency budget is tight, the action is irreversible, or you cannot measure success.

---

## Question bank

16 chapters, 242 questions, Chinese answers with English terminology. Click a chapter to start.

| # | Chapter | Qs | What it covers |
|---|---|---:|---|
| 01 | [LLM foundations](docs/questions/01-llm-foundations.md) | 16 | Transformer, attention, RoPE, KV cache, training memory, scaling |
| 02 | [Agent foundations](docs/questions/02-agent-foundations.md) | 17 | Agent loop, ReAct, tools, HITL, failure modes, production design |
| 03 | [Planning & reasoning](docs/questions/03-planning-and-reasoning.md) | 13 | CoT, self-consistency, ToT, LATS, replanning, PRM |
| 04 | [Memory & context](docs/questions/04-memory-and-context.md) | 13 | Working/episodic/semantic memory, MemGPT, context engineering |
| 05 | [Tools & MCP](docs/questions/05-tool-use-and-mcp.md) | 15 | JSON schema, MCP, browser agents, computer use, sandboxes |
| 06 | [RAG & retrieval](docs/questions/06-rag-and-retrieval.md) | 17 | Chunking, hybrid search, rerank, GraphRAG, faithfulness, ACL |
| 07 | [Multi-agent systems](docs/questions/07-multi-agent-systems.md) | 11 | Topologies, handoff, conflict resolution, evaluation, security |
| 08 | [Training & RL](docs/questions/08-training-and-rl.md) | 15 | LoRA/QLoRA, PPO, DPO, GRPO, Agentic RL, reward hacking |
| 09 | [Inference & serving](docs/questions/09-inference-and-serving.md) | 15 | Prefill/decode, PagedAttention, quantization, capacity planning |
| 10 | [Evaluation & observability](docs/questions/10-evaluation-and-observability.md) | 14 | LLM judge, pass@k, tracing, CI gates, incident debugging |
| 11 | [Safety & security](docs/questions/11-safety-and-security.md) | 14 | Prompt injection, OWASP LLM Top 10, sandboxing, red teaming |
| 12 | [System design](docs/questions/12-system-design.md) | 14 | Enterprise RAG, coding agent, deep research, voice, platform, AI SRE, CRM |
| 13 | [Coding challenges](docs/questions/13-coding-challenges.md) | 12 | Attention, KV cache, sampling, BPE, LoRA, ReAct, BM25, RRF |
| 14 | [Multimodal & voice agents](docs/questions/14-multimodal-and-voice-agents.md) | 20 | Image/video tokens, GUI grounding, voice latency, VLA, multimodal safety |
| 15 | [Product, data & business](docs/questions/15-agent-product-and-data.md) | 20 | Scenario selection, ROI, data flywheel, A/B, pricing, go-to-market |
| 16 | [Advanced rapid-fire](docs/questions/16-advanced-rapid-fire.md) | 30 | Failure modes, stop conditions, caching, routing, rollback, incident review |

**Also:** [36 must-know questions](docs/question-bank.md#must-know) · [Learning roadmap](docs/roadmap.md) · [Interview loop & frameworks](docs/interview-loop.md) · [64 papers](docs/papers.md) · [12 portfolio projects](docs/projects.md)

---

## Top repositories

A small selection from the full [162-repo index](docs/repo-index.md). Star badges are live.

| Repository | Stars | Why it matters |
|---|---|---|
| [wdndev/llm_interview_note](https://github.com/wdndev/llm_interview_note) | [![★](https://img.shields.io/github/stars/wdndev/llm_interview_note?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/wdndev/llm_interview_note) | The most complete Chinese LLM interview notes |
| [adongwanai/AgentGuide](https://github.com/adongwanai/AgentGuide) | [![★](https://img.shields.io/github/stars/adongwanai/AgentGuide?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/adongwanai/AgentGuide) | Agent dev guide + 12k+ LLM interview questions |
| [khangich/machine-learning-interview](https://github.com/khangich/machine-learning-interview) | [![★](https://img.shields.io/github/stars/khangich/machine-learning-interview?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/khangich/machine-learning-interview) | FAANG ML interview experience, English classic |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | [![★](https://img.shields.io/github/stars/microsoft/ai-agents-for-beginners?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/microsoft/ai-agents-for-beginners) | 18 free lessons on building agents |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | [![★](https://img.shields.io/github/stars/rasbt/LLMs-from-scratch?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/rasbt/LLMs-from-scratch) | Build a ChatGPT-like LLM step by step |
| [mlabonne/llm-course](https://github.com/mlabonne/llm-course) | [![★](https://img.shields.io/github/stars/mlabonne/llm-course?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/mlabonne/llm-course) | Roadmap + Colab for LLM engineers |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | [![★](https://img.shields.io/github/stars/langchain-ai/langgraph?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/langchain-ai/langgraph) | Stateful graph orchestration for production agents |
| [microsoft/autogen](https://github.com/microsoft/autogen) | [![★](https://img.shields.io/github/stars/microsoft/autogen?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/microsoft/autogen) | The multi-agent framework interviewers expect you to know |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | [![★](https://img.shields.io/github/stars/modelcontextprotocol/servers?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/modelcontextprotocol/servers) | Official MCP reference servers |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | [![★](https://img.shields.io/github/stars/browser-use/browser-use?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/browser-use/browser-use) | Make websites accessible to agents |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | [![★](https://img.shields.io/github/stars/OpenHands/OpenHands?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/OpenHands/OpenHands) | Open platform for AI software development agents |
| [SWE-bench/SWE-bench](https://github.com/SWE-bench/SWE-bench) | [![★](https://img.shields.io/github/stars/SWE-bench/SWE-bench?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/SWE-bench/SWE-bench) | The benchmark that defines coding agents |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | [![★](https://img.shields.io/github/stars/infiniflow/ragflow?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/infiniflow/ragflow) | Enterprise RAG engine with deep document understanding |
| [microsoft/graphrag](https://github.com/microsoft/graphrag) | [![★](https://img.shields.io/github/stars/microsoft/graphrag?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/microsoft/graphrag) | Graph-based RAG for global questions |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | [![★](https://img.shields.io/github/stars/mem0ai/mem0?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/mem0ai/mem0) | The memory layer for agents |
| [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents) | [![★](https://img.shields.io/github/stars/humanlayer/12-factor-agents?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/humanlayer/12-factor-agents) | The principles of production-grade LLM software |
| [vllm-project/vllm](https://github.com/vllm-project/vllm) | [![★](https://img.shields.io/github/stars/vllm-project/vllm?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/vllm-project/vllm) | High-throughput serving with PagedAttention |
| [sgl-project/sglang](https://github.com/sgl-project/sglang) | [![★](https://img.shields.io/github/stars/sgl-project/sglang?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/sgl-project/sglang) | RadixAttention and fast structured generation |
| [hiyouga/LlamaFactory](https://github.com/hiyouga/LlamaFactory) | [![★](https://img.shields.io/github/stars/hiyouga/LlamaFactory?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/hiyouga/LlamaFactory) | Unified fine-tuning for 100+ LLMs |
| [verl-project/verl](https://github.com/verl-project/verl) | [![★](https://img.shields.io/github/stars/verl-project/verl?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/verl-project/verl) | RL post-training for agentic models |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | [![★](https://img.shields.io/github/stars/langfuse/langfuse?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/langfuse/langfuse) | Open-source LLM observability and evals |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | [![★](https://img.shields.io/github/stars/promptfoo/promptfoo?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/promptfoo/promptfoo) | Test prompts, agents and RAG in CI |
| [OWASP/www-project-top-10-for-large-language-model-applications](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) | [![★](https://img.shields.io/github/stars/OWASP/www-project-top-10-for-large-language-model-applications?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) | The security baseline every agent team needs |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | [![★](https://img.shields.io/github/stars/Shubhamsaboo/awesome-llm-apps?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/Shubhamsaboo/awesome-llm-apps) | 100+ runnable agents, skills and RAG apps |

[**Browse all 162 repositories by category →**](docs/repo-index.md)

---

## Repository map

| Category | Repos | What you will find |
|---|---:|---|
| 🎯 Interview banks | 29 | Question banks, notes, system design, handwritten ML |
| 📚 LLM foundations | 18 | Courses, from-scratch implementations, cookbooks |
| 🤖 Agent frameworks | 18 | LangGraph, AutoGen, CrewAI, OpenAI Agents SDK, Dify |
| 🔎 RAG & retrieval | 14 | RAGFlow, GraphRAG, vector DBs, embeddings, rerank |
| 🧠 Memory & context | 6 | Mem0, Letta, Zep, Graphiti, context engineering |
| 🛠️ Tools & MCP | 12 | MCP SDK/servers, browser agents, computer use, sandboxes |
| ⌨️ Coding agents | 10 | OpenHands, SWE-agent, Aider, Cline, Codex, Gemini CLI |
| 🏋️ Training & RL | 14 | LLaMA-Factory, Unsloth, TRL, verl, OpenRLHF, DeepSpeed |
| ⚡ Inference & serving | 15 | vLLM, SGLang, TensorRT-LLM, quantization, kernels |
| 📏 Evaluation & observability | 12 | Langfuse, Phoenix, Ragas, DeepEval, promptfoo |
| 🛡️ Safety & security | 8 | OWASP, Guardrails, PurpleLlama, PII |
| 🧭 Awesome lists | 6 | Full landscape, applied ML, agent/app directories |

---

## Papers

64 papers, organized by theme: foundations, post-training, reasoning, agent architecture, RAG/memory, evaluation, and agentic RL.

**If you only read 10:**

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

[**Full reading list with “why read” notes →**](docs/papers.md)

---

## System design scenarios

Each scenario includes requirements, architecture, data model, trade-offs, failure modes and metrics.

1. [Enterprise knowledge-base RAG](docs/questions/12-system-design.md)
2. [Coding agent](docs/questions/12-system-design.md)
3. [Deep research agent](docs/questions/12-system-design.md)
4. [Customer-service agent with human handoff](docs/questions/12-system-design.md)
5. [Multi-tenant agent platform](docs/questions/12-system-design.md)
6. [Browser automation agent](docs/questions/12-system-design.md)
7. [Real-time voice agent](docs/questions/12-system-design.md)
8. [Agent memory system](docs/questions/12-system-design.md)
9. [LLM gateway](docs/questions/12-system-design.md)
10. [Evaluation & observability platform](docs/questions/12-system-design.md)
11. [Multi-agent software team](docs/questions/12-system-design.md)
12. [Multimodal document RAG](docs/questions/12-system-design.md)
13. [AI SRE / ops agent](docs/questions/12-system-design.md)
14. [Sales / CRM agent](docs/questions/12-system-design.md)

---

## How this repo stays fresh

- `scripts/update_stars.py` refreshes star counts from the GitHub API.
- `.github/workflows/update-stars.yml` runs weekly and commits the new snapshot.
- `scripts/check_links.py` checks every repository URL on a schedule.
- `scripts/build_data.py` regenerates [`data/repos.json`](data/repos.json) and [`docs/repo-index.md`](docs/repo-index.md).
- The [GitHub Pages site](https://serennity007.github.io/awesome-agent-interview/) provides search and filtering over all 162 repositories.

---

## ⭐ Star this repo if…

- You have an Agent / LLM / AI Infra interview coming up.
- You are tired of 100 tabs, dead links and question lists with no answers.
- You want one place for questions, repos, papers and system designs.
- You want it to keep getting better.

**Star it, then open the [36 must-know questions](docs/question-bank.md#must-know).** That is the fastest path from “I read a lot” to “I can answer.” Then send it to one friend with an interview coming up.

---

## Contributing

PRs are welcome — one repository or one question per PR. Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

If this saved you time, please ⭐ the repo. It helps more candidates find it.

## License

[MIT](LICENSE) © 2026 Liang Zhengtao (Serennity007)

## Acknowledgements

This is a curated index; all rights belong to the original authors. Star counts are fetched from the GitHub API and refreshed weekly. Thanks to every maintainer whose work is listed here.







