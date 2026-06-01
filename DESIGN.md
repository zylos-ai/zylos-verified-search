# zylos-verified-search Design Document

**Version**: v0.1.0
**Date**: 2026-06-01
**Author**: Zylos Team
**Repository**: https://github.com/zylos-ai/zylos-verified-search
**Status**: Released

---

## 1. Overview

Verified Search is a capability component that provides multi-source fact
verification for AI agents. It decomposes user queries into verifiable claims,
searches each from multiple angles, cross-validates results, and returns
confidence-annotated answers with actionable next steps.

This is a pure skill component (no PM2 service). The agent invokes the
workflow defined in SKILL.md using its existing WebSearch/WebFetch tools.

## 2. Architecture

### 2.1 Component Structure

```
zylos-verified-search/
  SKILL.md            — Skill specification with workflow (agent reads this)
  hooks/
    post-install.js   — Creates data dir and default config
  assets/
    logo.png          — Component logo
```

### 2.2 Data Flow

1. User asks a factual query (or agent detects need for verification)
2. Agent reads SKILL.md workflow
3. Agent decomposes query into verifiable claims
4. Agent runs parallel multi-source searches (WebSearch/WebFetch)
5. If JS-rendered page detected, falls back to browser skill (Playwright)
6. Agent cross-validates results across sources
7. Agent formats output with confidence annotations and source citations

## 3. Configuration

### 3.1 Config File

Located at `~/zylos/components/verified-search/config.json`:

```json
{
  "enabled": true,
  "playwright_fallback": true
}
```

| Field | Default | Description |
|-------|---------|-------------|
| `enabled` | `true` | Enable/disable the component |
| `playwright_fallback` | `true` | Fall back to browser for JS pages |

No API keys or secrets required — uses the agent's existing search tools.

## 4. Integration with Zylos

### 4.1 Dependencies

- **browser** — Required for Playwright fallback on JS-rendered pages.
  If not installed, the agent informs the user and suggests manual URL access.

### 4.2 Trigger Patterns

The agent activates this skill when it detects queries requiring fact
verification: company lookups, contact info, supplier research, business
intelligence, or any query where wrong information has real consequences.

## 5. Security

- No credentials stored or managed
- All searches use the agent's existing authenticated tools
- Source URLs are always included for user verification
- Unverified information is explicitly marked as such

## 6. Quality Principles

- Never present unverified info as fact
- Never hide contradictions between sources
- Always include dates on sources
- Always include source URLs
- Prefer official sources over aggregators
- Warn about time-sensitive information
