# OpenApply — Rollout Plan

## Current Web Showcase Release

The currently validated release is a **web-only Vercel UI showcase** for
external reviewers. It is intentionally frontend-only and uses a temporary
local preview session instead of real auth.

- audience: external reviewers
- platform: Vercel
- project root directory: `apps/web`
- install command: `pnpm install`
- build command: `pnpm --filter @openapply/web build`
- output directory: `dist`
- routing: SPA rewrites via `apps/web/vercel.json`
- reviewer access model:
  - landing page -> preview login -> onboarding preview -> dashboard/jobs/tracker placeholders
- current dependencies:
  - no backend/API package
  - no environment variables
  - no Vercel Functions
  - no cron routes

The release is launch-safe locally, but a real Vercel preview deployment still
requires a linked Vercel project and pulled project settings.

## Current Web Baseline (Validated For M0.1 And Showcase Hardening)

The current milestone only ships the frontend foundation in `apps/web`. Until
an API/server package exists and rollout docs are formally updated, the
validated deployment assumption for the web product is:

- platform: Vercel
- project root directory: `apps/web`
- install command: `pnpm install`
- build command: `pnpm --filter @openapply/web build`
- output directory: `apps/web/dist`
- current scope: static web routes and a temporary local preview session only

No Vercel Functions, cron routes, server entry points, or runtime environment
variables are required for this slice.

Everything below this point remains **future-state rollout planning** and is
not the current validated deployment shape for the UI showcase release.

## Environments

| Environment | Purpose | Infrastructure | Data |
|---|---|---|---|
| **Local dev** | Individual developer machines | Docker Compose (Postgres, Redis, MinIO) | Seeded fixtures (5 users, 50 jobs, sample resumes) |
| **Staging** | Integration testing, QA, demo | AWS ECS Fargate (single instance), RDS (db.t3.medium), ElastiCache | Realistic synthetic data; refreshed weekly |
| **Production** | Live users | AWS ECS Fargate (2+ instances, auto-scaling), RDS (db.r6g.large, multi-AZ), ElastiCache (multi-AZ) | Real user data; encrypted, backed up |

### Environment Parity
- Same Docker images in staging and production (different env vars)
- Same database schema (migrations run in staging first, then production)
- Same Redis configuration
- Feature flags distinguish staging-only features from production-ready ones

## Migration Steps

### Phase 0 — Foundation (April 2026)

1. **Infrastructure provisioning:**
   - Terraform: VPC, ECS cluster, RDS instance, ElastiCache, S3 buckets, CloudFront distribution, Route 53 DNS
   - GitHub Actions: CI pipeline (lint, type-check, test, build, deploy)
   - Sentry project, Grafana dashboards, PostHog instance

2. **Database initialization:**
   - Run migration set 001-010 (users → resumes → jobs → scores → applications → events → contacts → ghost signals → alerts → notifications → indexes)
   - Seed staging with synthetic data
   - Verify backup automation and test restore procedure

3. **Application deployment:**
   - Deploy backend to ECS (staging)
   - Deploy SPA to S3 + CloudFront (staging)
   - Verify health checks, logging, error tracking

### Phase 1 — MVP Launch (May 2026)

1. **Pre-launch checklist:**
   - [ ] All Phase 1 validation gates pass
   - [ ] Load test: 100 concurrent users, 30min, all targets met
   - [ ] OWASP ZAP scan: zero high/critical
   - [ ] Data export + deletion endpoints tested
   - [ ] Monitoring dashboards operational
   - [ ] Incident response runbook drafted
   - [ ] Privacy policy + ToS published

2. **Rollout:**
   - Deploy to production (initially invite-only, 50-100 beta users)
   - Monitor error rates, latency, and user behavior for 1 week
   - Fix critical issues; iterate on feedback
   - Open to public signups after beta validation

### Phase 2 — Ghost Detection + Alerts (June 2026)

1. **Feature flag rollout:**
   - Enable `ghost_detection_enabled` for internal team (3-5 days)
   - Enable for 5% of users (24h canary)
   - Enable for 25% (48h early access)
   - Enable for 100% (GA)
   - Same progression for `alerts_enabled`

2. **Monitoring focus:** Ghost detection false positive rate, notification delivery latency, LinkedIn rate limiting

### Phase 3 — Extension + CV Optimization (July 2026)

1. **Chrome Web Store submission:**
   - Submit extension for review 2-3 weeks before target launch
   - Prepare sideload distribution as backup if review is delayed
   - Submit to Edge Add-ons store simultaneously

2. **Extension staged rollout:**
   - Chrome Web Store: 5% (24h) → 25% (48h) → 100%
   - Monitor: crash rate, autofill success rate, LinkedIn selector match rate
   - Server-side kill switch ready for immediate disable if needed

3. **CV optimization rollout:**
   - Enable for internal team (1 week)
   - Enable for pro/premium subscribers (1 week)
   - Enable for all users

### Phase 4 — Refinement (August 2026)

1. **AI model update rollout:**
   - Deploy new model in shadow mode (runs in parallel, results logged but not shown) — 1 week
   - A/B test (50/50 split) — 1 week
   - Full rollout if metrics equal or better
   - Instant rollback via `ml_model_version` feature flag if degradation detected

2. **Compliance verification:**
   - GDPR/PDPA audit with counsel
   - DPIA finalized and filed
   - Accessibility audit results remediated

## Feature Flag Strategy

### Flag Types

| Type | Lifetime | Examples |
|---|---|---|
| **Release flags** | Temporary (remove within 2 weeks of GA) | `ghost_detection_enabled`, `alerts_enabled`, `extension_autofill_enabled`, `cv_optimization_v2_enabled` |
| **Ops flags** | Long-lived | `linkedin_scraping_enabled` (kill switch), `llm_provider_primary`, `debug_logging_enabled` |
| **Experiment flags** | Temporary (A/B tests) | `match_score_model_v2`, `ghost_detection_ml_vs_rules` |

### Implementation
- Lightweight DB-backed flag table (no external service needed at v1 scale)
- Server-side evaluation (prevents unreleased features from leaking to client)
- Extension: flags fetched at initialization with local cache (avoid latency on every action)
- Admin UI for toggling flags without deploy

### Flag Hygiene
- Every release flag has a cleanup ticket created at time of flag creation
- Flags not removed within 30 days of GA are flagged in weekly review
- Maximum 15 active flags at any time

## Rollback Plan

### Per-Component Rollback

| Component | Method | RTO | Notes |
|---|---|---|---|
| **Backend API** | Redeploy previous container image via ECS blue/green | <5 min | Previous image always available in ECR |
| **Frontend SPA** | Revert to previous S3 build artifacts + CloudFront invalidation | <5 min | Keep last 5 builds in S3 |
| **Browser extension** | Server-side kill switch disables features immediately; Chrome Web Store revert takes 1-3 days | <1 min (kill switch) | Kill switch is the primary rollback for extension |
| **Database migration** | Forward-only; deploy backward-compatible code first | N/A | Never rollback schema; use expand-then-contract |
| **AI/ML model** | Switch `ml_model_version` flag to previous version | <2 min | Workers reload model on next request |
| **Feature flag** | Disable flag; takes effect immediately server-side | <1 min | Primary mechanism for rapid rollback |

### Rollback Decision Criteria

Trigger rollback if any of these occur within 30 minutes of deploy:
- API 5xx error rate > 2% (baseline: <0.1%)
- p95 API latency > 3x baseline
- Extension crash rate > 5% of active installs
- Any data integrity issue (duplicate records, lost data)
- Security vulnerability discovered

### Rollback Procedure

1. **Detect:** Automated alerting (Sentry, Grafana) or manual observation
2. **Decide:** On-call engineer assesses severity; P1 = immediate rollback, P2 = investigate first
3. **Execute:** Disable feature flag (if feature-specific) OR redeploy previous image (if systemic)
4. **Verify:** Confirm error rates return to baseline; run smoke tests against production
5. **Communicate:** Post incident update to team Slack channel
6. **RCA:** Post-incident review within 48 hours; document in incident log

## Post-Release Verification

### Smoke Tests (Automated, Run After Every Deploy)

1. Health check endpoint returns 200
2. Auth flow: register → login → refresh token → access protected endpoint
3. Resume upload: upload PDF → verify parsing completes
4. Job import: submit job payload → verify stored and scored
5. Tracker: create application → update status → verify history
6. Notification: trigger test notification → verify delivery

### Canary Metrics (Monitored for 30 Minutes Post-Deploy)

| Metric | Threshold | Action if Exceeded |
|---|---|---|
| API error rate (5xx) | >1% | Auto-rollback |
| API latency p95 | >2x baseline | Alert on-call |
| Worker queue depth | >500 sustained | Alert on-call |
| Sentry new issues | >5 new unique errors | Alert on-call |
| Extension crash rate | >2% | Kill switch |

### Weekly Health Review

- Review Grafana dashboards for trends (latency creep, error rate drift)
- Review ghost detection override rate (proxy for false positive rate)
- Review notification delivery SLA compliance
- Review dependency vulnerability scan results (Snyk/Dependabot)
- Review feature flag inventory (clean up stale flags)

## Disaster Recovery

### Backup Strategy
- **Database:** RDS automated backups (daily snapshots, 7-day retention) + continuous WAL archiving (point-in-time recovery to any second within 7 days)
- **File storage:** S3 versioning enabled; cross-region replication for critical buckets
- **Configuration:** All infrastructure as Terraform code in version control

### Recovery Targets
- **RPO (Recovery Point Objective):** <1 minute (continuous WAL archiving)
- **RTO (Recovery Time Objective):** <1 hour (automated failover for RDS multi-AZ; manual restore for catastrophic failure)

### DR Testing
- Database restore from backup tested monthly (Phase 4 onward)
- Full environment rebuild from Terraform tested quarterly
- Failover test (simulate primary failure) tested before Phase 4 launch
