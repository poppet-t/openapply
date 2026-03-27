---
name: vercel-deployment-readiness
description: Use when changes affect deployment shape, server code, scheduled jobs, environment variables, monorepo structure, or Vercel config for OpenApply.
---

# vercel-deployment-readiness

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

