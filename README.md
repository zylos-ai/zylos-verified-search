<p align="center">
  <img src="./assets/logo.png" alt="Zylos" height="120">
</p>

<h1 align="center">zylos-verified-search</h1>

<p align="center">
  Multi-source fact verification engine for AI agents
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg" alt="Node.js"></a>
  <a href="https://discord.gg/GS2J39EGff"><img src="https://img.shields.io/badge/Discord-join-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
  <a href="https://x.com/ZylosAI"><img src="https://img.shields.io/badge/X-follow-000000?logo=x&logoColor=white" alt="X"></a>
  <a href="https://zylos.ai"><img src="https://img.shields.io/badge/website-zylos.ai-blue" alt="Website"></a>
  <a href="https://coco.xyz"><img src="https://img.shields.io/badge/Built%20by-Coco-orange" alt="Built by Coco"></a>
</p>

---

- **Multi-source cross-validation** -- decomposes queries into verifiable claims and searches each from multiple angles (official sites, business databases, news, industry sources)
- **Confidence annotations** -- marks each finding as verified, conflicting, unverified, or not found with source citations and dates
- **Playwright fallback** -- automatically falls back to browser rendering for JS-heavy pages that return empty content via basic fetch
- **Actionable guidance** -- provides concrete next steps (call scripts, email templates, verification suggestions) instead of just raw data

## Install

```bash
zylos add verified-search
```

Or manually:

```bash
cd ~/zylos/.claude/skills
git clone https://github.com/zylos-ai/zylos-verified-search.git verified-search
node verified-search/hooks/post-install.js
```

## Configuration

Edit `~/zylos/components/verified-search/config.json`:

```json
{
  "enabled": true,
  "playwright_fallback": true
}
```

| Field | Default | Description |
|-------|---------|-------------|
| `enabled` | `true` | Enable/disable the component |
| `playwright_fallback` | `true` | Use browser skill for JS-rendered pages |

## Usage

```
/verified-search <query>
```

Examples:

```
/verified-search XX公司总部在哪里，我想成为供应商
/verified-search What is the contact info for Acme Corp procurement department?
```

The skill decomposes the query, runs parallel multi-source searches, cross-validates findings, and returns a confidence-annotated report with source URLs and suggested next steps.

## Dependencies

- **browser** -- required for Playwright fallback on JS-rendered pages

## Built by Coco

Zylos is the open-source core of [Coco](https://coco.xyz/) -- the AI employee platform.

## License

[MIT](./LICENSE)
