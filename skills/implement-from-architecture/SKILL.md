---
name: implement-from-architecture
description: Use when implementing a non-trivial feature or milestone from approved architecture docs and plans. Reads architecture, UI bridge, ADRs, and current plan, then executes the smallest safe implementation slice.
---

# implement-from-architecture

## Use this when
- implementing a milestone or feature from approved architecture docs
- translating `docs/architecture.md` into real code
- building a vertical slice across frontend, API, data, extension, or jobs
- the task is larger than a tiny local edit
- you need to keep implementation aligned with architectural decisions

## Do not use this when
- the task is only planning
- the task is only exploratory repo mapping
- the task is a very small isolated fix with no architectural impact
- the architecture is still undecided

## Read first
- `AGENTS.md`
- `docs/PRD.md`
- `docs/architecture.md`
- `docs/ui-implementation-bridge.md` if frontend is involved
- `plans/current-plan.md`
- relevant files in `docs/decisions/`
- relevant code in the touched packages/apps

## Mission
Implement the smallest safe, milestone-aligned slice from the approved architecture.

## Steps
1. Restate the exact user-visible or system-visible outcome.
2. Identify the smallest implementation slice that delivers that outcome.
3. List the exact files, packages, and contracts likely to change.
4. Check whether the slice touches:
   - shared UI foundations
   - API contracts
   - schema/migrations
   - extension/web boundaries
   - deployment/config
5. Reuse existing foundations first:
   - shared UI from `packages/ui` or `APP_mockup`-derived foundations
   - shared types/utilities
   - existing module boundaries
6. Implement the narrowest correct change.
7. Add or update tests when behavior changes.
8. Run the narrowest relevant validation first.
9. Update plan/docs if the implementation changes assumptions.
10. End with:
   - summary
   - changed files
   - validations run
   - risks / follow-ups
   - docs/plan files updated

## Guardrails
- preserve approved architecture unless explicitly told to change it
- prefer vertical slices over broad rewrites
- keep contracts explicit
- do not silently change schemas
- do not copy demo sections from `APP_mockup` into product features
- do not assume AWS/ECS or long-running workers for Vercel-first code
- keep the repo buildable

## If frontend is involved
- treat `APP_mockup/` as a foundation kit and design reference
- reuse tokens, primitives, and patterns
- build real product views, not marketing/demo pages
- include loading, empty, error, responsive, and authenticated states

## If backend/data is involved
- preserve module boundaries
- document contract changes
- use `schema-guardian` if schema or payloads change
- keep AI interactions behind clear service boundaries

## If extension work is involved
- preserve explicit boundary between extension and web app
- treat LinkedIn flows as user-initiated extension workflows
- use `extension-boundary-check` if auth/session or message shapes change