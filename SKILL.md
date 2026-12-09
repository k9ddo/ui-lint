---
name: ui-lint
description: Run design engineering QA on Next.js, React, HTML, and Tailwind CSS codebases to catch accessibility, focus-ring, responsive, and token-consistency regressions before shipping.
---

# Design Engineering QA Skill

Run `npx ui-lint ./src` after building or editing any frontend UI.

## Checklist Enforced by `ui-lint`

1. **Images:** Every `<img>` must include an `alt` attribute (`alt=""` for decorative images).
2. **Focus Visibility:** Never strip `outline-none` / `outline: none` without a paired `focus-visible:` ring or outline.
3. **Interactive Semantics:** Avoid clickable `<div>` elements without keyboard semantics; prefer `<button>` or `<a>`.
4. **Icon Buttons:** Ensure icon-only `<button>` elements include `aria-label` or screen-reader text.
5. **Performance & Tokens:** Flag `transition-all` (prefer explicit properties like `transition-colors` / `transition-transform`) and arbitrary hex colors (`bg-[#...]`, `text-[#...]`) where theme tokens belong.
6. **Responsive Mobile Viewport:** Ensure root HTML documents define `<meta name="viewport">`.
