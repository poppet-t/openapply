# OpenApply — Current Milestone Plan

## Status Update

- `M0.1 — Web Foundation and Signed-In Shell` is implemented and review fixes are applied.
- The repo now contains a buildable `apps/web`, `packages/ui`, and `packages/config` foundation.
- Protected workspace routes now redirect unauthenticated users to `/login` until real auth wiring lands.
- Placeholder routes now exist for `/pricing`, `/optimize`, `/alerts`, and `/settings`.
- No API, schema, extension, or background-worker implementation was introduced in `M0.1`.
- `M0.2 — Authenticated onboarding plumbing for profile import entry points` is implemented as a local-preview-only onboarding flow.
- The current release-hardening slice is `Vercel UI Showcase Release`.

## Product Goal

OpenApply v1 is a LinkedIn-first AI job search assistant. The product goal is a tight workflow where users can move from discovering a LinkedIn job to evaluating fit, optimizing their CV, applying with browser assistance, and tracking the result inside one dark-first web product and companion extension.

## Current Release Hardening Slice

### Slice Name
**Vercel UI Showcase Release**

### User-Visible Outcome

External reviewers can open the Vercel-hosted `apps/web` static SPA and follow one stable product path:

1. public landing page
2. explicit preview login entry
3. three-step onboarding preview
4. dashboard, jobs, tracker, and placeholder product routes

### In Scope

1. Add SPA rewrite support for direct route entry and refresh in the deployed web app root.
2. Keep the preview-session access model and make it explicit from the public navigation and landing hero.
3. Keep showcase copy honest:
   - preview-only auth language
   - no implication that OAuth, LinkedIn import, resume parsing, scoring, or alerts are live
4. Preserve the extracted APP_mockup-derived design system and existing product shell.
5. Record the exact Vercel deployment assumption and local validation evidence.

### Explicitly Out Of Scope

1. real Vercel project linking or preview promotion
2. backend/API work
3. environment variables
4. Vercel Functions or cron routes
5. extension or schema changes

### Relevant Files

1. `apps/web/vercel.json`
2. `apps/web/src/app/layouts/public-layout.tsx`
3. `apps/web/src/features/landing/pages/landing-page.tsx`
4. `apps/web/src/features/auth/*`
5. `apps/web/src/features/onboarding/*`
6. `apps/web/src/features/dashboard/*`
7. `apps/web/src/components/shared/app-shell.tsx`
8. `apps/web/src/test/*`
9. `plans/current-plan.md`
10. `plans/validation-report.md`
11. `docs/rollout-plan.md`

### Done Criteria

1. `apps/web` contains Vercel SPA rewrite config for deep links and refreshes.
2. Landing and public navigation clearly route reviewers into the preview flow.
3. Login and signup explicitly describe the reviewer-preview behavior.
4. Protected-route behavior remains:
   - no preview session -> `/login`
   - incomplete onboarding -> `/onboarding/import`
   - completed onboarding -> dashboard and workspace routes
5. Product showcase copy stays honest and preview-only.
6. Local validation covers lint, typecheck, tests, build, deep-link HTTP responses, route-entry screenshots, and refresh-safe reviewer paths.
7. Rollout docs clearly separate the current web-only Vercel showcase from the older future-state AWS/serverful rollout notes.

## Recommended Next Slice

### Slice Name
**M0.2 — Authenticated onboarding plumbing for profile import entry points**

### Why This Is The Best Next Slice

`M0.1` established the shell, but preview users can still reach the workspace without completing any profile setup. The architecture and UI bridge both expect onboarding to be the first authenticated product flow: choose an import source, review the core profile data OpenApply will use, set job preferences, and only then land in the dashboard.

`M0.2` is the smallest milestone-sized step that turns the placeholder preview into a real authenticated flow without widening into backend or extension work:

1. keep the temporary local preview session as the auth stand-in
2. add route progression so incomplete onboarding cannot be bypassed
3. deliver the first real onboarding actions for LinkedIn-first profile setup

## Exact Slice

### User-Visible Outcome

A user can enter the OpenApply preview and complete a real three-step onboarding flow:

1. choose a profile import entry point:
   - LinkedIn as the primary source
   - base resume upload with file validation
2. review and confirm the core profile details that future scoring, autofill, and optimization will use
3. set the first job preferences, then land in the dashboard

Until onboarding is completed, authenticated workspace routes redirect back into the onboarding flow.

### In Scope

1. Keep the temporary local preview session, but add onboarding-completion routing on top of it.
2. Replace the single onboarding placeholder page with three route-backed steps:
   - import
   - review
   - preferences
3. Add the first real onboarding state model in the web app only:
   - selected import source
   - optional resume file metadata
   - core profile fields
   - first-pass job preferences
4. Validate resume selection on the client:
   - PDF or DOCX only
   - max 10 MB
5. Persist onboarding draft state locally for the preview flow.
6. Update the dashboard entry state so completed onboarding produces visible workspace progress.
7. Add route and accessibility coverage for the new guarded onboarding flow.

### Explicitly Out of Scope

1. real OAuth or auth backend wiring
2. LinkedIn extension integration or live LinkedIn profile import
3. resume file upload to a backend or resume parsing
4. database schema or migrations
5. OpenAPI or shared API contracts
6. jobs ingestion, scoring, ghost detection, optimization, alerts, or autofill logic
7. new deployment config, server entry points, or worker infrastructure

## APP_mockup Reuse Plan

### Reuse Directly

1. the already-extracted `packages/ui` primitives and theme tokens that originated from `APP_mockup`
2. the existing glass card, glow button, badge, input, separator, and sheet foundations
3. the onboarding step treatment described in `docs/ui-implementation-bridge.md`

### Adapt Into Production

1. import-source cards into real onboarding actions, not demo panels
2. status chips into onboarding state labels such as selected source and readiness
3. empty-state and summary card composition so the dashboard reflects onboarding progress without fake data

### Discard Or Keep As Reference Only

1. `HeroSection`, `DiscoverSection`, `VerifySection`, `OptimizeSection`, `ApplySection`, and `TrackSection` as onboarding feature code
2. hardcoded demo cards, scores, tracker rows, and notification payloads
3. chart and sidebar demo components that are not needed for this onboarding slice
4. any mockup copy that implies live import, parsing, or scoring before those integrations exist

## Relevant Files And Packages

### Expected To Change In This Slice

1. `apps/web/src/app/routes.tsx`
2. `apps/web/src/app/guards/*`
3. `apps/web/src/app/layouts/onboarding-layout.tsx`
4. `apps/web/src/features/auth/*`
5. `apps/web/src/features/onboarding/*`
6. `apps/web/src/features/dashboard/*`
7. `apps/web/src/test/*`
8. `plans/current-plan.md`
9. `plans/validation-report.md`

### Expected To Stay Untouched

1. `apps/api/*`
2. `apps/extension/*`
3. `packages/config/*`
4. `packages/lib/*`
5. `packages/types/*`
6. `infra/vercel/*`
7. `APP_mockup/*` except as read-only reference

## Constraints

1. Preserve the approved modular-monolith architecture and Vercel-first deployment stance.
2. Do not redesign backend architecture in this slice.
3. Do not assume AWS/ECS, always-on containers, BullMQ workers, or Redis queues.
4. Keep the slice reviewable: web onboarding only, no backend or extension coupling yet.
5. Preserve the APP_mockup-derived design language, but do not cargo-cult marketing/demo sections into product flows.
6. Keep the theme dark-first for v1.
7. Shared design primitives must live outside feature code.
8. Any new onboarding state must remain local preview state, not an implied backend contract.

## Contracts And Schema Callout

This slice should introduce **no database schema changes** and **no public or internal API contract changes**.

If implementation needs onboarding draft types, keep them local to `apps/web` and clearly scoped to preview-only client state. Do not promote them into shared DTOs, API payloads, or database schema.

## Numbered Execution Plan

1. Formalize `M0.2` in the plan before editing code.
2. Add local onboarding draft persistence and completion helpers inside `apps/web`.
3. Add route guards so preview users are redirected into onboarding until the flow is complete.
4. Replace the placeholder onboarding page with route-backed import, review, and preferences steps.
5. Add client-side resume file validation and honest LinkedIn-first import entry copy.
6. Update the dashboard entry state so completed onboarding produces visible progress.
7. Add or update tests for guarded routes, onboarding progression, and accessibility.
8. Run narrow validation and record the results.

## Validation Steps

1. package-level lint for touched workspace packages
2. package-level typecheck for the touched packages
3. narrow component/route tests for onboarding progression and route guards
4. feature-specific accessibility validation for the onboarding flow and guarded dashboard route
5. production build validation for `apps/web`
6. responsive/manual sanity pass for onboarding on mobile and desktop

## Done Criteria

This slice is done when all of the following are true:

1. preview users can reach `/onboarding/*` only after entering the preview session, and unauthenticated users still redirect to `/login`
2. authenticated workspace routes redirect to onboarding until the onboarding draft is complete
3. `/onboarding/import` offers real LinkedIn-first and resume-first entry points
4. resume selection is validated on the client for type and size before the user can continue
5. `/onboarding/review` captures the core profile details the product will later use
6. `/onboarding/preferences` captures the first job preference fields and can complete the flow
7. finishing onboarding lands the user in the dashboard with visible progress beyond the original empty placeholder
8. the slice passes the listed validation steps
9. no API, database, extension, or background-worker implementation is introduced

## Risks And Assumptions

1. `docs/architecture.md` and `docs/decisions/ADR-0001-initial-architecture.md` still contain AWS/ECS, Redis, and BullMQ assumptions that conflict with the repo-level Vercel-first stance. This slice must avoid depending on those sections; reconcile those docs before backend and async implementation.
2. The mockup ships standard shadcn scaffolding plus a large amount of demo-only markup. This slice should reuse only the foundations already extracted or the minimum additional primitive needed.
3. The LinkedIn import and resume parse integrations do not exist yet, so onboarding copy and state must stay honest about what is preview-only vs. live.
4. This slice is expected to use local preview persistence only; real auth, profile import, and backend storage remain later milestones.
