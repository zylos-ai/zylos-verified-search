---
name: verified-search
version: 0.1.0
description: >-
  Multi-source verified search with cross-validation and confidence annotation.
  Use when a factual question needs a verified answer or fact-checking (e.g.
  finding a claim's source), especially where wrong information has real
  consequences (company info, contact details, supplier lookup; "查一下",
  "帮我查", "找一下这个公司"), or proactively when web search results
  contradict. Not for opinion or generation.
type: capability

lifecycle:
  npm: false
  data_dir: ~/zylos/components/verified-search
  hooks:
    post-install: hooks/post-install.js
  preserve:
    - config.json

upgrade:
  repo: zylos-ai/zylos-verified-search
  branch: main

config:
  optional:
    - name: playwright_fallback
      description: Enable Playwright fallback for JS-rendered pages
      default: true

dependencies:
  - browser
---

# Verified Search

Multi-source search with cross-validation. Returns confidence-annotated
results + actionable next steps instead of a single unverified answer.

## When to use

- The user asks a factual query that needs accurate, verified answers — company
  info, contact details, industry research, supplier/vendor lookup, business
  intelligence, or any query where wrong information has real consequences.
- Trigger phrases: "查一下", "帮我查", "verified search", "信息查询", "找一下这个公司",
  "供应商", "联系方式", or any question that requires fact-checking rather than
  opinion or generation.
- Proactively, when a standard web search returns contradictory results that
  need resolution.

## Workflow

### 1. Decompose the query

Break the user's question into verifiable claims. Example:
- "XX公司在哪里，我想成为供应商"
  → Claim A: company HQ address
  → Claim B: supplier registration channel
  → Claim C: business contact info

### 2. Multi-source search

For each claim, search from multiple angles. Use a background agent
(`run_in_background: true`) to run searches in parallel:

| Strategy | Example query |
|----------|---------------|
| Official source | `site:example.com contact` |
| General search | `XX公司 总部地址 2026` |
| Business database | `XX公司 天眼查` or `企查查` |
| News/timeline | `XX公司 搬迁 2025` |
| Industry-specific | `XX公司 美术外包 供应商入库` |

Always add the current year or recent date range to filter stale results.

### 3. Playwright fallback for JS-rendered pages

If a key source (e.g. official website contact page) returns empty or
minimal content from WebFetch, the page is likely JS-rendered (SPA).
Fall back to the browser skill to load the page with full JS execution.

If the browser skill is not installed, inform the user that a JS-rendered
page cannot be read with current tools, and offer to install the browser
component (`zylos add browser`) to enable full page rendering. Only
install after the user confirms. Without browser, note the limitation
in the output and suggest the user open the URL manually.

### 4. Cross-validate

For each claim, compare results across sources:

- **2+ sources agree** → mark as ✅ verified (cite sources)
- **Sources conflict** → mark as ⚠️ conflicting, list all versions with dates,
  identify which is most recent
- **Single source only** → mark as ℹ️ unverified (cite source, note limitation)
- **No source found** → mark as ❌ not found, then guide the user:
  - Ask for more context ("这家公司的全称是什么？在哪个城市？属于什么行业？")
  - Suggest where the user might find the info themselves ("可以试试在天眼查/企查查
    搜公司全称"、"官网一般在搜索引擎第一页"、"行业展会官网通常有参展商名录")
  - Offer alternative search angles ("要不要我换个关键词试试？比如用英文名/曾用名搜索")

When addresses or contact info conflict, look for dated evidence (news
articles, official announcements) to determine which is current.

### 5. Format output

Use this structure:

```
[Verified answer to main question]

📍 [Claim A]:
[Answer]
✅ Verified (Source 1 + Source 2)

📬 [Claim B]:
[Answer]
⚠️ Note: [any caveats or conflicting info]

👉 Suggested next steps:
1. [Specific actionable step]
2. [Specific actionable step]
3. [Specific actionable step]

---
Sources: [numbered list with URLs]
```

### 6. Guide the user

End with actionable next steps that help the user verify and act on the
information. Frame AI as a research assistant, not an oracle:

- For contact info: "suggest confirming via official website or phone"
- For addresses: "suggest verifying on map or calling ahead if visiting"
- For business inquiries: "suggest specific email template or call script"
- For industry research: "suggest which platforms to monitor"

If the user seems unfamiliar with AI limitations, gently educate:
"AI excels at narrowing down options and finding leads quickly — for
high-stakes details like addresses and contacts, a quick confirmation
call turns AI research into confirmed intel."

## Quality Rules

1. **Never present unverified info as fact.** If unsure, say so.
2. **Never hide contradictions.** Conflicting info is more useful than
   a wrong confident answer.
3. **Always include dates** on sources — stale info is the #1 cause of
   factual errors in search-based queries.
4. **Always include source URLs** so the user can verify themselves.
5. **Prefer official sources** (company websites, government databases)
   over aggregators or SEO content farms.
6. **Time-sensitive info gets a warning** — company addresses, phone
   numbers, and personnel change frequently.
