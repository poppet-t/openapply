# Validation Report

## Slice

`Vercel UI Showcase Release`

## Commands Run

1. `pnpm --filter @openapply/web lint`
2. `pnpm --filter @openapply/web typecheck`
3. `pnpm --filter @openapply/ui typecheck`
4. `pnpm --filter @openapply/web test`
5. `pnpm --filter @openapply/web build`
6. `npx -y serve -s /Users/CJ/Documents/openapply/apps/web/dist -l 4173`
7. `curl -I -s http://127.0.0.1:4173/dashboard`
8. `curl -I -s http://127.0.0.1:4173/onboarding/review`
9. `npx -y playwright screenshot --browser chromium --viewport-size "1440,900" --wait-for-selector "text=Move faster on LinkedIn without applying blindly." --full-page http://127.0.0.1:4173/ /tmp/openapply-landing-desktop-showcase.png`
10. `npx -y playwright screenshot --browser chromium --viewport-size "1440,900" --wait-for-selector "text=Welcome back." --full-page "http://127.0.0.1:4173/login?redirect=%2Fdashboard" /tmp/openapply-login-desktop-showcase.png`
11. `npx -y playwright screenshot --browser chromium --viewport-size "1440,900" --wait-for-selector "text=Welcome back." --full-page http://127.0.0.1:4173/dashboard /tmp/openapply-dashboard-redirect-login.png`
12. `node` temp-storage fixture generation for preview-only, completed-onboarding, and review-step browser states in `/tmp/*.json`
13. `npx -y playwright screenshot --browser chromium --load-storage /tmp/openapply-preview-only-storage.json --viewport-size "390,844" --wait-for-selector "text=Choose how to start your profile foundation." --full-page http://127.0.0.1:4173/onboarding/import /tmp/openapply-onboarding-mobile-showcase.png`
14. `npx -y playwright screenshot --browser chromium --load-storage /tmp/openapply-preview-only-storage.json --viewport-size "390,844" --wait-for-selector "text=Choose how to start your profile foundation." --full-page http://127.0.0.1:4173/dashboard /tmp/openapply-dashboard-redirect-onboarding.png`
15. `npx -y playwright screenshot --browser chromium --load-storage /tmp/openapply-completed-storage.json --viewport-size "1440,900" --wait-for-selector "text=Onboarding complete" --full-page http://127.0.0.1:4173/dashboard /tmp/openapply-dashboard-desktop-showcase.png`
16. `npx -y playwright screenshot --browser chromium --load-storage /tmp/openapply-review-storage.json --viewport-size "1440,900" --wait-for-selector "text=Confirm the profile details OpenApply should use first." --full-page http://127.0.0.1:4173/onboarding/review /tmp/openapply-onboarding-review-desktop.png`
17. `npx -y vercel build`

## Results

1. `@openapply/web` lint passed.
2. `@openapply/web` and `@openapply/ui` typecheck passed.
3. Web tests passed:
   - landing reviewer CTAs
   - preview-session redirect behavior
   - onboarding-completion route guard
   - completed-onboarding dashboard access
   - axe checks for landing, login, onboarding import, and dashboard routes
4. Production Vite build passed for `apps/web`.
5. Static SPA serving validated deep-link HTTP fallback behavior:
   - `HEAD /dashboard` returned `200`
   - `HEAD /onboarding/review` returned `200`
6. Browser-level route entry checks passed under static serving:
   - `/` loads the landing page
   - `/login?redirect=%2Fdashboard` loads the preview login
   - direct `/dashboard` without preview session lands on login
   - direct `/onboarding/import` with preview session loads correctly
   - direct `/dashboard` with incomplete onboarding lands on onboarding import
   - direct `/dashboard` with completed onboarding loads the dashboard
   - direct `/onboarding/review` with review-step state loads correctly
7. Responsive/manual screenshot sanity pass completed:
   - landing desktop: `/tmp/openapply-landing-desktop-showcase.png`
   - login desktop: `/tmp/openapply-login-desktop-showcase.png`
   - onboarding mobile: `/tmp/openapply-onboarding-mobile-showcase.png`
   - dashboard desktop: `/tmp/openapply-dashboard-desktop-showcase.png`
8. `npx -y vercel build` did not complete because `apps/web` is not linked to a Vercel project yet; the CLI returned `project_settings_required`.

## Deployment Readiness Notes

1. The validated frontend deployment target is `apps/web` on Vercel.
2. Root directory assumption: `apps/web`
3. Install command: `pnpm install`
4. Build command: `pnpm --filter @openapply/web build`
5. Output directory: `dist`
6. `apps/web/vercel.json` now provides SPA rewrite handling for deep links and refreshes.
7. No environment variables, Vercel Functions, cron routes, or server entry points are required for this release.
8. Protected product routes still depend on a temporary local preview session plus local onboarding state in `localStorage`; real auth/session handling remains a later slice.
9. A real Vercel preview deployment still requires project linkage:
   - `vercel pull --yes --environment preview`
   - then `vercel build --yes` or a standard project deployment flow

## Outstanding Risks

1. `docs/architecture.md` and `docs/decisions/ADR-0001-initial-architecture.md` still describe AWS/ECS, Redis, and BullMQ assumptions that conflict with the repo-level Vercel-first stance.
2. The current reviewer flow uses a temporary local preview session and local onboarding draft storage; it is suitable for a UI showcase but not for real user access.
3. The repository is not currently linked to a Vercel project, so an actual preview deployment could not be executed from this environment.
