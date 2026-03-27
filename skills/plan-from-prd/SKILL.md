---
name: plan-from-prd
description: Use when turning a PRD into an implementation-ready plan before coding. Reads the PRD, architecture docs, UI bridge, and current repo state, then writes the smallest milestone-aligned execution plan.
---

# plan-from-prd

## Use this when
- starting a new product or milestone from a PRD
- converting product requirements into implementation work
- planning before coding
- narrowing a broad feature into milestone-sized slices
- reconciling product requirements with the existing codebase

## Do not use this when
- the work is already fully planned in `plans/current-plan.md`
- the task is only a tiny local code edit
- the task is implementation-only with no planning needed

## Read first
- `AGENTS.md`
- `docs/PRD.md`
- `docs/architecture.md` if it exists
- `docs/ui-implementation-bridge.md` if it exists
- `plans/current-plan.md` if it exists
- relevant ADRs
- relevant existing code only as needed

## Mission
Turn the PRD into the smallest useful implementation plan that is concrete, milestone-aligned, and safe to execute.

## Planning goals
- preserve the PRD’s user outcomes and priorities
- separate v1 scope from later phases
- identify the smallest shippable slices
- align implementation with approved architecture
- surface assumptions, dependencies, and risks
- avoid overengineering

## Steps
1. Summarize the product goal in plain language.
2. Extract:
   - core users
   - core workflows
   - must-have v1 capabilities
   - non-goals if implied
   - constraints and success metrics
3. Compare PRD requirements against the current repo state.
4. Identify what already exists that can be reused.
5. Break the work into milestone-sized slices.
6. For the current slice, list:
   - exact user-visible outcome
   - exact packages/files likely to change
   - required contracts and dependencies
   - validation gates
   - done criteria
7. Write or update `plans/current-plan.md`.
8. If architecture is missing or conflicts with the PRD, flag that explicitly instead of inventing a silent solution.

## Output
Update `plans/current-plan.md` with:
- task or milestone summary
- v1 scope for this slice
- non-goals
- relevant files/packages
- numbered execution plan
- validation steps
- risks / assumptions
- done criteria

## Guardrails
- do not code unless explicitly asked
- do not treat the PRD as license to redesign everything
- prefer simple, evolvable implementation plans
- prefer milestone-sized slices over giant project plans
- if `APP_mockup/` is relevant, treat it as UI foundation input, not product truth
- if the PRD and existing architecture conflict, follow the PRD for product intent and document the required architecture update