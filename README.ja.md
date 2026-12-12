[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

![Awesome Agent Interview](.github/banner.svg)

# Awesome Agent Interview

### 面接 3 日前に、これ 1 つ。

`Agent 面接対策 · LLM 知識ベース`

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-22c55e?style=flat-square)](CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-8b5cf6?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/Serennity007/awesome-agent-interview?style=flat-square&color=22c55e&label=release)](https://github.com/Serennity007/awesome-agent-interview/releases)
[![Questions](https://img.shields.io/badge/questions-242-00d4ff?style=flat-square)](docs/question-bank.md)
[![Repos](https://img.shields.io/badge/repos-162-00d4ff?style=flat-square)](docs/repo-index.md)
[![Papers](https://img.shields.io/badge/papers-64-7c5cff?style=flat-square)](docs/papers.md)
[![Designs](https://img.shields.io/badge/system_designs-14-7c5cff?style=flat-square)](docs/questions/12-system-design.md)

> **100 タブ → 1 リポジトリ。**
>
> 242 問（解答・追加質問つき）、162 リポジトリ、64 論文、14 システム設計。7 日間スプリント、30 日プラン、36 の必ず覚える質問も。

**242 問 · 162 リポジトリ · 合計 637 万 Star · 64 論文 · 14 システム設計。**

LLM / Agent / AI Infra の面接対策として、GitHub 上の優れた公開資料を厳選し、中国語の解答・追加質問・学習ロードマップをまとめたリポジトリです。

[**はじめに**](#はじめに) · [**質問バンク**](docs/question-bank.md) · [**リポジトリ一覧**](docs/repo-index.md) · [**論文**](docs/papers.md) · [**検索サイト**](https://serennity007.github.io/awesome-agent-interview/)

**ログイン不要 · 課金なし · 100 タブ不要。**

---

## 🔥 2026-12 更新

- **+70 問**：マルチモーダル/音声、プロダクト/データ、上級 30 問。
- **+2 システム設計**：AI SRE / 運用 Agent、営業 / CRM Agent。
- **現在：242 問 · 16 章 · 14 システム設計。**
- **36 の必ず覚える質問**、固定アンカー [`#must-know`](docs/question-bank.md#must-know)。

## Before / After

| Before | After |
|---|---|
| 100 タブ、読む順番が不明 | 1 時間 → 7 日 → 30 日のロードマップ |
| 問題だけ、解答なし | 解答 + 仕組み + トレードオフ + 追加質問 |
| 「たぶん分かっている」 | 14 システム設計 + 12 コーディング課題 |
| リンク切れ、古い情報 | 週次 Star 更新 + リンク検査 |
| 英語のみ / 中国語のみ | 中文 · English · 日本語 |

## 誰に向いているか

- Agent / LLM / AI Infra の面接を控えた候補者。
- 構造化された質問バンク、追加質問、評価基準が欲しい面接官。
- Agent を実運用するチームで、用語とチェックリストを揃えたい人。

## このリポジトリの特徴

- **100 タブを 1 リポジトリに。** 「Agent とは」からシステム設計、コーディングまで一本道。
- **リンク集ではありません。** 各リポジトリに「何か」「なぜ面接で重要なのか」を中国語で説明。
- **解答と追加質問つき。** 242 問を「一言の答え → 仕組み/トレードオフ → 追加質問」で構成。
- **システム設計 14 問。** 企業 RAG、Coding Agent、Deep Research、カスタマーサポート、ブラウザ、音声、メモリ、ゲートウェイ、評価基盤、AI SRE、CRM。
- **手を動かす。** Attention、KV Cache、サンプリング、BPE、LoRA、ReAct、BM25、RRF、DAG スケジューラの Python 実装。
- **自動更新。** GitHub Actions が週次で Star 数を更新し、リンク切れをチェック。

> 「合計 637 万 Star」は掲載リポジトリの合計であり、品質ランキングではありません。600 Star でも説明が優れたリポジトリの方が、6 万 Star のリンク集より役立つことがあります。

**週末が 1 つ節約できたら、[⭐ をお願いします](https://github.com/Serennity007/awesome-agent-interview/stargazers)。** 多くの候補者に届くための最も分かりやすい指標です。

## 選定基準

- **関連性：** Agent / LLM 面接で実際に問われる知識を扱っているか。
- **内容：** ドキュメント、サンプル、保守されたコードがあるか。ランディングページだけでは不十分。
- **網羅性：** 面接問題、基礎、フレームワーク、RAG、メモリ、ツール、学習、推論、評価、安全。
- **有料掲載なし：** アフィリエイトリンクや有料枠はありません。
- **Star は指標であり、順位ではありません。**

---

## はじめに

| 使える時間 | やること | 到達点 |
|---|---|---|
| **1 時間** | [Cheat Sheet](docs/cheat-sheet.md) + [Agent 基礎](docs/questions/02-agent-foundations.md) の 10 問 | 電話スクリーニング対策 |
| **1 日** | [必ず覚える 36 問](docs/question-bank.md#must-know) + システム設計 3 問 | 一次面接の 8 割 |
| **7 日** | [7 日間スプリント](docs/roadmap.md#7-天冲刺) | 面接全体の準備 |
| **30 日** | [30 日間プラン](docs/roadmap.md#30-天系统准备) + [作品プロジェクト](docs/projects.md) | 応用/アルゴリズム職 |
| **90 日** | [90 日間ポートフォリオ](docs/roadmap.md#90-天作品集) + 論文再現 | シニア/研究職 |

---

## 60 秒で答える「Agent とは何か」

```text
Agent = LLM + ツール + メモリ + 制御ループ + 環境

while not done:
    観察 → 推論/計画 → 行動（ツール呼び出し） → 結果を観察
    成功・予算切れ・人間の中断で停止
```

重要なのはループ自体ではなく、その周りの工学です。

- **ツール**：スキーマ、権限、タイムアウト、冪等性、エラー反馈。
- **メモリ**：コンテキストに入れる情報と外に置く情報の選択問題。
- **制御**：予算、リトライ、チェックポイント、不可逆操作の承認。
- **評価**：エンドツーエンド成功率、コスト、レイテンシ、trace 単位の診断。
- **安全**：システムプロンプトではなく、アーキテクチャで強制する。

「Agent を使うべきでないのはどんな時か」と聞かれたら：手順が固定、コスト/レイテンシに厳しい、操作が不可逆、成功を測定できない、のいずれかです。

---

## 質問バンク

16 章・242 問。中国語の解答に英語の技術用語を併記しています。

| # | 章 | 問数 | 内容 |
|---|---|---:|---|
| 01 | [LLM 基礎](docs/questions/01-llm-foundations.md) | 16 | Transformer、Attention、RoPE、KV Cache、学習メモリ、Scaling |
| 02 | [Agent 基礎](docs/questions/02-agent-foundations.md) | 17 | Agent ループ、ReAct、ツール、HITL、失敗モード、本番設計 |
| 03 | [計画と推論](docs/questions/03-planning-and-reasoning.md) | 13 | CoT、Self-Consistency、ToT、LATS、再計画、PRM |
| 04 | [メモリとコンテキスト](docs/questions/04-memory-and-context.md) | 13 | 作業/エピソード/意味記憶、MemGPT、コンテキスト工学 |
| 05 | [ツールと MCP](docs/questions/05-tool-use-and-mcp.md) | 15 | JSON Schema、MCP、ブラウザ、Computer Use、サンドボックス |
| 06 | [RAG と検索](docs/questions/06-rag-and-retrieval.md) | 17 | チャンク、ハイブリッド検索、Rerank、GraphRAG、忠実性、権限 |
| 07 | [マルチ Agent](docs/questions/07-multi-agent-systems.md) | 11 | トポロジ、handoff、競合解決、評価、セキュリティ |
| 08 | [学習と RL](docs/questions/08-training-and-rl.md) | 15 | LoRA/QLoRA、PPO、DPO、GRPO、Agentic RL、Reward Hacking |
| 09 | [推論と配備](docs/questions/09-inference-and-serving.md) | 15 | Prefill/Decode、PagedAttention、量子化、容量計画 |
| 10 | [評価と可観測性](docs/questions/10-evaluation-and-observability.md) | 14 | LLM Judge、pass@k、Tracing、CI ゲート、障害調査 |
| 11 | [安全とアライメント](docs/questions/11-safety-and-security.md) | 14 | Prompt Injection、OWASP LLM Top 10、サンドボックス、レッドチーム |
| 12 | [システム設計](docs/questions/12-system-design.md) | 14 | 企業 RAG、Coding Agent、Deep Research、音声、基盤、AI SRE、CRM |
| 13 | [コーディング課題](docs/questions/13-coding-challenges.md) | 12 | Attention、KV Cache、サンプリング、BPE、LoRA、ReAct、BM25、RRF |
| 14 | [マルチモーダル・音声 Agent](docs/questions/14-multimodal-and-voice-agents.md) | 20 | 画像/動画 token、GUI grounding、音声レイテンシ、VLA、安全 |
| 15 | [プロダクト・データ・事業](docs/questions/15-agent-product-and-data.md) | 20 | シナリオ選定、ROI、データフライホイール、A/B、課金 |
| 16 | [上級 30 問](docs/questions/16-advanced-rapid-fire.md) | 30 | 失敗モード、停止条件、キャッシュ、ルーティング、復旧 |

**関連：** [必ず覚える 36 問](docs/question-bank.md#must-know) · [学習ロードマップ](docs/roadmap.md) · [面接フロー](docs/interview-loop.md) · [64 論文](docs/papers.md) · [12 プロジェクト](docs/projects.md)

---

## 注目リポジトリ

全 162 件は [リポジトリ一覧](docs/repo-index.md) を参照。Star バッジはライブ更新です。

| リポジトリ | Star | なぜ重要か |
|---|---|---|
| [wdndev/llm_interview_note](https://github.com/wdndev/llm_interview_note) | [![★](https://img.shields.io/github/stars/wdndev/llm_interview_note?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/wdndev/llm_interview_note) | 中国語 LLM 面接ノートの決定版 |
| [adongwanai/AgentGuide](https://github.com/adongwanai/AgentGuide) | [![★](https://img.shields.io/github/stars/adongwanai/AgentGuide?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/adongwanai/AgentGuide) | Agent 開発ガイド + 1.2 万問の面接問題 |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | [![★](https://img.shields.io/github/stars/microsoft/ai-agents-for-beginners?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/microsoft/ai-agents-for-beginners) | 無料の Agent 入門 18 講義 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | [![★](https://img.shields.io/github/stars/rasbt/LLMs-from-scratch?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/rasbt/LLMs-from-scratch) | ChatGPT をゼロから実装 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | [![★](https://img.shields.io/github/stars/langchain-ai/langgraph?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/langchain-ai/langgraph) | 本番向けの状態グラフ編排 |
| [microsoft/autogen](https://github.com/microsoft/autogen) | [![★](https://img.shields.io/github/stars/microsoft/autogen?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/microsoft/autogen) | マルチ Agent の定番フレームワーク |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | [![★](https://img.shields.io/github/stars/modelcontextprotocol/servers?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/modelcontextprotocol/servers) | MCP 公式リファレンスサーバー |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | [![★](https://img.shields.io/github/stars/OpenHands/OpenHands?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/OpenHands/OpenHands) | オープンな AI ソフトウェア開発 Agent |
| [SWE-bench/SWE-bench](https://github.com/SWE-bench/SWE-bench) | [![★](https://img.shields.io/github/stars/SWE-bench/SWE-bench?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/SWE-bench/SWE-bench) | Coding Agent の標準ベンチマーク |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | [![★](https://img.shields.io/github/stars/infiniflow/ragflow?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/infiniflow/ragflow) | 企業向け RAG エンジン |
| [microsoft/graphrag](https://github.com/microsoft/graphrag) | [![★](https://img.shields.io/github/stars/microsoft/graphrag?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/microsoft/graphrag) | グラフベース RAG |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | [![★](https://img.shields.io/github/stars/mem0ai/mem0?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/mem0ai/mem0) | Agent の長期メモリ層 |
| [vllm-project/vllm](https://github.com/vllm-project/vllm) | [![★](https://img.shields.io/github/stars/vllm-project/vllm?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/vllm-project/vllm) | PagedAttention による高スループット推論 |
| [sgl-project/sglang](https://github.com/sgl-project/sglang) | [![★](https://img.shields.io/github/stars/sgl-project/sglang?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/sgl-project/sglang) | RadixAttention と構造化生成 |
| [hiyouga/LlamaFactory](https://github.com/hiyouga/LlamaFactory) | [![★](https://img.shields.io/github/stars/hiyouga/LlamaFactory?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/hiyouga/LlamaFactory) | 100+ モデルの統一微調整 |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | [![★](https://img.shields.io/github/stars/langfuse/langfuse?style=flat-square&label=%E2%98%85&color=00d4ff)](https://github.com/langfuse/langfuse) | オープンソースの LLM 可観測性 |

[**162 件をカテゴリ別に見る →**](docs/repo-index.md)

---

## カテゴリ

| カテゴリ | 件数 | 内容 |
|---|---:|---|
| 🎯 面接問題 | 29 | 問題集、面接記録、システム設計、手書き ML |
| 📚 LLM 基礎 | 18 | コース、ゼロ実装、公式 cookbook |
| 🤖 Agent フレームワーク | 18 | LangGraph、AutoGen、CrewAI、OpenAI Agents SDK、Dify |
| 🔎 RAG と検索 | 14 | RAGFlow、GraphRAG、ベクトル DB、Embedding、Rerank |
| 🧠 メモリとコンテキスト | 6 | Mem0、Letta、Zep、Graphiti、コンテキスト工学 |
| 🛠️ ツールと MCP | 12 | MCP SDK/サーバー、ブラウザ、Computer Use、サンドボックス |
| ⌨️ Coding Agent | 10 | OpenHands、SWE-agent、Aider、Cline、Codex、Gemini CLI |
| 🏋️ 学習と RL | 14 | LLaMA-Factory、Unsloth、TRL、verl、OpenRLHF、DeepSpeed |
| ⚡ 推論と配備 | 15 | vLLM、SGLang、TensorRT-LLM、量子化、Kernel |
| 📏 評価と可観測性 | 12 | Langfuse、Phoenix、Ragas、DeepEval、promptfoo |
| 🛡️ 安全とアライメント | 8 | OWASP、Guardrails、PurpleLlama、PII |
| 🧭 Awesome リスト | 6 | 全体地図、実務事例、Agent/アプリ目录 |

---

## 論文

64 本を「基礎 / 後学習 / 推論・計画 / Agent アーキテクチャ / RAG・メモリ / 評価 / Agentic RL」に分類。

**まず 10 本だけ読むなら：**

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

[**論文一覧（なぜ読むか付き）→**](docs/papers.md)

---

## システム設計 14 問

企業 RAG、Coding Agent、Deep Research、カスタマーサポート、マルチテナント Agent 基盤、ブラウザ Agent、音声 Agent、メモリ、LLM Gateway、評価基盤、マルチ Agent 開発チーム、マルチモーダル文書 RAG、AI SRE、CRM。

[**設計テンプレートと 14 問 →**](docs/questions/12-system-design.md)

---

## ⭐ Star をお願いするとき

- Agent / LLM / AI Infra の面接が近い。
- 100 タブ、リンク切れ、解答なしの問題集に疲れた。
- 問題・リポジトリ・論文・システム設計を 1 か所で見たい。
- このリポジトリを育てたい。

**まず Star、次に [36 の必ず覚える質問](docs/question-bank.md#must-know)。** これが「読んだ」から「答えられる」への最短ルートです。面接が近い友人にも 1 人だけ共有してください。

---

## 更新と貢献

- `scripts/update_stars.py` が GitHub API から Star を取得。
- `.github/workflows/update-stars.yml` が週次で実行。
- `scripts/check_links.py` がリンク切れを検査。
- PR は 1 リポジトリ / 1 問単位で歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を先にお読みください。

## ライセンス

[MIT](LICENSE) © 2026 Liang Zhengtao (Serennity007)

## 謝辞

本リポジトリはキュレーションであり、著作権は各原作者に帰属します。Star 数は GitHub API から取得し、週次で更新しています。








