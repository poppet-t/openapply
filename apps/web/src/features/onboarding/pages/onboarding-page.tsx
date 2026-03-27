import { Navigate, useLocation } from "react-router-dom";

import { getSafeRedirectPath } from "@/features/auth/lib/preview-session";
import {
  buildOnboardingPath,
  getNextOnboardingStep,
  readOnboardingDraft,
} from "@/features/onboarding/lib/onboarding-draft";

function OnboardingPage() {
  const location = useLocation();
  const redirect = getSafeRedirectPath(
    new URLSearchParams(location.search).get("redirect"),
  );
  const nextStep = getNextOnboardingStep(readOnboardingDraft()) ?? "review";

  return <Navigate replace to={buildOnboardingPath(nextStep, redirect)} />;
}

export default OnboardingPage;
