---
name: schema-guardian
description: Use when changing database schema, API contracts, extension-web message shapes, or AI pipeline payloads in OpenApply. Prevents silent contract drift.
---

# schema-guardian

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

