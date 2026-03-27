---
name: plan-from-architecture
description: Use when implementing any non-trivial OpenApply task. Reads the PRD, architecture docs, UI bridge, and current plan, then updates plans/current-plan.md with the smallest safe milestone plan.
---

# plan-from-architecture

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

