# OpenApply — System Architecture

## 1. Product Summary

OpenApply is an AI-powered job search assistant that helps job seekers discover, evaluate, optimize for, and apply to jobs — with LinkedIn as the primary operating surface. The platform combines job match scoring, ghost job detection, CV optimization, browser-assisted autofill, and application tracking into a single workflow.

**Target users:** Early-career professionals, experienced job seekers, career changers, and freelancers.

**LinkedIn-first strategy:** LinkedIn is the primary source for job discovery, profile import, and application workflows. Other job boards are secondary and deferred to post-v1.

## 2. Primary User Flows

### Flow A: Onboarding
Sign up (Google/LinkedIn OAuth) → Import LinkedIn profile or upload resume → System parses and creates structured profile → User reviews/edits → Lands on dashboard with initial job matches.

### Flow B: Job Discovery and Save
User browses LinkedIn → Extension injects "Save to OpenApply" button → User saves job → System ingests JD, computes match score, runs ghost detection → Job appears in dashboard.

### Flow C: Job Evaluation
User views job feed sorted by match score → Opens job detail with score breakdown (matched/missing skills, experience fit) → Sees ghost-risk indicator with explanation → Decides whether to pursue.

### Flow D: CV Optimization
User selects a job → Clicks "Optimize CV" → System extracts JD keywords, compares to resume → Generates tailored suggestions (keyword insertion, bullet rewrites, ATS formatting) → User accepts/rejects per suggestion → Exports optimized PDF/DOCX.

### Flow E: Application (Browser-Assisted Autofill)
User opens LinkedIn Easy Apply → Extension detects form → Prefills fields from profile → AI drafts answers for open-ended questions → User reviews and confirms → Extension submits → Application logged to tracker.

### Flow F: Application Tracking
User views Kanban board (Saved → Applied → Screening → Interviewing → Offer/Rejected) → Updates status → Adds notes, contacts, reminders → Views aggregate stats (response rate, pipeline velocity).

### Flow G: Alerts
User configures alert criteria (role, location, salary, remote) → System polls LinkedIn periodically → New matching jobs scored and ghost-checked → Notification sent within 15 minutes (in-app, email, or push).

## 3. System Context

```
┌─────────────┐     ┌──────────────────┐     ┌──────────────────┐
│  Browser     │────▶│  OpenApply API    │────▶│  PostgreSQL      │
│  Extension   │◀────│  (Fastify/Node)  │────▶│  + pgvector      │
│  (MV3)       │     │                  │────▶│                  │
└─────────────┘     │  ┌────────────┐  │     └──────────────────┘
                    │  │ BullMQ     │  │
┌─────────────┐     │  │ Workers    │  │     ┌──────────────────┐
│  React SPA   │────▶│  └────────────┘  │────▶│  Redis           │
│  (Vite)      │◀────│                  │     │  (cache+queue)   │
└─────────────┘     └──────────────────┘     └──────────────────┘
                           │    │
                    ┌──────┘    └──────┐
                    ▼                  ▼
            ┌──────────────┐   ┌──────────────┐
            │  LLM Provider │   │  S3/R2       │
            │  (OpenAI/     │   │  (file       │
            │   Anthropic)  │   │   storage)   │
            └──────────────┘   └──────────────┘
```

**External integrations:** LinkedIn (via browser extension DOM reading), LLM API (OpenAI/Anthropic), Stripe (billing), Resend/SES (email), S3/R2 (file storage).

## 4. Major Components and Responsibilities

### 4.1 Architecture Style: Modular Monolith

A single deployable backend organized into domain modules with explicit boundaries. Each module owns its database tables, service logic, and API surface. Modules communicate via direct function calls through TypeScript interfaces.

**Rationale:** The team is early-stage, the load is moderate (tens of thousands of users), and the coordination cost of microservices is unjustified before product-market fit. Any module can be extracted later if a specific scaling bottleneck emerges.

### 4.2 Backend Modules

| Module | Responsibility |
|---|---|
| `auth` | Registration, login, OAuth (Google/LinkedIn), JWT management, GDPR consent |
| `profile` | User profile, LinkedIn import, resume upload/parsing, skills inventory |
| `jobs` | Job data model, import from extension, search/filter, detail storage |
| `matching` | Match score computation, skill gap analysis, scoring weights, embeddings |
| `ghost` | Ghost job heuristics engine, confidence scoring, user feedback on flags |
| `optimizer` | Resume analysis against JD, keyword extraction, rewrite suggestions, export |
| `tracker` | Application pipeline (Kanban), checklists, reminders, contacts |
| `alerts` | Job scan scheduling, alert preferences, notification dispatch |
| `extension-api` | Dedicated API surface for browser extension communication |
| `billing` | Stripe integration, subscription management, usage metering |
| `shared` | Logging, error handling, rate limiting, pagination, GDPR data ops |

### 4.3 Background Workers

Separate processes from the same codebase (BullMQ on Redis):

- **Scoring worker:** Computes match scores for new jobs against user profiles
- **Optimizer worker:** Runs LLM-powered CV optimization (async, <5s target)
- **Scanner worker:** Polls for new LinkedIn jobs matching user alert criteria
- **Notification worker:** Dispatches notifications across channels (in-app, email, push)

## 5. Frontend Architecture

### 5.1 Stack

- **Framework:** React 18 SPA (no SSR needed — logged-in dashboard product)
- **Build:** Vite
- **Styling:** Tailwind CSS v4 + shadcn/ui (Radix primitives)
- **Routing:** React Router v7
- **Server state:** TanStack Query (React Query)
- **Client state:** Zustand (lightweight UI state)
- **Forms:** react-hook-form + zod validation (shared schemas with backend)
- **Animations:** Motion (framer-motion)
- **Charts:** recharts
- **Drag-and-drop:** react-dnd (Kanban tracker)
- **Icons:** Lucide React
- **Toasts:** sonner

### 5.2 Route Structure

**Public routes:** `/`, `/login`, `/signup`, `/pricing`
**Authenticated routes:** `/dashboard`, `/jobs`, `/jobs/:id`, `/optimize`, `/optimize/:jobId`, `/tracker`, `/alerts`, `/settings`, `/onboarding`

### 5.3 Directory Structure (Frontend)

```
apps/web/src/
  app/routes/          — Route definitions
  app/layouts/         — AuthenticatedLayout, PublicLayout, OnboardingLayout
  features/
    auth/              — Login, register, OAuth
    profile/           — Profile management, resume upload
    jobs/              — Job list, detail, search
    matching/          — Score display, breakdown
    ghost/             — Ghost detection badges, explanations
    optimizer/         — CV optimization workspace
    tracker/           — Kanban board, pipeline
    alerts/            — Alert config, notification center
    dashboard/         — Stats, charts
    onboarding/        — Import flow
  components/
    ui/                — shadcn primitives (from mockup)
    shared/            — Navbar, sidebar, app shell
  lib/
    api-client.ts      — Typed fetch wrapper
    query-keys.ts      — TanStack Query key factory
  hooks/               — Shared custom hooks
  styles/              — Tailwind config, theme, global CSS
```

## 6. Backend Architecture

### 6.1 Stack

- **Runtime:** Node.js with TypeScript
- **Framework:** Fastify (or NestJS on Fastify for more structure)
- **API style:** REST with OpenAPI 3.1 spec (auto-generates TypeScript client types)
- **Validation:** zod (shared schemas with frontend and extension)
- **ORM:** Drizzle ORM (lightweight, TypeScript-first)
- **Queue:** BullMQ (Redis-backed)
- **Auth:** JWT (RS256, 15min access + 30-day refresh with rotation)

### 6.2 Directory Structure (Backend)

```
server/src/
  modules/
    auth/              — controller, service, repository, schema
    profile/           — controller, service, repository, resume-parser
    jobs/              — controller, service, repository, linkedin-connector
    matching/          — controller, service, scoring-engine
    ghost/             — controller, service, heuristics-engine
    optimizer/         — controller, service, rewrite-engine
    tracker/           — controller, service, repository
    alerts/            — controller, service, scheduler, notifier
    extension/         — controller (dedicated extension routes)
    billing/           — controller, service, stripe-webhook
  workers/
    scoring.worker.ts
    optimizer.worker.ts
    scanner.worker.ts
    notification.worker.ts
  shared/
    ai/                — LLM client wrappers (embeddings, completion, cost tracker)
    database/          — Connection, migrations
    queue/             — BullMQ setup, job definitions
    middleware/        — Auth, rate-limit, CORS, error handler
    config/            — Env parsing, feature flags
  app.ts               — Fastify app setup
  server.ts            — Entry point
```

## 7. Browser Extension Architecture

**Target:** Chrome + Edge (Manifest V3)

| Component | Role |
|---|---|
| Content Script | Injects on LinkedIn pages. Reads job posting DOM, renders overlay badges (match score, ghost risk, "Save" button), detects application forms for autofill. |
| Service Worker | Background script. Manages auth tokens (`chrome.storage.session`), mediates content script ↔ API communication. |
| Popup | Minimal: login state, quick stats, link to web app. |
| Side Panel (v1.1) | Richer view for match breakdown and CV suggestions without leaving LinkedIn. |

**Auth flow:** Extension opens web app OAuth flow → receives token via `chrome.identity.launchWebAuthFlow` → stores in `chrome.storage.session` (access token) and `chrome.storage.local` (refresh token, encrypted by Chrome).

**Key security rule:** Tokens never touch content scripts. All API calls go through the service worker.

## 8. Interfaces and Contracts

### 8.1 REST API (Frontend ↔ Backend)

| Group | Key Endpoints |
|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/oauth/{provider}`, `POST /api/auth/refresh` |
| Profile | `GET/PATCH /api/profile`, `POST /api/resumes` (upload), `POST /api/profile/import-linkedin` |
| Jobs | `GET /api/jobs` (search/filter/paginate), `GET /api/jobs/:id`, `GET /api/jobs/:id/match`, `GET /api/jobs/:id/ghost` |
| Optimizer | `POST /api/optimizer/analyze`, `GET /api/optimizer/results/:id`, `POST /api/optimizer/export` |
| Tracker | `GET/POST /api/applications`, `PATCH /api/applications/:id`, `GET /api/applications/stats` |
| Alerts | `GET/POST/PATCH/DELETE /api/alerts`, `GET /api/notifications`, `PATCH /api/notifications/:id/read` |

### 8.2 Extension API (Extension ↔ Backend)

| Endpoint | Purpose |
|---|---|
| `POST /api/extension/identify-job` | Send LinkedIn job data, get match score + ghost score + tracker status |
| `POST /api/extension/autofill` | Get field mappings for application form autofill |
| `POST /api/extension/confirm-submit` | Log completed application to tracker |
| `GET /api/extension/ping` | Verify auth token validity |

### 8.3 Shared Validation

A `packages/shared/` directory containing zod schemas for all DTOs, used by frontend, backend, and extension builds. OpenAPI spec auto-generated from backend schemas.

## 9. Data Model Overview

### 9.1 Core Entities

| Entity | Key Fields | Notes |
|---|---|---|
| **User** | id, email, full_name, headline, skills (JSONB), desired_roles, desired_locations, min_salary, auth_provider, oauth_tokens (encrypted), subscription_tier | Profile + preferences |
| **Resume** | id, user_id, label, version, is_base, file_url, file_type, parsed_data (JSONB), raw_text, optimization_source_id (self-ref), optimization_job_id | Multiple versions per user; parsed_data has structured extraction |
| **JobPosting** | id, external_id (unique), source, title, company_name, location, is_remote, salary_min/max, description_raw/plain, required_skills[], posted_at, ghost_score, is_active | Deduplicated by external_id |
| **MatchScore** | id, user_id, job_id, resume_id, overall_score (0-1), breakdown (JSONB), model_version, computed_at | Unique on (user, job, resume) |
| **Application** | id, user_id, job_id, resume_id, status (enum), applied_at, notes, next_action, next_action_at | Unique on (user, job); status machine |
| **ApplicationEvent** | id, application_id, from_status, to_status, note, occurred_at | Audit trail for status changes |
| **ApplicationContact** | id, application_id, name, role, email, linkedin_url | Recruiter/hiring manager per application |
| **GhostJobSignal** | id, job_id, signal_type (enum), confidence (0-1), evidence (JSONB) | Multiple signals per job, aggregated into ghost_score |
| **AlertPreference** | id, user_id, name, filters (JSONB), channels[], frequency, is_active | User-defined alert rules |
| **Notification** | id, user_id, type, channel, title, body, payload (JSONB), delivery_status, sent_at, read_at | All notification types and channels |

### 9.2 Key Relationships

```
User 1──N Resume
User 1──N Application
User 1──N MatchScore
User 1──N AlertPreference
User 1──N Notification
JobPosting 1──N MatchScore
JobPosting 1──N Application
JobPosting 1──N GhostJobSignal
Application 1──N ApplicationEvent
Application 1──N ApplicationContact
Resume N──1 Resume (optimization chain)
Resume N──1 JobPosting (optimized for)
```

### 9.3 Storage Strategy

| Concern | Technology | Rationale |
|---|---|---|
| Primary data | PostgreSQL 16 + pgvector | ACID, JSONB, GIN indexes, vector similarity |
| Search (v1) | PostgreSQL tsvector | Sufficient for <5M jobs |
| Search (scale) | Typesense or Meilisearch | Faceted search, typo tolerance |
| Cache + queue | Redis 7 | BullMQ backend, session cache, rate limiting, sorted sets for scores |
| File storage | S3 / Cloudflare R2 | Presigned URLs, lifecycle policies |
| Realtime | WebSocket (Socket.IO) or SSE | In-app notification push |

## 10. AI/ML Pipeline

| Capability | Implementation | Latency Target |
|---|---|---|
| Resume parsing | LLM structured extraction + fallback regex parser | Sync on upload |
| Match scoring | Embedding similarity (pgvector) + rule-based keyword overlap | <2s (pre-compute resume embeddings) |
| Ghost detection | Rules engine (posting age, vagueness, salary, recruiter activity) + LLM vagueness classifier | Sync for rules, async for LLM |
| CV optimization | LLM generates keyword gaps + rewrite suggestions as structured JSON | <5s async |
| Autofill answers | LLM drafts answers given JD + resume + question | <3s async |

**Cost control:** Cache LLM responses (same JD shares embedding/ghost result). Use cheaper models (GPT-4o-mini, Haiku) for classification. Reserve larger models for CV rewriting. Per-user rate limits by tier.

**Embedding storage:** pgvector extension in PostgreSQL. Resume embeddings computed on upload; job embeddings on ingestion.

## 11. External Dependencies

| Service | Purpose | Risk Level |
|---|---|---|
| LinkedIn DOM | Job data, profile import, autofill target | **High** — DOM changes break extension |
| LLM provider (OpenAI/Anthropic) | Scoring, optimization, answer generation | Medium — abstraction layer allows swap |
| Stripe | Subscription billing | Low |
| Resend / AWS SES | Transactional + digest email | Low |
| S3 / Cloudflare R2 | Resume and file storage | Low |
| Chrome Web Store | Extension distribution | Medium — review delays |

## 12. Security Considerations

### Authentication
- JWT (RS256): 15-min access tokens, 30-day refresh tokens with rotation
- OAuth 2.0: Google + LinkedIn (Authorization Code + PKCE)
- Extension auth via `chrome.identity.launchWebAuthFlow`; tokens stored in `chrome.storage.session`
- Server-side token blocklist (Redis) for revocation

### Data Protection
- TLS 1.3 for all transit; HSTS with preload
- AES-256 encryption at rest (RDS/KMS)
- Field-level encryption for critical PII (name, email, phone, address)
- Resume files encrypted per-user in S3
- PII stripped before LLM API calls where unnecessary

### Compliance
- GDPR: consent management, data export (Art. 20), right to erasure (Art. 17), DPIA
- PDPA (Singapore): DPO appointment, consent, breach notification within 3 days
- Data retention: active account + 30 days post-deletion; AI logs 90 days; payment records 7 years
- Zero third-party data sharing without consent

### Extension Security
- Minimal permissions (only `*.linkedin.com/*` + API domain)
- Content scripts in isolated world; Shadow DOM for UI overlays
- Tokens never in content scripts; all API calls via service worker
- Server-fetched selectors for LinkedIn DOM (update without extension release)

### AI Security
- Input sanitization (strip hidden text, zero-width chars) before LLM
- System prompt hardening against injection from job descriptions
- Output validation (flag URLs, code, or fabricated credentials)
- Tenant isolation: no shared context between users
- LLM provider DPA requiring zero-retention

## 13. Observability Plan

### Logging
- Structured JSON logs with trace IDs; never log raw PII
- Levels: ERROR (pages on-call), WARN (retry/degradation), INFO (request summaries), DEBUG (feature-flagged)

### Metrics
- **System:** API error rate, latency (p50/p95/p99), DB connection pool, queue depth, cache hit ratio
- **AI:** Scoring latency, token consumption, ghost precision/recall, optimization acceptance rate
- **Business:** DAU/WAU/MAU, jobs saved, scores computed, CVs optimized, applications submitted, funnel conversion

### Alerting
- P1 (page): API 5xx >1%, DB pool >85%, extension crash >5%, LLM error >10%
- P2 (notify): scoring >2s p95, notification >15min, queue >1000
- P3 (ticket): ghost precision <75%, cert expiry <14 days

### Tracing
- OpenTelemetry SDK with W3C Trace Context propagation
- Key spans: HTTP requests, DB queries, ML scoring pipeline, LLM calls, notification dispatch

### Dashboards
1. System Health (on-call default)
2. AI/ML Performance
3. Business KPIs
4. Extension Health

**Stack:** Sentry (errors), Grafana + Prometheus (metrics), Grafana Loki (logs), Grafana Tempo (traces), PostHog (product analytics).

## 14. Testing Strategy

| Layer | Tool | Coverage Target |
|---|---|---|
| Unit (logic) | Vitest | 95% business logic, 85% UI, 90% API |
| Integration (API+DB) | Vitest + Testcontainers | All endpoints against real Postgres |
| E2E (web) | Playwright + axe-core | All critical user flows + accessibility |
| E2E (extension) | Playwright persistent context | Extension on Chrome + Edge |
| Performance | k6 | 100-user baseline, 1000-user peak, 4h soak |
| Security | OWASP ZAP + Snyk + gitleaks | Zero high/critical findings |
| AI/ML | Custom eval harness | MAE <8, ghost precision ≥80%, bias <2pt |
| Accessibility | axe-core + Lighthouse CI | Zero critical/serious violations |

## 15. Deployment Architecture

### Infrastructure (AWS)
- **API:** 2 ECS Fargate tasks behind ALB, auto-scaling on CPU
- **Workers:** 1-2 ECS Fargate tasks, scaling on queue depth
- **Database:** RDS PostgreSQL (db.r6g.large) with pgvector, multi-AZ
- **Cache:** ElastiCache Redis
- **Storage:** S3 + CloudFront (CDN for SPA + presigned URLs for files)
- **DNS:** Route 53

### CI/CD (GitHub Actions)
```
lint → type-check → unit tests → integration tests → build Docker → push ECR
  → deploy staging → smoke tests → manual approval → deploy production
```

Frontend: build → deploy to S3 + CloudFront invalidation
Extension: build → zip → Chrome Web Store CLI upload (manual Google review)

### Environments
- `staging` and `production`
- Feature flags via lightweight DB-backed flag table (no LaunchDarkly needed at v1 scale)

## 16. Rollout Strategy

See [docs/rollout-plan.md](rollout-plan.md) for full details.

**Progressive rollout per feature:** Internal dogfood (3-5 days) → Canary 5% (24h) → Early access 25% (48h) → GA 100%.

**Extension rollout:** Chrome Web Store staged rollout: 5% → 25% → 100% over 1 week.

**AI model rollout:** Shadow mode (1 week) → A/B test 50/50 (1 week) → full rollout.

## 17. Risks and Open Questions

### Top Risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| 1 | LinkedIn blocks/breaks extension | High | Critical | Abstraction layer, server-fetched selectors, fallback to manual URL paste |
| 2 | LinkedIn ToS legal action | Medium | Critical | Legal counsel, client-side-only scraping, user-initiated actions only |
| 3 | Ghost detection accuracy <80% | Medium | High | Launch as "beta" signals, user feedback loop, conservative thresholds |
| 4 | Low user trust in extension | Medium | High | Minimal permissions, open-source content scripts, transparent privacy policy |
| 5 | Chrome Web Store rejection | Medium | High | Early submission, strict MV3 compliance, sideload backup plan |
| 6 | LLM cost overruns at scale | Medium | Medium | Aggressive caching, smaller models for classification, per-user rate limits |
| 7 | GDPR/PDPA compliance gaps | Low | High | Privacy counsel in Phase 0, DPIA, deletion/export from day one |

### Open Questions Requiring Human Input

1. **LinkedIn ToS risk tolerance:** Has legal counsel reviewed the extension-based approach? What is the acceptable risk threshold?
2. **LLM provider selection:** OpenAI vs. Anthropic vs. both? Budget constraints?
3. **Billing model:** What are the subscription tiers, pricing, and feature gates?
4. **Team size and composition:** How many engineers? Frontend/backend/fullstack split?
5. **Data residency:** Must data stay in Singapore, or is any AWS region acceptable?
6. **Light mode support:** The mockup is dark-only. Should the product support light mode?
7. **Mobile priority:** When should responsive/mobile layouts be prioritized?
8. **Extension-only MVP:** Could a Chrome extension with minimal web dashboard ship as a faster v0?
9. **Manual job import:** Should users be able to paste a job URL without the extension installed?
10. **Ghost detection labeling:** Who will label the 500+ job training/validation dataset?
