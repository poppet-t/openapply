import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, FileText, Linkedin, PencilLine } from "lucide-react";

import { Badge, Button, CardContent, GlassCard, Input } from "@openapply/ui";

import { getSafeRedirectPath } from "@/features/auth/lib/preview-session";
import {
  buildOnboardingPath,
  formatFileSize,
  getImportSourceLabel,
} from "@/features/onboarding/lib/onboarding-draft";
import { useOnboardingDraft } from "@/features/onboarding/lib/use-onboarding-draft";

type ReviewFieldErrors = {
  fullName?: string;
  headline?: string;
  skills?: string;
};

function ReviewStepPage() {
  const { draft, commitDraft } = useOnboardingDraft();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = getSafeRedirectPath(
    new URLSearchParams(location.search).get("redirect"),
  );
  const [fullName, setFullName] = useState(draft.profile.fullName);
  const [headline, setHeadline] = useState(draft.profile.headline);
  const [locationValue, setLocationValue] = useState(draft.profile.location);
  const [skills, setSkills] = useState(draft.profile.skills);
  const [errors, setErrors] = useState<ReviewFieldErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: ReviewFieldErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = "Add the name you want OpenApply to use.";
    }

    if (!headline.trim()) {
      nextErrors.headline = "Add a headline or current target role.";
    }

    if (!skills.trim()) {
      nextErrors.skills = "List a few core skills to continue.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    commitDraft((currentDraft) => ({
      ...currentDraft,
      profile: {
        fullName: fullName.trim(),
        headline: headline.trim(),
        location: locationValue.trim(),
        skills: skills.trim(),
      },
      completedAt: null,
      updatedAt: new Date().toISOString(),
    }));

    navigate(buildOnboardingPath("preferences", redirect));
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Badge variant="aiMatch">Step 2 of 3</Badge>
        <h1>Confirm the profile details OpenApply should use first.</h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Capture the essentials now so future scoring, autofill, and resume
          tailoring start from the right foundation.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <GlassCard>
            <CardContent className="space-y-5 pt-6">
              <div className="flex flex-wrap gap-2">
                <Badge variant="statusNeutral">
                  {getImportSourceLabel(draft.importSource)}
                </Badge>
                {draft.resumeFile ? (
                  <Badge variant="statusNeutral">
                    Resume selected: {draft.resumeFile.name}
                  </Badge>
                ) : null}
              </div>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Full name
                </span>
                <Input
                  aria-invalid={errors.fullName ? "true" : "false"}
                  name="fullName"
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Jane Doe"
                  value={fullName}
                />
                {errors.fullName ? (
                  <p className="text-sm text-destructive">{errors.fullName}</p>
                ) : null}
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Headline or target role
                </span>
                <Input
                  aria-invalid={errors.headline ? "true" : "false"}
                  name="headline"
                  onChange={(event) => setHeadline(event.target.value)}
                  placeholder="Senior product designer focused on growth and UX systems"
                  value={headline}
                />
                {errors.headline ? (
                  <p className="text-sm text-destructive">{errors.headline}</p>
                ) : null}
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Location
                </span>
                <Input
                  name="location"
                  onChange={(event) => setLocationValue(event.target.value)}
                  placeholder="Singapore or remote"
                  value={locationValue}
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Core skills
                </span>
                <Input
                  aria-invalid={errors.skills ? "true" : "false"}
                  name="skills"
                  onChange={(event) => setSkills(event.target.value)}
                  placeholder="Product strategy, UX research, Figma, stakeholder management"
                  value={skills}
                />
                {errors.skills ? (
                  <p className="text-sm text-destructive">{errors.skills}</p>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Comma-separated is fine for now.
                  </p>
                )}
              </label>
            </CardContent>
          </GlassCard>

          <div className="flex flex-wrap gap-3">
            <Button asChild variant="ghostOutline">
              <Link to={buildOnboardingPath("import", redirect)}>Back</Link>
            </Button>
            <Button type="submit" variant="glow">
              Continue to preferences
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </form>

        <div className="space-y-4">
          <GlassCard>
            <CardContent className="space-y-4 pt-6">
              <div className="flex items-start gap-3">
                <div className="rounded-xl border border-primary/20 bg-primary/10 p-2 text-primary">
                  {draft.importSource === "linkedin" ? (
                    <Linkedin className="h-4 w-4" />
                  ) : (
                    <FileText className="h-4 w-4" />
                  )}
                </div>
                <div className="space-y-2">
                  <p className="font-medium text-foreground">
                    Current setup path
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {draft.importSource === "linkedin"
                      ? "LinkedIn remains your primary source. This preview lets you confirm the core fields directly until the live connection is added."
                      : "Resume-first setup stays attached to this workspace. The selected file remains local to this preview until upload wiring exists."}
                  </p>
                </div>
              </div>

              {draft.resumeFile ? (
                <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-4 text-sm text-muted-foreground">
                  <p className="font-medium text-foreground">
                    {draft.resumeFile.name}
                  </p>
                  <p>{formatFileSize(draft.resumeFile.size)}</p>
                </div>
              ) : null}
            </CardContent>
          </GlassCard>

          <GlassCard>
            <CardContent className="space-y-3 pt-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-primary/20 bg-primary/10 p-2 text-primary">
                  <PencilLine className="h-4 w-4" />
                </div>
                <p className="font-medium text-foreground">What matters here</p>
              </div>
              <p className="text-sm text-muted-foreground">
                These fields become the starting point for future job fit
                context, resume suggestions, and extension-assisted autofill.
              </p>
            </CardContent>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

export default ReviewStepPage;
