import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

import { Badge, Button, GlassCard, Progress } from "@openapply/ui";

import { clearPreviewSession } from "@/features/auth/lib/preview-session";
import {
  clearOnboardingDraft,
  isOnboardingComplete,
  readOnboardingDraft,
} from "@/features/onboarding/lib/onboarding-draft";
import { Logo } from "@/components/shared/logo";

const steps = [
  { key: "import", label: "Import" },
  { key: "review", label: "Review" },
  { key: "preferences", label: "Preferences" },
  { key: "dashboard", label: "Dashboard" },
] as const;

function getCurrentStepIndex(pathname: string) {
  if (pathname.includes("/preferences")) {
    return 2;
  }

  if (pathname.includes("/review")) {
    return 1;
  }

  return 0;
}

function OnboardingLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentStepIndex = getCurrentStepIndex(location.pathname);
  const onboardingComplete = isOnboardingComplete(readOnboardingDraft());

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-6 sm:px-8">
      <header className="mb-10 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-4">
            <Link aria-label="OpenApply home" to="/">
              <Logo />
            </Link>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="aiMatch">
                  Step {currentStepIndex + 1} of 3
                </Badge>
                <Badge variant="statusNeutral">Onboarding</Badge>
              </div>
              <Progress
                aria-label="Onboarding progress"
                className="w-full max-w-xs"
                value={((currentStepIndex + 1) / 3) * 100}
              />
            </div>
          </div>

          {onboardingComplete ? (
            <Button asChild variant="ghostOutline">
              <Link to="/dashboard">Back to dashboard</Link>
            </Button>
          ) : (
            <Button
              onClick={() => {
                clearPreviewSession();
                clearOnboardingDraft();
                navigate("/login");
              }}
              variant="ghostOutline"
            >
              Leave preview
            </Button>
          )}
        </div>

        <nav aria-label="Onboarding steps">
          <ol className="grid gap-2 sm:grid-cols-4">
            {steps.map((step, index) => {
              const isCurrent = index === currentStepIndex;
              const isComplete = index < currentStepIndex;

              return (
                <li key={step.key}>
                  <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                      {index + 1}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <p
                        aria-current={isCurrent ? "step" : undefined}
                        className="font-medium text-foreground"
                      >
                        {step.label}
                      </p>
                      <Badge
                        variant={
                          isCurrent
                            ? "aiMatch"
                            : isComplete
                              ? "statusWarning"
                              : "statusNeutral"
                        }
                      >
                        {isCurrent
                          ? "Current"
                          : isComplete
                            ? "Ready"
                            : "Next"}
                      </Badge>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </nav>
      </header>

      <main className="flex flex-1 items-center justify-center">
        <GlassCard className="w-full max-w-4xl">
          <div className="px-6 py-8 sm:px-10 sm:py-10">
            <Outlet />
          </div>
        </GlassCard>
      </main>
    </div>
  );
}

export { OnboardingLayout };
