import { Navigate, Outlet, useLocation } from "react-router-dom";

import { getSafeRedirectPath } from "@/features/auth/lib/preview-session";
import {
  buildOnboardingPath,
  canAccessOnboardingStep,
  getNextOnboardingStep,
  readOnboardingDraft,
  type OnboardingStep,
} from "@/features/onboarding/lib/onboarding-draft";

type OnboardingStepGuardProps = {
  step: OnboardingStep;
};

function OnboardingStepGuard({ step }: OnboardingStepGuardProps) {
  const location = useLocation();
  const draft = readOnboardingDraft();

  if (canAccessOnboardingStep(step, draft)) {
    return <Outlet />;
  }

  const redirect = getSafeRedirectPath(
    new URLSearchParams(location.search).get("redirect"),
  );
  const nextStep = getNextOnboardingStep(draft) ?? "review";

  return <Navigate replace to={buildOnboardingPath(nextStep, redirect)} />;
}

export { OnboardingStepGuard };
