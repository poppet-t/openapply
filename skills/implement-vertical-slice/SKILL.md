---
name: implement-vertical-slice
description: Use when implementing a milestone-sized OpenApply feature across UI, API, data, and tests. Keeps the work narrow, product-visible, and aligned with plans/current-plan.md.
---

# implement-vertical-slice

## Use this when
- building a feature milestone
- connecting frontend and backend for a user-visible outcome
- implementing one coherent PRD slice end to end

## Read first
- `AGENTS.md`
- `docs/architecture.md`
- `docs/ui-implementation-bridge.md`
- `plans/current-plan.md`

## Steps
1. Identify the exact user-visible outcome.
2. Identify the minimum packages/files required.
3. Reuse existing UI foundation where possible.
4. Implement the narrowest server/data contract needed.
5. Add or update tests.
6. Run narrow validations first.
7. Update plan/docs if the slice changes assumptions.

## Guardrails
- prefer product flows over demo pages
- keep contracts explicit
- do not widen scope mid-slice
- keep the repo buildable

