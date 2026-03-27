import { Navigate, Outlet, useLocation } from "react-router-dom";

import { getSafeRedirectPath } from "@/features/auth/lib/preview-session";
import {
  buildOnboardingPath,
  getNextOnboardingStep,
  readOnboardingDraft,
} from "@/features/onboarding/lib/onboarding-draft";

function OnboardingCompletionGuard() {
  const location = useLocation();
  const draft = readOnboardingDraft();
  const nextStep = getNextOnboardingStep(draft);

  if (nextStep) {
    const redirect = getSafeRedirectPath(
      `${location.pathname}${location.search}${location.hash}`,
    );

    return <Navigate replace to={buildOnboardingPath(nextStep, redirect)} />;
  }

  return <Outlet />;
}

export { OnboardingCompletionGuard };
