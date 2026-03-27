import { useEffect, useState } from "react";

import {
  createEmptyOnboardingDraft,
  readOnboardingDraft,
  writeOnboardingDraft,
  type OnboardingDraft,
} from "./onboarding-draft";

function useOnboardingDraft() {
  const [draft, setDraft] = useState(readOnboardingDraft);

  useEffect(() => {
    function syncDraft() {
      setDraft(readOnboardingDraft());
    }

    window.addEventListener("storage", syncDraft);
    window.addEventListener("openapply:onboarding-draft-updated", syncDraft);

    return () => {
      window.removeEventListener("storage", syncDraft);
      window.removeEventListener(
        "openapply:onboarding-draft-updated",
        syncDraft,
      );
    };
  }, []);

  function commitDraft(
    nextDraft:
      | OnboardingDraft
      | ((currentDraft: OnboardingDraft) => OnboardingDraft),
  ) {
    setDraft((currentDraft) => {
      const resolvedDraft =
        typeof nextDraft === "function" ? nextDraft(currentDraft) : nextDraft;

      writeOnboardingDraft(resolvedDraft);

      return resolvedDraft;
    });
  }

  function resetDraft() {
    const emptyDraft = createEmptyOnboardingDraft();
    writeOnboardingDraft(emptyDraft);
    setDraft(emptyDraft);
  }

  return {
    draft,
    commitDraft,
    resetDraft,
  };
}

export { useOnboardingDraft };
