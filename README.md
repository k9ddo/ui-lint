# ui-lint

**Design engineering QA CLI and AI agent `SKILL.md` for Next.js, React, HTML, and Tailwind CSS.**

Catches accessibility, focus-ring, clickable-`div`, `transition-all`, and theme-token regressions before you ship.

## Quickstart

```bash
npx ui-lint ./src
npx ui-lint ./src --strict --json
```

## Use as an AI Agent Skill

Drop [`SKILL.md`](./SKILL.md) into your Claude Code, Cursor, Codex, or Antigravity skills folder so your coding agent automatically runs `ui-lint` after editing UI components.

## Rules

| Rule | Severity | What it catches |
|---|---|---|
| `img-alt` | `error` | `<img>` missing `alt` |
| `focus-visible` | `error` | `outline-none` without `focus-visible:` |
| `meta-viewport` | `error` | `<head>` missing `<meta name="viewport">` |
| `no-clickable-div` | `warning` | `<div onClick=...>` without `role` |
| `no-transition-all` | `warning` | `transition-all` instead of explicit properties |
| `prefer-theme-tokens` | `warning` | Arbitrary `bg-[#...]` / `text-[#...]` hex classes |

## License

MIT
