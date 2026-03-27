# ADR-0001: Initial Architecture — Modular Monolith with Extension-Driven LinkedIn Integration

**Status:** Proposed
**Date:** 2026-03-27
**Deciders:** Engineering team

## Decision

Build OpenApply v1 as a **modular monolith** (Node.js/TypeScript backend + React SPA frontend + Chrome/Edge browser extension), with LinkedIn data acquired exclusively through **client-side extension DOM reading** (user-initiated, not server-side scraping), and AI features powered by **LLM API calls** (not custom-trained models).

## Context

OpenApply is a LinkedIn-first AI job search assistant. The architecture must support:

- **6 core features:** match scoring, ghost detection, CV optimization, autofill, tracking, alerts
- **Browser extension** that interacts with LinkedIn pages
- **AI/ML pipeline** for scoring, detection, and content generation
- **Compliance** with GDPR, PDPA, and LinkedIn ToS
- **NFRs:** tens of thousands concurrent users, 2s scoring, 5s CV optimization, 15min alert delivery, 99.9% uptime
- **Team reality:** early-stage, pre-revenue, small team, need to iterate fast

## Options Considered

### Option A: Microservices

Separate services for auth, jobs, scoring, ghost detection, optimization, tracking, notifications.

- **Pros:** Independent scaling, technology diversity, fault isolation
- **Cons:** High operational overhead (service mesh, distributed tracing, inter-service auth), coordination cost dominates at small team size, premature optimization for pre-PMF product
- **Verdict:** Rejected. The load does not justify the complexity. A single well-structured backend handles tens of thousands of users.

### Option B: Serverless (Lambda/Cloud Functions)

Each API endpoint and worker as a serverless function.

- **Pros:** Zero infrastructure management, pay-per-use, auto-scaling
- **Cons:** Cold starts conflict with 2s scoring target, complex local development, vendor lock-in, hard to maintain module boundaries
- **Verdict:** Rejected for core app. Acceptable for edges (webhook receivers, scheduled scans) but not the primary architecture.

### Option C: Modular Monolith (Chosen)

Single deployable backend with domain modules enforced at the code level, separate worker processes from the same codebase, SPA frontend, browser extension.

- **Pros:** Simple deployment, shared types, fast iteration, easy debugging, module boundaries can become service boundaries later
- **Cons:** Single deployment unit (risk of coupling if discipline lapses), vertical scaling limit (acceptable at this scale)
- **Verdict:** Chosen. Best fit for team size, iteration speed, and current scale requirements.

### LinkedIn Data Acquisition

| Option | Approach | Legal Risk | Reliability |
|---|---|---|---|
| Server-side scraping | Backend scrapes LinkedIn pages via proxies | **High** — clear ToS violation, detectable | Low — proxy arms race |
| Official LinkedIn API | Use LinkedIn Marketing/Jobs API | Low | High — but no public job search API exists |
| Extension DOM reading (Chosen) | Extension reads pages the user visits | **Medium** — user's own session, user-initiated | Medium — DOM changes break selectors |
| Manual URL paste | User pastes job URL, server fetches | Low | Low — high friction |

**Decision:** Extension DOM reading as primary, manual URL paste as fallback. This positions the tool as assistive technology operating within the user's session, not an autonomous scraper.

### AI/ML Approach

| Option | Approach | Quality | Cost | Complexity |
|---|---|---|---|---|
| Custom-trained models | Fine-tune on labeled data | High (with enough data) | High (training infra) | High |
| LLM APIs (Chosen) | Use OpenAI/Anthropic for scoring, optimization, generation | Good | Medium (per-call) | Low |
| Rules-only | Keyword matching, heuristics | Low | Minimal | Low |

**Decision:** LLM APIs for v1. Rules-based as fallback. Custom models deferred to v2+ when user feedback data is available for training.

### API Style

| Option | Pros | Cons |
|---|---|---|
| REST + OpenAPI (Chosen) | Simple, well-understood, auto-generates client types | No nested queries |
| GraphQL | Flexible queries, reduces over-fetching | Complex server implementation, caching harder |
| tRPC | End-to-end type safety, no code generation | Locks to TypeScript clients, harder for extension |

**Decision:** REST with OpenAPI 3.1. Data access patterns are straightforward; GraphQL's flexibility is not needed. OpenAPI generates TypeScript clients for frontend and extension.

### Database

| Option | Pros | Cons |
|---|---|---|
| PostgreSQL + pgvector (Chosen) | ACID, JSONB, vector similarity, mature | Single technology to manage |
| PostgreSQL + Pinecone/Weaviate | Dedicated vector DB, better vector perf | Extra infra, data sync complexity |
| MongoDB | Flexible schema | Weak referential integrity, poor for tracker/application state machine |

**Decision:** PostgreSQL 16 with pgvector. Keeps operational surface minimal. Vector search performance is sufficient at expected scale (<5M embeddings).

## Chosen Approach — Summary

```
Monorepo (pnpm + Turborepo)
├── apps/web          — React 18 SPA (Vite, Tailwind v4, shadcn/ui)
├── apps/extension    — Chrome MV3 extension (Vite + CRXJS)
├── server            — Fastify + TypeScript modular monolith
├── packages/shared   — Zod schemas, types, constants
└── infra             — Terraform, Docker, GitHub Actions
```

- **Backend:** Fastify + TypeScript, domain modules, BullMQ workers, Drizzle ORM
- **Frontend:** React SPA, TanStack Query, Zustand, shadcn/ui, react-dnd
- **Extension:** Manifest V3, content scripts for LinkedIn, service worker for API comms
- **Database:** PostgreSQL 16 + pgvector + Redis 7
- **AI:** OpenAI API (embeddings + GPT-4o-mini for classification, GPT-4o for generation)
- **Deployment:** AWS ECS Fargate, RDS, ElastiCache, S3, CloudFront

## Consequences

### Positive
- Single language (TypeScript) across all three surfaces reduces context switching and enables shared types
- Simple deployment and debugging; one process to profile, one log stream to search
- Module boundaries are enforced by code conventions; any module can be extracted to a service later with a well-defined interface
- Extension-driven data acquisition is legally defensible (user-initiated, client-side)
- LLM APIs allow fast feature iteration without ML infrastructure

### Negative
- **Monolith coupling risk:** Requires discipline to maintain module boundaries; without enforcement, cross-module imports can create implicit coupling
- **Extension fragility:** LinkedIn DOM changes will break selectors; requires ongoing maintenance and server-fetched selector configuration
- **LLM cost at scale:** Per-call pricing grows linearly with users; must implement aggressive caching and tiered rate limits
- **Single point of failure:** Backend outage = total outage (mitigated by multi-instance deployment + health checks)
- **LinkedIn ToS risk remains:** Even with client-side approach, LinkedIn could change their stance. Must have a contingency plan (manual import, official API partnership)

### Risks Accepted
- LinkedIn may break extension functionality at any time; we accept a maintenance burden of updating selectors within 24 hours
- LLM providers may deprecate models or change pricing; we accept this by abstracting the AI client layer
- Chrome Web Store review may delay extension releases; we accept this by implementing server-side feature flags and kill switches

### Future Migration Path
If any module becomes a bottleneck:
1. Extract its interface into the `packages/shared` layer
2. Deploy it as a separate service behind the same API gateway
3. Replace direct function calls with HTTP/gRPC calls
4. The frontend and extension don't change — they talk to the same API surface
