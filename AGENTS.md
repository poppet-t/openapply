# AGENTS.md

## Mission
Build and maintain OpenApply as a production-oriented, Vercel-first TypeScript product.

OpenApply is a LinkedIn-first AI job search assistant with these core v1 feature families:
- match scoring
- ghost job detection
- CV optimization
- browser-assisted autofill
- application tracking
- job alerts

## Source of truth order
When instructions conflict, use this order:
1. `docs/PRD.md`
2. `docs/architecture.md`
3. `docs/ui-implementation-bridge.md`
4. `plans/current-plan.md`
5. `docs/decisions/*.md`
6. this `AGENTS.md`
7. existing code

## Core implementation stance
- Preserve the approved architecture unless a task explicitly requires change.
- Prefer a modular monolith over unnecessary service sprawl.
- Prefer Vercel-native deployment assumptions over serverful/ECS assumptions.
- Prefer vertical slices that ship real user value.
- Keep diffs narrow, reviewable, and testable.
- Preserve code health over novelty.

## APP_mockup rule
`APP_mockup/` is the frontend foundation kit and design reference.

Reuse directly where appropriate:
- shadcn/ui primitives
- theme/token architecture
- shared utility patterns
- Tailwind/Vite-era frontend conventions that still fit the chosen app structure

Extract and formalize these patterns into the shared UI system:
- glassmorphism cards
- status color variants
- purple glow button treatments
- scoring and feedback display motifs
- notification/toast patterns

Do not treat mockup marketing/demo sections as production feature architecture.
Do not cargo-cult landing page sections into authenticated product flows.

## Required architectural shape
Target structure unless the repo strongly justifies another equivalent layout:

- `apps/web`
- `apps/extension`
- `apps/api` or equivalent Vercel-compatible server package
- `packages/ui`
- `packages/config`
- `packages/types`
- `packages/lib`
- `infra/vercel` or equivalent deployment/config area

## Deployment assumptions
- Deploy the web product on Vercel.
- Design server-side code for Vercel Functions.
- Design scheduled jobs for Vercel Cron Jobs.
- Design async/background workflows for Vercel-compatible execution.
- Do not assume always-on containers or BullMQ-style long-running workers unless explicitly justified and documented.
- Assume PostgreSQL + pgvector through a Vercel-compatible external Postgres provider.

## Frontend rules
- Dark-first theme for v1.
- Shared design system should live outside feature code.
- Product views must be built from real user flows, not mockup demo sections.
- Missing product states must be added deliberately:
  - auth
  - onboarding
  - empty states
  - loading states
  - error states
  - responsive behavior
  - accessibility
  - authenticated dashboards and workspaces

## Backend rules
- Keep module boundaries explicit.
- Keep contracts explicit and typed.
- Prefer simple REST/OpenAPI-style boundaries unless architecture docs say otherwise.
- Document schema and interface changes.
- Keep AI usage behind clear service boundaries.

## Extension rules
- Treat browser extension logic and web app logic as separate packages/modules.
- Preserve clear auth/session boundaries between extension and web app.
- Treat LinkedIn-facing behaviors as user-initiated extension workflows, not server-side scraping.

## Context discipline
- Read relevant files before editing.
- For non-trivial tasks, update `plans/current-plan.md` first.
- Pass only the relevant subset of files to subagents.
- Convert important decisions into durable docs instead of leaving them in chat.
- If context gets noisy, rewrite milestone state into `plans/current-plan.md`.

## Validation discipline
Run the narrowest relevant checks first, then broader checks if needed.

Typical order:
1. typecheck or lint for touched package
2. narrow unit/integration tests
3. feature/package-specific validation
4. broader app validation
5. deployment-readiness checks if infra is touched

## Required review triggers
Use extra caution and explicit review for changes touching:
- auth
- billing
- user data
- extension/web session boundaries
- AI prompts/scoring pipelines
- scheduled jobs
- notification delivery
- schema changes
- deployment config
- environment variable handling

## Non-negotiable constraints
- Do not silently change schemas.
- Do not silently change public/internal contracts.
- Do not silently widen scope.
- Do not add dependencies casually.
- Do not keep dead demo code in product paths.
- Do not implement AWS/ECS assumptions unless architecture docs are formally changed.

## Expected output format
For substantive tasks, end with:
1. summary
2. changed files
3. validations run
4. risks / follow-ups
5. docs or plan files updated
