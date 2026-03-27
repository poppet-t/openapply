---
name: extract-ui-foundation-from-mockup
description: Use when work touches frontend structure, design system, styling, or component reuse. Extracts reusable foundations from APP_mockup without copying its demo sections into product features.
---

# extract-ui-foundation-from-mockup

## Use this when
- building or changing shared UI
- creating product layouts or screens
- deciding whether a mockup component is reusable
- migrating APP_mockup patterns into packages/ui

## Read first
- `AGENTS.md`
- `docs/ui-implementation-bridge.md`
- `APP_mockup/guidelines/Guidelines.md`
- relevant files in `APP_mockup/src/`
- relevant style/theme files in `APP_mockup/src/styles/`
- `APP_mockup/default_shadcn_theme.css`

## Extract
- theme tokens
- shadcn/ui primitives
- reusable utility patterns
- component variants
- layout and app-shell ideas
- motion/feedback conventions that fit production UX

## Do not carry over blindly
- static marketing sections
- hardcoded demo content
- mock-only notification demos
- dependencies or patterns marked for removal in the architecture docs

## Output
- what to reuse directly
- what to adapt
- what to discard
- target files/packages for the extracted foundation

