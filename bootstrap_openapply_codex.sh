#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="${1:-.}"
SKILLS_ROOT="${REPO_ROOT}/skills"

mkdir -p "${REPO_ROOT}"
mkdir -p "${SKILLS_ROOT}"

write_file() {
  local path="$1"
  mkdir -p "$(dirname "$path")"
  cat > "$path"
}

create_skill() {
  local skill_name="$1"
  local skill_description="$2"
  local skill_body="$3"
  local skill_dir="${SKILLS_ROOT}/${skill_name}"

  mkdir -p "${skill_dir}"
  cat > "${skill_dir}/SKILL.md" <<EOF
---
name: ${skill_name}
description: ${skill_description}
---

${skill_body}
EOF
}

# ------------------------------------------------------------------------------
# AGENTS.md
# ------------------------------------------------------------------------------

write_file "${REPO_ROOT}/AGENTS.md" <<'EOF'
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
EOF

# ------------------------------------------------------------------------------
# Skills
# ------------------------------------------------------------------------------

create_skill "plan-from-architecture" \
"Use when implementing any non-trivial OpenApply task. Reads the PRD, architecture docs, UI bridge, and current plan, then updates plans/current-plan.md with the smallest safe milestone plan." \
'# plan-from-architecture

## Use this when
- the task spans multiple files or packages
- the task touches architecture boundaries
- the task needs sequencing before coding
- a milestone must be narrowed into an implementation slice

## Read first
- `AGENTS.md`
- `docs/PRD.md`
- `docs/architecture.md`
- `docs/ui-implementation-bridge.md`
- `plans/current-plan.md`
- relevant ADRs

## Steps
1. Restate the task in product terms.
2. Identify the smallest milestone-aligned slice.
3. List exact files/packages likely to change.
4. List explicit constraints and non-goals.
5. Add validation steps.
6. Update `plans/current-plan.md`.

## Guardrails
- do not code unless explicitly asked
- preserve the approved architecture
- prefer vertical slices
- do not assume AWS/serverful infra
'

create_skill "extract-ui-foundation-from-mockup" \
"Use when work touches frontend structure, design system, styling, or component reuse. Extracts reusable foundations from APP_mockup without copying its demo sections into product features." \
'# extract-ui-foundation-from-mockup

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
'

create_skill "implement-vertical-slice" \
"Use when implementing a milestone-sized OpenApply feature across UI, API, data, and tests. Keeps the work narrow, product-visible, and aligned with plans/current-plan.md." \
'# implement-vertical-slice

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
'

create_skill "schema-guardian" \
"Use when changing database schema, API contracts, extension-web message shapes, or AI pipeline payloads in OpenApply. Prevents silent contract drift." \
'# schema-guardian

## Use this when
- changing DB models or migrations
- changing API request/response shapes
- changing extension-web coordination payloads
- changing job, scoring, alert, or optimizer payload contracts

## Read first
- `AGENTS.md`
- `docs/architecture.md`
- relevant schema/migration files
- producers
- consumers
- `plans/current-plan.md`

## Steps
1. List producers.
2. List consumers.
3. Classify change as additive, risky, or breaking.
4. Note required downstream updates.
5. Refuse silent drift.

## Output
- compatibility verdict
- affected packages/files
- required validations
'

create_skill "vercel-deployment-readiness" \
"Use when changes affect deployment shape, server code, scheduled jobs, environment variables, monorepo structure, or Vercel config for OpenApply." \
'# vercel-deployment-readiness

## Use this when
- changing app/package layout
- changing server entry points
- adding cron-triggered functionality
- changing environment variables
- changing deployment config or vercel.json
- changing build or workspace behavior

## Read first
- `AGENTS.md`
- `docs/architecture.md`
- `docs/rollout-plan.md`
- relevant workspace and deployment files

## Check for
- Vercel-compatible package boundaries
- function/deployment entry points
- cron route shape
- environment variable documentation
- preview vs production assumptions
- monorepo build impact

## Output
- deployment impact summary
- required config changes
- risks for preview/production
- follow-up validation steps
'

create_skill "extension-boundary-check" \
"Use when implementing or reviewing Chrome extension code, LinkedIn-facing logic, or extension-web auth/session handoff in OpenApply." \
'# extension-boundary-check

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
'

create_skill "release-readiness" \
"Use before merging or shipping milestone-sized work in OpenApply. Reviews code, docs, rollout notes, validation evidence, and unresolved risks." \
'# release-readiness

## Use this when
- a feature slice is ready for merge
- a milestone is nearing completion
- deployment/release implications need confirmation

## Read first
- `AGENTS.md`
- `plans/current-plan.md`
- `plans/validation-report.md` if present
- `docs/rollout-plan.md`
- changed files
- review notes

## Verify
- scope matches the milestone
- validations were actually run
- unresolved risks are documented
- rollout docs reflect the change
- no silent contract drift remains

## Output
- ready / not ready verdict
- blockers
- follow-up actions
'

echo "Bootstrapped Codex OpenApply/Vercel files in: ${REPO_ROOT}"
echo
echo "Created:"
echo "  - AGENTS.md"
echo "  - skills/plan-from-architecture/SKILL.md"
echo "  - skills/extract-ui-foundation-from-mockup/SKILL.md"
echo "  - skills/implement-vertical-slice/SKILL.md"
echo "  - skills/schema-guardian/SKILL.md"
echo "  - skills/vercel-deployment-readiness/SKILL.md"
echo "  - skills/extension-boundary-check/SKILL.md"
echo "  - skills/release-readiness/SKILL.md"
echo
echo "Next:"
echo "  1. Review AGENTS.md"
echo "  2. Make sure docs/PRD.md, docs/architecture.md, docs/ui-implementation-bridge.md, and plans/current-plan.md exist"
echo "  3. Start Codex in the repo and ask it to read AGENTS.md and the docs before planning"