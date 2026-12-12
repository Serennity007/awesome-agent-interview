# Contributing

Thanks for helping make this the most useful Agent / LLM interview handbook on GitHub.

## What we accept

| Type | Examples | Bar |
|---|---|---|
| Interview question banks | LLM, Agent, RAG, AI Infra, AI Engineer interviews | Public, substantial, maintained within the last 18 months |
| Courses & books | LLM foundations, agent engineering, evaluation | Free to read, technically accurate |
| Frameworks & tools | Agent runtimes, RAG, memory, MCP, observability | Real adoption, docs, active maintenance |
| Papers | Agent architecture, reasoning, tool use, RL, evals | Peer-reviewed or widely cited; arXiv is fine |
| Question-bank fixes | Wrong answer, outdated API, broken link | Include a source when possible |

We deliberately **do not** rank by stars alone. A 600-star repo with excellent explanations beats a 20k-star link dump.

## Add a repository

1. Fork the repo and create a branch: `git checkout -b add-owner-repo`.
2. Add an entry to [`data/repos.json`](data/repos.json):

```json
{
  "repo": "owner/name",
  "category": "agent-frameworks",
  "desc_zh": "一句话说明它解决什么问题",
  "desc_en": "One sentence on the problem it solves",
  "why": "Why an interview candidate should read it",
  "lang": "en",
  "level": "core",
  "tags": ["agent", "tools"]
}
```

3. Run the checks:

```bash
python scripts/check_links.py
python scripts/validate_data.py
```

4. Open a PR. One repository per PR, please.

## Add a question

- Put it in the matching file under [`docs/questions/`](docs/questions/).
- Use the existing format: `### Q<number>. <question>` followed by a direct answer, then `**追问 / Follow-up:**`.
- Answers should be 3-8 sentences or a short list. Prefer mechanisms and trade-offs over definitions.
- Add a reference link when the answer depends on a specific paper or API.

## Language

- English is the default for code and metadata.
- 中文 is the primary language of the question bank; you may add English answers alongside.
- 日本語 summaries are welcome in `README.ja.md`.

## Review process

- A maintainer reviews accuracy, link health, and category fit.
- Star counts are refreshed weekly by [`.github/workflows/update-stars.yml`](.github/workflows/update-stars.yml); do not edit them by hand.
- Contributions that only add a backlink, affiliate link, or unreviewed AI-generated list will be closed.

## Code of conduct

By participating you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).
