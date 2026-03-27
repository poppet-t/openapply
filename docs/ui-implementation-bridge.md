# OpenApply — UI Implementation Bridge

This document bridges the APP_mockup (design reference) and the PRD (product requirements) into actionable frontend implementation guidance.

## 1. APP_mockup Structure Summary

The mockup is a **single-page marketing/landing site** built with React 18, Vite, Tailwind CSS v4, and shadcn/ui primitives. It is NOT an application dashboard.

### Page Composition
```
App.tsx (single vertical scroll page)
├── Fixed background (purple gradient blur circles)
├── HeroSection      — Brand name, tagline, CTA buttons
├── DiscoverSection  — 3 job cards with "AI Match" badges
├── VerifySection    — Filter panel + job list with status chips
├── OptimizeSection  — CV score card + AI suggestions list
├── ApplySection     — Auto-fill form demo
├── TrackSection     — Stat cards + bar chart + application table
└── NotificationPopup — Fixed toast with match notification
```

### Tech Stack
- React 18 (peer dep), Vite build, Tailwind CSS v4 (`@tailwindcss/vite`)
- Radix UI primitives + shadcn/ui components in `src/app/components/ui/` (~50 components)
- Additional deps in `package.json` but **unused in mockup code**: MUI, Emotion, react-dnd, react-hook-form, react-router, recharts, sonner, react-responsive-masonry, canvas-confetti, next-themes, vaul

### Critical Observation
The 6 section components use **raw HTML with inline styles** (`style={{}}`) and direct Tailwind classes. They do **not** import or use the shadcn/ui components that exist in the `ui/` directory. The shadcn library is scaffolded but idle.

## 2. Reusable Components and Patterns

### Directly Reusable (Lift Into Production)

| Asset | Location | Action |
|---|---|---|
| shadcn/ui component library | `src/app/components/ui/*` (~50 components) | Copy entire directory. These are standard, well-structured Radix/shadcn primitives (Button, Badge, Card, Dialog, Sheet, Tabs, Select, Checkbox, Progress, Table, Form, Tooltip, Dropdown, Sidebar, etc.) |
| `cn()` utility | `src/app/components/ui/utils.ts` | Copy. Standard clsx + tailwind-merge setup. |
| `useIsMobile` hook | `src/app/components/ui/use-mobile.ts` | Copy. Useful for responsive behavior. |
| CSS variable architecture | `src/styles/theme.css` | Copy the `@theme inline` mapping and `@layer base` typography. Customize `:root` values. |
| Tailwind v4 config | `src/styles/tailwind.css`, `postcss.config.mjs` | Copy build configuration. |
| Vite config | `vite.config.ts` | Adapt for production (add path aliases, env handling). |

### Reusable as Design Patterns (Extract, Don't Copy Code)

| Pattern | Source | Production Implementation |
|---|---|---|
| Glassmorphism card | All sections: `backdrop-blur-md` + `rgba(15,23,42,0.5)` + `border-white/10` | Create a `Card` variant: `glass` in shadcn |
| Status chip/badge | VerifySection, TrackSection: colored pills (Active/Expiring/Removed/Applied/Interview) | Create `Badge` variants: `status-active`, `status-warning`, `status-danger`, `status-neutral` |
| Priority badge | OptimizeSection: High/Medium/Low colored badges | Create `Badge` variants: `priority-high`, `priority-medium`, `priority-low` |
| AI Match badge | DiscoverSection, NotificationPopup: purple-tinted pill with score | Create `Badge` variant: `ai-match` |
| Glow button | HeroSection: purple fill + box-shadow glow | Create `Button` variant: `glow` |
| Ghost outline button | HeroSection: `border-white/10` + transparent | Create `Button` variant: `ghost-outline` |
| Stat card | TrackSection: value + label + change % | Create `StatCard` component |
| Job list row | VerifySection: title + company + status chip | Create `JobListRow` component |
| AI suggestion item | OptimizeSection: dot icon + text + priority badge | Create `SuggestionItem` component |
| Filter panel sidebar | VerifySection: checkboxes + range slider | Create `FilterPanel` component |
| Score display | OptimizeSection: number/100 + progress bar | Create `ScoreDisplay` component |
| Notification toast | NotificationPopup: icon + badge + body + CTA pair | Build on `sonner` (already in deps) with custom styling |
| Application table row | TrackSection: 4-column grid row | Build with shadcn `Table` component |

## 3. Styling and Theme Rules to Preserve

### Color Palette (Extract as Design Tokens)

| Token | Value | Usage |
|---|---|---|
| `--background` | `#0B0F1A` | Page background |
| `--foreground` | `#E8EAF0` | Primary text |
| `--primary` | `#b26eff` | CTAs, accents, progress bars, glow effects |
| `--primary-light` | `#c78fff` | Badge text, secondary accent, gradient endpoints |
| `--card` | `rgba(15, 23, 42, 0.5)` | Glass card surfaces |
| `--card-inner` | `rgba(30, 41, 59, 0.3)` | Nested card/row surfaces |
| `--muted` | `#1E293B` | Muted backgrounds |
| `--muted-foreground` | `#94A3B8` | Secondary text, inactive status |
| `--border` | `rgba(148, 163, 184, 0.1)` | Default borders |
| `--destructive` | `#EF4444` / `#F87171` | Error, high priority |
| `--success` | `#4ADE80` | Active status, positive change |
| `--warning` | `#FACC15` | Expiring status, medium priority |

### Typography
- Base font size: 16px (`--font-size`)
- No custom font loaded (fonts.css is empty) — **must choose a font** (recommendation: Inter or Geist)
- Heading scale: h1 = 2xl/medium, h2 = xl/medium, h3 = lg/medium, h4 = base/medium
- Hero exceptions (landing page only): 72px/700, 48px/700 — do not use in dashboard

### Spacing Rules
- Section padding: `px-16 py-24` (landing page) → dashboard should use `px-6 py-6` or `px-8 py-8`
- Card padding: `p-6` to `p-8`
- Grid gaps: `gap-4` to `gap-8`
- Border radius: `rounded-2xl` (16px) on cards, `rounded-xl` (12px) on inner elements, `rounded-full` on badges

### Visual Motifs
- **Glassmorphism:** `backdrop-blur-md` + translucent bg + `border border-white/10` + subtle box-shadow
- **Purple glow:** `box-shadow: 0 0 40-80px rgba(178,110,255,0.3-0.5)` on primary CTAs
- **Gradient accents:** `linear-gradient(to top/135deg, #b26eff, #c78fff)` on progress bars, chart bars, hover states
- **Hover transitions:** `hover:border-white/20 transition-all` on interactive cards

### Theme Reconciliation Required

The mockup's `theme.css` has a problem: the `:root` block contains the actual branded dark theme, but the `.dark` block contains generic shadcn defaults (oklch grays) that would produce a completely different look if activated.

**Action:** Decide dark-only vs. dual-mode:
- **Dark-only (recommended for v1):** Keep the branded `:root` values. Remove or ignore the `.dark` block.
- **Dual-mode (future):** Create a proper branded light theme in `:root` and move the purple dark theme into `.dark`.

## 4. App Shell Recommendations

The mockup has NO app shell — it's a flat marketing page. The production app needs:

### Authenticated Layout
```
┌──────────────────────────────────────────────┐
│  Navbar (logo, search, notifications, avatar) │
├────────┬─────────────────────────────────────┤
│        │                                     │
│ Side-  │        Main Content Area            │
│ bar    │                                     │
│        │                                     │
│ - Dashboard                                  │
│ - Jobs                                       │
│ - Tracker                                    │
│ - Optimize                                   │
│ - Alerts                                     │
│ - Settings                                   │
│        │                                     │
└────────┴─────────────────────────────────────┘
```

- Use shadcn `Sidebar` component (already in ui library)
- Collapsible on mobile (use `useIsMobile` hook)
- Persistent navigation state
- Notification bell with unread count in navbar

### Public Layout
```
┌──────────────────────────────────────────────┐
│  Navbar (logo, Login, Get Started)           │
├──────────────────────────────────────────────┤
│                                              │
│           Landing Page Content               │
│           (adapted from mockup sections)     │
│                                              │
├──────────────────────────────────────────────┤
│  Footer                                      │
└──────────────────────────────────────────────┘
```

### Onboarding Layout
```
┌──────────────────────────────────────────────┐
│  Logo          Step indicator      Skip      │
├──────────────────────────────────────────────┤
│                                              │
│     Step content (centered, max-w-2xl)       │
│     1. Import LinkedIn or upload resume      │
│     2. Review parsed profile                 │
│     3. Set job preferences                   │
│     4. Dashboard                             │
│                                              │
└──────────────────────────────────────────────┘
```

## 5. Screens/Views Required by the PRD

| Screen | PRD Feature | Mockup Coverage | Priority |
|---|---|---|---|
| **Landing page** | Marketing/conversion | Full coverage (Hero → Track) | P0 |
| **Login / Signup** | Auth | Only a "Login" button exists | P0 |
| **Onboarding flow** | Profile import | None | P0 |
| **Dashboard** | Overview stats | 3 stat cards + bar chart (demo) | P0 |
| **Job feed** | Job discovery, matching | 3 static cards (demo) | P0 |
| **Job detail** | Scoring, ghost detection | None | P0 |
| **CV optimization workspace** | CV optimization | 4 static suggestion items (demo) | P1 |
| **Application tracker (Kanban)** | Tracking | Flat table (demo, no Kanban) | P0 |
| **Alert settings** | Alerts configuration | None | P1 |
| **Notification center** | Alerts delivery | Toast popup only (demo) | P1 |
| **Profile / settings** | User profile, preferences | None | P1 |
| **Resume management** | Version control, export | None | P1 |
| **Extension popup** | Extension UI | None | P2 |
| **Extension sidebar** | Extension UI (v1.1) | None | P3 |

## 6. PRD Features → UI Surfaces Mapping

| PRD Feature | Primary UI Surface | Secondary Surface |
|---|---|---|
| LinkedIn job import | Extension overlay on LinkedIn | Job feed (imported jobs appear) |
| LinkedIn profile import | Onboarding step 1 | Profile/settings (re-import) |
| Resume upload | Onboarding step 1 | Resume management page |
| Match scoring | Job feed (score column), Job detail (breakdown) | Dashboard (avg score stat) |
| Ghost detection | Job feed (risk badge), Job detail (signal breakdown) | Alert settings (exclude ghost filter) |
| CV optimization | Optimization workspace (suggestions, accept/reject, export) | Job detail ("Optimize CV" CTA) |
| Autofill | Extension overlay on LinkedIn Easy Apply forms | — |
| Application tracking | Kanban board, Application detail drawer | Dashboard (pipeline stats) |
| Alerts | Alert settings page, Notification center | Extension notifications |
| Reminders | Application detail (next action/date) | Notification center |
| Contact management | Application detail drawer (contacts tab) | — |
| Insights | Dashboard (charts, stats) | — |

## 7. Where Mockup Code Can Be Reused Directly

**Almost none of the section component code should be reused.** Here's why and what to do instead:

| Mockup Code | Reuse? | Reason |
|---|---|---|
| `src/app/components/ui/*` | **YES — copy directly** | Standard shadcn primitives, well-structured, production-ready |
| `src/styles/theme.css` | **YES — adapt tokens** | Good CSS var architecture; customize `:root` values |
| `src/styles/tailwind.css` + `index.css` | **YES — copy** | Standard Tailwind v4 config |
| `vite.config.ts`, `postcss.config.mjs` | **YES — adapt** | Standard Vite + Tailwind setup |
| `cn()` utility + `useIsMobile` hook | **YES — copy** | Standard utilities |
| `HeroSection.tsx` | **Adapt for landing page** | Marketing content; refactor to use shadcn components instead of inline styles |
| `DiscoverSection.tsx` | **Reference only** | Static demo data; real job feed needs API integration, pagination, search |
| `VerifySection.tsx` | **Reference only** | Filter panel layout and status chips are useful patterns; code is static demo |
| `OptimizeSection.tsx` | **Reference only** | Score display and suggestion patterns useful; code is static demo |
| `ApplySection.tsx` | **Reference only** | Form styling useful; code is a non-functional demo |
| `TrackSection.tsx` | **Reference only** | Stat card and table row patterns useful; code is static demo |
| `NotificationPopup.tsx` | **Reference only** | Notification pattern useful; should use sonner for production |

## 8. Where Mockup Code Should Only Inspire

- **Glassmorphism recipe:** Extract `backdrop-blur-md + rgba bg + subtle border` into a reusable Card variant
- **Status color system:** Extract the green/yellow/red/slate semantic mapping into Badge variants
- **Purple glow effect:** Extract into a Button variant; don't copy inline `boxShadow` style props
- **Score display pattern:** Build as a component; don't copy the hardcoded "82/100"
- **Decreasing section max-widths** (1440→1240px): This is a marketing layout trick; use a consistent max-width in the dashboard
- **Background gradient blobs:** Decorative; simplify or remove for dashboard (performance concern)

## 9. Missing States, Edge Cases, and Gaps

The mockup has **zero** representation of any of these. All must be designed and built:

### Empty States
- No jobs saved yet ("Save your first job from LinkedIn to get started")
- No match scores yet ("Import your profile to see match scores")
- No applications in tracker ("Start tracking your applications")
- No alerts configured ("Set up alerts to get notified about new jobs")
- No resume uploaded ("Upload your resume or import from LinkedIn")
- No notifications ("You're all caught up")

### Loading States
- Skeleton screens for job feed, tracker, dashboard
- Progress indicator for resume parsing (can take 3-5s)
- Spinner/progress for CV optimization (up to 5s)
- Score loading state (up to 2s)
- Extension overlay loading state while API responds

### Error States
- API failure ("Something went wrong. Try again.")
- Resume parse failure ("We couldn't read this file. Try a different format.")
- LinkedIn import failure ("Couldn't connect to LinkedIn. Check your extension.")
- LLM provider failure ("AI suggestions are temporarily unavailable.")
- Network offline state
- Extension disconnected from web app
- Rate limit hit ("You've reached the limit for CV optimizations today.")

### Authenticated vs. Unauthenticated
- Landing page: unauthenticated (public marketing)
- Dashboard and all product screens: authenticated (redirect to login if not)
- Extension: shows login prompt if no auth token; limited functionality without auth

### Form Validation
- Resume upload: file type (PDF/DOCX only), size limit (10MB)
- Profile edit: required fields, email format, URL format
- Alert preferences: at least one filter required, at least one channel selected
- Application notes: character limit

## 10. Accessibility and Responsiveness

### Accessibility (WCAG 2.1 AA)

The mockup has **no accessibility implementation** in its section components. The shadcn/ui primitives have basic ARIA built in (from Radix). Production must add:

- **Color contrast:** The dark theme (`#0B0F1A` bg with light text) needs verification. Muted text (`#94A3B8` on dark bg) may fail contrast ratios. Test every text/background combination.
- **Focus management:** Trap focus in modals/dialogs (Radix handles this). Ensure focus returns to trigger on close. Visible focus indicators on all interactive elements.
- **Keyboard navigation:** Tab through all interactive elements. Arrow keys for Kanban column navigation. Enter/Space to activate buttons. Escape to close modals.
- **Screen readers:** ARIA labels on all icons, badges, and score indicators. Announce status changes in tracker. Announce notification arrivals.
- **Motion:** Respect `prefers-reduced-motion` media query. Disable glassmorphism blur and glow animations for users who prefer reduced motion.

### Responsiveness

The mockup has **zero responsive breakpoints**. All grids are desktop-only (1240-1440px widths). Production must implement:

| Breakpoint | Layout Changes |
|---|---|
| Desktop (≥1024px) | Sidebar + main content, multi-column grids |
| Tablet (768-1023px) | Collapsible sidebar (overlay), 2-column grids become single column, Kanban scrolls horizontally |
| Mobile (<768px) | Bottom nav or hamburger menu, single column, cards stack vertically, job detail as full-screen sheet |

**Priority:** Desktop-first (matching mockup), but add tablet/mobile breakpoints from Phase 1 to avoid costly retrofitting.

## 11. Recommendations

### How to Treat APP_mockup

**Classification: Partial Starting Point (Foundation Kit + Design Reference)**

The mockup is two separable assets:

**Asset A — Foundation Kit (REUSE):** The `components/ui/` shadcn library, theme.css architecture, Vite/Tailwind config, and utility hooks. Copy these into the production project.

**Asset B — Section Components (REFERENCE ONLY):** The 6 landing page sections and notification popup. Use them to extract design decisions (colors, spacing, patterns) into formal tokens and component variants. Then discard the section code.

### Target Frontend Directory Structure

```
apps/web/src/
  app/
    routes/                    — Route definitions
    layouts/
      AuthenticatedLayout.tsx  — Sidebar + navbar + main content
      PublicLayout.tsx         — Navbar + footer
      OnboardingLayout.tsx     — Step indicator + content
  features/
    auth/                      — Login, register, OAuth components
    profile/                   — Profile editor, resume uploader
    jobs/
      JobFeed.tsx             — List + search + filter
      JobDetail.tsx           — Detail drawer with score + ghost
      JobCard.tsx             — Card for feed
    matching/
      ScoreDisplay.tsx        — Score number + breakdown
      SkillGapList.tsx        — Matched/missing skills
    ghost/
      GhostBadge.tsx          — Risk indicator badge
      GhostDetail.tsx         — Signal breakdown panel
    optimizer/
      OptimizationWorkspace.tsx — Full workspace view
      SuggestionList.tsx       — Accept/reject suggestions
      ResumePreview.tsx        — Before/after comparison
    tracker/
      KanbanBoard.tsx         — Drag-and-drop pipeline
      ApplicationCard.tsx     — Card in Kanban column
      ApplicationDetail.tsx   — Detail drawer
    alerts/
      AlertSettings.tsx       — Filter + channel config
      NotificationCenter.tsx  — Notification list + read state
    dashboard/
      DashboardStats.tsx      — Stat cards + charts
    onboarding/
      ImportStep.tsx          — LinkedIn or resume import
      ReviewStep.tsx          — Profile review
      PreferencesStep.tsx     — Job preferences
  components/
    ui/                        — shadcn primitives (from mockup)
    shared/
      Navbar.tsx
      AppSidebar.tsx
      EmptyState.tsx
      LoadingSkeleton.tsx
      ErrorBoundary.tsx
  lib/
    api-client.ts
    query-keys.ts
    constants.ts
  hooks/
    useAuth.ts
    useNotifications.ts
  styles/
    theme.css                  — Customized from mockup
    tailwind.css
    index.css
    fonts.css                  — Add chosen font (Inter/Geist)
```

### Immediate Next Steps for Frontend

1. **Choose a font:** Inter or Geist Sans. The mockup has no font defined.
2. **Reconcile theme.css:** Remove `.dark` block; consolidate branded dark tokens in `:root`.
3. **Remove unused deps:** Strip MUI, Emotion, canvas-confetti, next-themes, react-slick, react-responsive-masonry, react-popper from production `package.json`. Keep: Radix, shadcn, Tailwind, Motion, recharts, react-dnd, react-hook-form, react-router, sonner, vaul.
4. **Create missing component variants:** Glass Card, status Badge variants, glow Button, StatCard, ScoreDisplay, JobListRow, FilterPanel, EmptyState, LoadingSkeleton.
5. **Build app shell:** Authenticated layout with sidebar, navbar, routing.
6. **Build onboarding flow:** Import + review + preferences.
7. **Replace inline styles:** All `style={{}}` in any adapted code should become Tailwind classes or component variants.

### Landing Page Adaptation

The mockup section components can be adapted (not copied) for the public landing page:
- Refactor each section to use shadcn components instead of raw HTML + inline styles
- Replace hardcoded demo data with representative content
- Add responsive breakpoints
- Add a proper footer
- Add pricing section (if tiers are defined)
- Connect "Get Started Free" and "Login" buttons to auth flow
