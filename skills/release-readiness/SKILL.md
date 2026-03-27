---
name: release-readiness
description: Use before merging or shipping milestone-sized work in OpenApply. Reviews code, docs, rollout notes, validation evidence, and unresolved risks.
---

# release-readiness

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

