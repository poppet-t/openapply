import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, MapPin, Sparkles } from "lucide-react";

import { Badge, Button, CardContent, GlassCard, Input, cn } from "@openapply/ui";

import { getSafeRedirectPath } from "@/features/auth/lib/preview-session";
import {
  buildOnboardingPath,
  getImportSourceLabel,
  type RemotePreference,
} from "@/features/onboarding/lib/onboarding-draft";
import { useOnboardingDraft } from "@/features/onboarding/lib/use-onboarding-draft";

type PreferenceErrors = {
  desiredRoles?: string;
  desiredLocations?: string;
  remotePreference?: string;
};

const remotePreferenceOptions: Array<{
  value: RemotePreference;
  label: string;
}> = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "On-site" },
  { value: "flexible", label: "Flexible" },
];

function PreferencesStepPage() {
  const { draft, commitDraft } = useOnboardingDraft();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = getSafeRedirectPath(
    new URLSearchParams(location.search).get("redirect"),
  );
  const [desiredRoles, setDesiredRoles] = useState(draft.preferences.desiredRoles);
  const [desiredLocations, setDesiredLocations] = useState(
    draft.preferences.desiredLocations,
  );
  const [remotePreference, setRemotePreference] = useState<RemotePreference | null>(
    draft.preferences.remotePreference,
  );
  const [minSalary, setMinSalary] = useState(draft.preferences.minSalary);
  const [errors, setErrors] = useState<PreferenceErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: PreferenceErrors = {};

    if (!desiredRoles.trim()) {
      nextErrors.desiredRoles = "Add at least one role target.";
    }

    if (!desiredLocations.trim()) {
      nextErrors.desiredLocations = "Add at least one preferred location.";
    }

    if (!remotePreference) {
      nextErrors.remotePreference = "Choose how you want to work.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    commitDraft((currentDraft) => ({
      ...currentDraft,
      preferences: {
        desiredRoles: desiredRoles.trim(),
        desiredLocations: desiredLocations.trim(),
        remotePreference,
        minSalary: minSalary.trim(),
      },
      completedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));

    navigate(redirect);
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Badge variant="aiMatch">Step 3 of 3</Badge>
        <h1>Set the job preferences that should shape your workspace first.</h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          These preferences do not create live alerts yet. They define the role
          and location lens OpenApply should use once job import arrives.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <form className="space-y-4" noValidate onSubmit={handleSubmit}>
          <GlassCard>
            <CardContent className="space-y-5 pt-6">
              <div className="flex flex-wrap gap-2">
                <Badge variant="statusNeutral">
                  {getImportSourceLabel(draft.importSource)}
                </Badge>
                <Badge variant="statusNeutral">Profile review complete</Badge>
              </div>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Desired roles
                </span>
                <Input
                  aria-invalid={errors.desiredRoles ? "true" : "false"}
                  name="desiredRoles"
                  onChange={(event) => setDesiredRoles(event.target.value)}
                  placeholder="Senior product designer, staff UX designer"
                  value={desiredRoles}
                />
                {errors.desiredRoles ? (
                  <p className="text-sm text-destructive">
                    {errors.desiredRoles}
                  </p>
                ) : null}
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Preferred locations
                </span>
                <Input
                  aria-invalid={errors.desiredLocations ? "true" : "false"}
                  name="desiredLocations"
                  onChange={(event) => setDesiredLocations(event.target.value)}
                  placeholder="Singapore, APAC remote"
                  value={desiredLocations}
                />
                {errors.desiredLocations ? (
                  <p className="text-sm text-destructive">
                    {errors.desiredLocations}
                  </p>
                ) : null}
              </label>

              <div className="space-y-3">
                <span className="text-sm font-medium text-foreground">
                  Work style
                </span>
                <div className="grid gap-3 sm:grid-cols-2">
                  {remotePreferenceOptions.map((option) => {
                    const selected = remotePreference === option.value;

                    return (
                      <Button
                        key={option.value}
                        className={cn(
                          "h-auto justify-start rounded-2xl px-4 py-4 text-left",
                          !selected && "text-muted-foreground",
                        )}
                        onClick={() => setRemotePreference(option.value)}
                        type="button"
                        variant={selected ? "glow" : "ghostOutline"}
                      >
                        {option.label}
                      </Button>
                    );
                  })}
                </div>
                {errors.remotePreference ? (
                  <p className="text-sm text-destructive">
                    {errors.remotePreference}
                  </p>
                ) : null}
              </div>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Minimum salary
                </span>
                <Input
                  name="minSalary"
                  onChange={(event) => setMinSalary(event.target.value)}
                  placeholder="Optional, for example SGD 9,000 / month"
                  value={minSalary}
                />
              </label>
            </CardContent>
          </GlassCard>

          <div className="flex flex-wrap gap-3">
            <Button asChild variant="ghostOutline">
              <Link to={buildOnboardingPath("review", redirect)}>Back</Link>
            </Button>
            <Button type="submit" variant="glow">
              Finish setup
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </form>

        <div className="space-y-4">
          <GlassCard>
            <CardContent className="space-y-4 pt-6">
              <div className="flex items-start gap-3">
                <div className="rounded-xl border border-primary/20 bg-primary/10 p-2 text-primary">
                  <BriefcaseBusiness className="h-4 w-4" />
                </div>
                <div className="space-y-2">
                  <p className="font-medium text-foreground">
                    What the workspace uses first
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Your target roles and locations will shape the first saved
                    job view, future scoring priorities, and alert configuration
                    once those capabilities are live.
                  </p>
                </div>
              </div>
            </CardContent>
          </GlassCard>

          <GlassCard>
            <CardContent className="space-y-4 pt-6">
              <div className="flex items-start gap-3">
                <div className="rounded-xl border border-primary/20 bg-primary/10 p-2 text-primary">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="space-y-2">
                  <p className="font-medium text-foreground">You are almost in</p>
                  <p className="text-sm text-muted-foreground">
                    Finishing this step unlocks the dashboard and keeps the next
                    actions focused on saving the first LinkedIn role.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="statusNeutral">{draft.profile.fullName || "Profile ready"}</Badge>
                <Badge variant="statusNeutral">
                  <MapPin className="h-3.5 w-3.5" />
                  {desiredLocations || "Location pending"}
                </Badge>
              </div>
            </CardContent>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

export default PreferencesStepPage;
