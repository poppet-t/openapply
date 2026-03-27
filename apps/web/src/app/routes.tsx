import { lazy, Suspense, type ReactNode } from "react";
import { Navigate, type RouteObject } from "react-router-dom";

import { AuthenticatedLayout } from "./layouts/authenticated-layout";
import { OnboardingCompletionGuard } from "./guards/onboarding-completion-guard";
import { PreviewSessionGuard } from "./guards/preview-session-guard";
import { OnboardingStepGuard } from "./guards/onboarding-step-guard";
import { OnboardingLayout } from "./layouts/onboarding-layout";
import { PublicLayout } from "./layouts/public-layout";
import { RouteErrorBoundary } from "@/components/shared/route-error-boundary";
import { RouteLoadingState } from "@/components/shared/route-loading-state";

const LandingPage = lazy(() => import("@/features/landing/pages/landing-page"));
const LoginPage = lazy(() => import("@/features/auth/pages/login-page"));
const SignupPage = lazy(() => import("@/features/auth/pages/signup-page"));
const PricingPage = lazy(() => import("@/features/pricing/pages/pricing-page"));
const OnboardingIndexPage = lazy(
  () => import("@/features/onboarding/pages/onboarding-page"),
);
const OnboardingImportPage = lazy(
  () => import("@/features/onboarding/pages/import-step-page"),
);
const OnboardingReviewPage = lazy(
  () => import("@/features/onboarding/pages/review-step-page"),
);
const OnboardingPreferencesPage = lazy(
  () => import("@/features/onboarding/pages/preferences-step-page"),
);
const DashboardPage = lazy(
  () => import("@/features/dashboard/pages/dashboard-page"),
);
const JobsPage = lazy(() => import("@/features/jobs/pages/jobs-page"));
const OptimizePage = lazy(
  () => import("@/features/optimize/pages/optimize-page"),
);
const TrackerPage = lazy(() => import("@/features/tracker/pages/tracker-page"));
const AlertsPage = lazy(() => import("@/features/alerts/pages/alerts-page"));
const SettingsPage = lazy(
  () => import("@/features/settings/pages/settings-page"),
);

function withRouteFallback(node: ReactNode) {
  return <Suspense fallback={<RouteLoadingState />}>{node}</Suspense>;
}

const appRoutes: RouteObject[] = [
  {
    path: "/",
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { index: true, element: withRouteFallback(<LandingPage />) },
          { path: "login", element: withRouteFallback(<LoginPage />) },
          { path: "signup", element: withRouteFallback(<SignupPage />) },
          { path: "pricing", element: withRouteFallback(<PricingPage />) },
        ],
      },
      {
        element: <PreviewSessionGuard />,
        children: [
          {
            path: "onboarding",
            element: <OnboardingLayout />,
            children: [
              {
                index: true,
                element: withRouteFallback(<OnboardingIndexPage />),
              },
              {
                path: "import",
                element: withRouteFallback(<OnboardingImportPage />),
              },
              {
                element: <OnboardingStepGuard step="review" />,
                children: [
                  {
                    path: "review",
                    element: withRouteFallback(<OnboardingReviewPage />),
                  },
                ],
              },
              {
                element: <OnboardingStepGuard step="preferences" />,
                children: [
                  {
                    path: "preferences",
                    element: withRouteFallback(<OnboardingPreferencesPage />),
                  },
                ],
              },
            ],
          },
          {
            element: <OnboardingCompletionGuard />,
            children: [
              {
                element: <AuthenticatedLayout />,
                children: [
                  {
                    path: "dashboard",
                    element: withRouteFallback(<DashboardPage />),
                  },
                  {
                    path: "jobs",
                    element: withRouteFallback(<JobsPage />),
                  },
                  {
                    path: "optimize",
                    element: withRouteFallback(<OptimizePage />),
                  },
                  {
                    path: "tracker",
                    element: withRouteFallback(<TrackerPage />),
                  },
                  {
                    path: "alerts",
                    element: withRouteFallback(<AlertsPage />),
                  },
                  {
                    path: "settings",
                    element: withRouteFallback(<SettingsPage />),
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        path: "*",
        element: <Navigate replace to="/" />,
      },
    ],
  },
];

export { appRoutes };
