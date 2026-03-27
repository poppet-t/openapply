---
name: extension-boundary-check
description: Use when implementing or reviewing Chrome extension code, LinkedIn-facing logic, or extension-web auth/session handoff in OpenApply.
---

# extension-boundary-check

## Use this when
- changing extension auth/session logic
- changing content scripts or background/service worker logic
- changing extension APIs consumed by the web app
- changing LinkedIn-facing flows

## Read first
- `AGENTS.md`
- `docs/architecture.md`
- relevant extension files
- relevant web app/session files

## Check for
- explicit boundary between extension and web app
- user-initiated workflow assumptions
- secret handling and token scope
- contract drift between extension and API/web
- permission creep

## Output
- boundary summary
- risks
- contract updates needed
- tests/review required

