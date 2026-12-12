# 13 · 手撕代码与工程实现

> 高频指数：★★★★☆ · 适用：算法 / 应用 / Infra · 建议复习：2 小时
>
> Agent 岗的手撕不一定是 LeetCode。更常见的是：写 attention、KV Cache、采样、BPE、LoRA、ReAct 循环、BM25、RRF、DAG 调度。下面给可运行的最小实现和考点。

## Q1. 手写 Scaled Dot-Product Attention

```python
import math
import torch
import torch.nn.functional as F

def scaled_dot_product_attention(q, k, v, mask=None):
    """
    q: (..., q_len, d_k)
    k: (..., kv_len, d_k)
    v: (..., kv_len, d_v)
    mask: bool, True = keep, False = mask
    """
    d_k = q.size(-1)
    scores = q @ k.transpose(-2, -1) / math.sqrt(d_k)
    if mask is not None:
        scores = scores.masked_fill(~mask, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return weights @ v, weights
```

**考点：** 缩放因子、mask 的语义、广播维度、softmax 数值稳定（PyTorch 已处理）。

**追问：** 为什么 mask 用 `-inf` 而不是 0？softmax 后 0 仍然有概率；`-inf` 才接近 0。

---

## Q2. 实现 KV Cache 的增量解码

```python
class KVCache:
    def __init__(self):
        self.k = None
        self.v = None

    def append(self, k, v):
        # k/v: (batch, heads, 1, head_dim)
        self.k = k if self.k is None else torch.cat([self.k, k], dim=-2)
        self.v = v if self.v is None else torch.cat([self.v, v], dim=-2)
        return self.k, self.v


def decode_step(x, wq, wk, wv, cache, n_heads):
    b, _, _ = x.shape
    q = (x @ wq).view(b, n_heads, 1, -1)   # (b, h, 1, d_head)
    k = (x @ wk).view(b, n_heads, 1, -1)
    v = (x @ wv).view(b, n_heads, 1, -1)
    k_all, v_all = cache.append(k, v)
    scores = q @ k_all.transpose(-2, -1) / math.sqrt(q.size(-1))
    weights = scores.softmax(dim=-1)
    return weights @ v_all
```

**考点：** 训练时并行、推理时逐 token；prefill 一次写入 cache，decode 只追加 1 个位置。

**追问：** GQA 怎么改？K/V 头数少于 Q 头，需要 `repeat_kv` 把每组 KV 复制到对应 Q 头；cache 仍只存一份。

---

## Q3. 实现 top-k 与 top-p 采样

```python
def sample(logits, k=50, p=0.9, temperature=1.0):
    logits = logits / max(temperature, 1e-6)

    if k is not None and k > 0:
        k = min(k, logits.numel())
        kth = torch.topk(logits, k).values[-1]
        logits = logits.masked_fill(logits < kth, float("-inf"))

    probs = torch.softmax(logits, dim=-1)

    if p is not None and p < 1.0:
        sorted_probs, sorted_idx = torch.sort(probs, descending=True)
        cumulative = torch.cumsum(sorted_probs, dim=-1)
        # keep the first token that crosses p, drop the rest
        drop = cumulative - sorted_probs > p
        sorted_probs = sorted_probs.masked_fill(drop, 0.0)
        probs = torch.zeros_like(probs).scatter(0, sorted_idx, sorted_probs)

    probs = probs / probs.sum()
    return torch.multinomial(probs, num_samples=1)
```

**考点：** top-k 先截断，top-p 再按累计概率截断；要重新归一化；temperature 在截断前应用。

**追问：** 为什么 top-p 通常比 top-k 好？它根据分布形状自适应候选数量；平坦分布保留更多，尖锐分布保留更少。

---

## Q4. 实现简化版 BPE 训练

```python
from collections import Counter

def train_bpe(words, num_merges):
    # words: list[list[str]]，已按空白预分词并拆成字符
    vocab = [list(w) + ["</w>"] for w in words]
    merges = []

    for _ in range(num_merges):
        pairs = Counter()
        for word in vocab:
            for a, b in zip(word, word[1:]):
                pairs[(a, b)] += 1
        if not pairs:
            break
        (a, b), _ = pairs.most_common(1)[0]
        merges.append((a, b))

        new_vocab = []
        for word in vocab:
            out, i = [], 0
            while i < len(word):
                if i + 1 < len(word) and word[i] == a and word[i + 1] == b:
                    out.append(a + b)
                    i += 2
                else:
                    out.append(word[i])
                    i += 1
            new_vocab.append(out)
        vocab = new_vocab

    return merges
```

**考点：** 统计相邻 pair → 合并最高频 → 重建词表；`</w>` 表示词边界。

**追问：** 真实 BPE 还差什么？预分词规则、字节级回退、特殊 token、并行统计、词表裁剪；生产用 tokenizers 库。

---

## Q5. 实现 LoRA 线性层

```python
import math
import torch
import torch.nn as nn

class LoRALinear(nn.Module):
    def __init__(self, base: nn.Linear, r=8, alpha=16):
        super().__init__()
        self.base = base
        for p in self.base.parameters():
            p.requires_grad = False
        self.A = nn.Parameter(torch.empty(r, base.in_features))
        self.B = nn.Parameter(torch.zeros(base.out_features, r))
        nn.init.kaiming_uniform_(self.A, a=math.sqrt(5))
        self.scale = alpha / r

    def forward(self, x):
        return self.base(x) + (x @ self.A.T @ self.B.T) * self.scale
```

**考点：** 低秩分解、冻结基座、B 初始化为 0 保证初始输出不变、`alpha/r` 缩放。

**追问：** 为什么只训练 A/B 能省显存？不存基座梯度和优化器状态；但激活仍占显存。

---

## Q6. 实现 ReAct 循环与工具注册

```python
import json
from dataclasses import dataclass
from typing import Callable

@dataclass
class Tool:
    name: str
    fn: Callable
    schema: dict

class Agent:
    def __init__(self, llm, tools, max_steps=8, max_tokens=20000):
        self.llm = llm
        self.tools = {t.name: t for t in tools}
        self.max_steps = max_steps
        self.max_tokens = max_tokens

    def run(self, task: str):
        messages = [
            {"role": "system", "content": "You are a careful agent. Use tools when needed."},
            {"role": "user", "content": task},
        ]
        used = 0
        for _ in range(self.max_steps):
            out = self.llm(messages, tools=[t.schema for t in self.tools.values()])
            used += out.usage.total_tokens
            if used > self.max_tokens:
                raise RuntimeError("token budget exceeded")

            if not out.tool_calls:
                return out.content

            for call in out.tool_calls:
                tool = self.tools.get(call.name)
                if tool is None:
                    result = {"error": f"unknown tool: {call.name}"}
                else:
                    try:
                        result = tool.fn(**call.args)
                    except Exception as exc:  # noqa: BLE001
                        result = {"error": str(exc), "retryable": False}
                messages.append({
                    "role": "tool",
                    "tool_call_id": call.id,
                    "content": json.dumps(result, ensure_ascii=False),
                })
        raise RuntimeError("max steps exceeded")
```

**考点：** 工具结果回传、`tool_call_id` 对应、未知工具/异常处理、步数与 token 预算。

**追问：** 如何防止重复调用？对 `(tool_name, args)` 做哈希去重；连续重复 N 次就停止或换策略。

---

## Q7. 实现 JSON Schema 校验与重试

```python
import json

def validate(obj, schema, path="$"):
    t = schema.get("type")
    if t == "object":
        if not isinstance(obj, dict):
            raise ValueError(f"{path}: expected object")
        for key in schema.get("required", []):
            if key not in obj:
                raise ValueError(f"{path}: missing {key}")
        for key, sub in schema.get("properties", {}).items():
            if key in obj:
                validate(obj[key], sub, f"{path}.{key}")
    elif t == "array":
        if not isinstance(obj, list):
            raise ValueError(f"{path}: expected array")
        for i, item in enumerate(obj):
            validate(item, schema.get("items", {}), f"{path}[{i}]")
    elif t == "string":
        if not isinstance(obj, str):
            raise ValueError(f"{path}: expected string")
    elif t == "integer":
        if not isinstance(obj, int) or isinstance(obj, bool):
            raise ValueError(f"{path}: expected integer")
    elif t == "number":
        if not isinstance(obj, (int, float)) or isinstance(obj, bool):
            raise ValueError(f"{path}: expected number")
    elif t == "boolean":
        if not isinstance(obj, bool):
            raise ValueError(f"{path}: expected boolean")
    if "enum" in schema and obj not in schema["enum"]:
        raise ValueError(f"{path}: not in enum")


def call_json(llm, messages, schema, tries=3):
    for _ in range(tries):
        raw = llm(messages)
        try:
            obj = json.loads(raw)
            validate(obj, schema)
            return obj
        except Exception as exc:  # noqa: BLE001
            messages = messages + [
                {"role": "assistant", "content": raw},
                {"role": "user", "content": f"Invalid output: {exc}. Return valid JSON only."},
            ]
    raise RuntimeError("failed to produce valid JSON")
```

**考点：** 递归校验、错误定位、把错误反馈给模型、重试上限。

**追问：** 约束解码能替代校验吗？不能。它保证语法，不保证业务语义；两者都要。

---

## Q8. 实现 BM25

```python
import math
from collections import Counter

def tokenize(text):
    return text.lower().split()

class BM25:
    def __init__(self, docs, k1=1.5, b=0.75):
        self.docs = [tokenize(d) for d in docs]
        self.k1, self.b = k1, b
        self.N = len(self.docs)
        self.avgdl = sum(len(d) for d in self.docs) / max(self.N, 1)
        self.tf = [Counter(d) for d in self.docs]
        df = Counter()
        for d in self.docs:
            df.update(set(d))
        self.idf = {
            term: math.log(1 + (self.N - freq + 0.5) / (freq + 0.5))
            for term, freq in df.items()
        }

    def score(self, query, index):
        q = tokenize(query)
        doc = self.docs[index]
        dl = len(doc)
        total = 0.0
        for term in q:
            if term not in self.idf:
                continue
            f = self.tf[index][term]
            denom = f + self.k1 * (1 - self.b + self.b * dl / self.avgdl)
            total += self.idf[term] * (f * (self.k1 + 1)) / denom
        return total

    def search(self, query, top_k=5):
        scores = [(i, self.score(query, i)) for i in range(self.N)]
        return sorted(scores, key=lambda x: -x[1])[:top_k]
```

**考点：** IDF、TF 饱和、文档长度归一化；中文要先分词。

**追问：** BM25 和向量检索怎么融合？用 RRF 或归一化加权；BM25 对精确词/ID 更强。

---

## Q9. 实现 RRF 混合检索

```python
from collections import defaultdict

def rrf(rankings, k=60, top_k=10):
    """
    rankings: list[list[doc_id]]，每个检索器返回的有序结果
    """
    scores = defaultdict(float)
    for ranking in rankings:
        for rank, doc_id in enumerate(ranking, start=1):
            scores[doc_id] += 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda x: -x[1])[:top_k]
```

**考点：** 只用排名、无需分数归一化；k 控制头部权重。

**追问：** 为什么 RRF 适合异构检索？向量分数和 BM25 分数不可比；排名是可比的。

---

## Q10. 实现 DAG 任务调度

```python
from concurrent.futures import ThreadPoolExecutor, as_completed

def run_dag(tasks, deps, max_workers=4):
    """
    tasks: dict[name, callable]
    deps:  dict[name, set[prerequisite names]]
    """
    remaining = {name: set(d) for name, d in deps.items()}
    done, results = set(), {}

    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        while remaining:
            ready = [n for n, d in remaining.items() if d <= done]
            if not ready:
                raise ValueError("cycle detected or missing dependency")

            futures = {pool.submit(tasks[n]): n for n in ready}
            for future in as_completed(futures):
                name = futures[future]
                results[name] = future.result()
                done.add(name)
                del remaining[name]

    return results
```

**考点：** 拓扑排序、并行执行、环检测、异常传播。

**追问：** 某个任务失败怎么办？默认 fail-fast；生产可配置继续执行无关分支/重试/补偿。

---

## Q11. 实现带退避和幂等的重试

```python
import random
import time
import uuid

class RetryableError(Exception):
    pass

def call_with_retry(fn, attempts=4, base=0.5, cap=8.0):
    idempotency_key = str(uuid.uuid4())
    for i in range(attempts):
        try:
            return fn(idempotency_key)
        except (RetryableError, TimeoutError):
            if i == attempts - 1:
                raise
            delay = min(cap, base * (2 ** i))
            time.sleep(delay + random.uniform(0, 0.1))
```

**考点：** 只重试可重试错误、指数退避、抖动、上限、幂等键复用。

**追问：** 为什么重试要复用同一个幂等键？否则服务端会当成两次不同请求，重复扣款/发信。

---

## Q12. 实现 RAG 引用与校验

```python
import re

def build_context(chunks):
    return "\n\n".join(f"[{c['id']}] {c['text']}" for c in chunks)

def answer_with_citations(llm, question, chunks):
    prompt = f"""Answer using only the evidence below.
Cite sources as [id]. If the evidence is insufficient, say so.

Evidence:
{build_context(chunks)}

Question: {question}
"""
    output = llm(prompt)
    cited = set(re.findall(r"\[([A-Za-z0-9_.-]+)\]", output))
    valid = {c["id"] for c in chunks}
    if not cited:
        return {"answer": output, "citations": [], "warning": "no citation"}
    if not cited <= valid:
        return {"answer": output, "citations": sorted(cited), "warning": "unknown citation"}
    return {"answer": output, "citations": sorted(cited)}
```

**考点：** 证据编号、只允许引用给定来源、未知引用告警、证据不足拒答。

**追问：** 引用存在就代表忠实吗？不一定。还要做 claim-level 校验（每个结论是否有对应证据支持）。

---

## 自测清单

- [ ] 能不看资料写出 attention 和 KV Cache
- [ ] 能实现 top-k/top-p 并解释截断顺序
- [ ] 能写出 BPE 的核心循环
- [ ] 能实现 LoRA 并解释初始化
- [ ] 能写 ReAct 循环、工具注册、预算控制
- [ ] 能实现 BM25 + RRF
- [ ] 能写 DAG 调度和幂等重试
- [ ] 能实现引用校验

---

[← 上一节：系统设计](12-system-design.md) · [返回题库索引](../question-bank.md) · [返回首页](../../README.md)
