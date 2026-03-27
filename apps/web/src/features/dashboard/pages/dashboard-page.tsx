import { Link } from "react-router-dom";

import { Badge, Button, CardContent, GlassCard } from "@openapply/ui";

import { EmptyStateCard } from "@/components/shared/empty-state-card";
import { StatCard } from "@/components/shared/stat-card";
import {
  getImportSourceLabel,
  isOnboardingComplete,
  readOnboardingDraft,
} from "@/features/onboarding/lib/onboarding-draft";

function DashboardPage() {
  const onboardingDraft = readOnboardingDraft();
  const onboardingComplete = isOnboardingComplete(onboardingDraft);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Badge variant="aiMatch">Workspace overview</Badge>
        <h1>Every future saved job should land here with context, not clutter.</h1>
        <p className="max-w-3xl text-base text-muted-foreground">
          {onboardingComplete
            ? "Your profile source and first preferences are in place. This page stays intentionally empty until the first LinkedIn role is saved into the workspace."
            : "This page intentionally starts empty so the first imported LinkedIn profile and first saved job have a clear place to appear."}
        </p>
      </div>

      {onboardingComplete ? (
        <GlassCard>
          <CardContent className="space-y-5 pt-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant="statusWarning">Onboarding complete</Badge>
              <Badge variant="statusNeutral">
                {getImportSourceLabel(onboardingDraft.importSource)}
              </Badge>
              {onboardingDraft.resumeFile ? (
                <Badge variant="statusNeutral">Resume selected</Badge>
              ) : null}
            </div>

            <div className="space-y-2">
              <h2>{onboardingDraft.profile.fullName || "Profile foundation ready"}</h2>
              <p className="max-w-3xl text-sm text-muted-foreground sm:text-base">
                OpenApply can now use your headline, skills, and job
                preferences the moment the first saved LinkedIn role reaches the
                workspace.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-4 text-sm text-muted-foreground">
                <p className="text-xs uppercase tracking-[0.22em]">
                  Headline
                </p>
                <p className="mt-2 font-medium text-foreground">
                  {onboardingDraft.profile.headline}
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-4 text-sm text-muted-foreground">
                <p className="text-xs uppercase tracking-[0.22em]">
                  Target roles
                </p>
                <p className="mt-2 font-medium text-foreground">
                  {onboardingDraft.preferences.desiredRoles}
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-4 text-sm text-muted-foreground">
                <p className="text-xs uppercase tracking-[0.22em]">
                  Target locations
                </p>
                <p className="mt-2 font-medium text-foreground">
                  {onboardingDraft.preferences.desiredLocations}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild variant="glow">
                <Link to="/onboarding/review">Review onboarding</Link>
              </Button>
              <Button asChild variant="ghostOutline">
                <Link to="/onboarding/preferences">Edit preferences</Link>
              </Button>
            </div>
          </CardContent>
        </GlassCard>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-3">
        <StatCard
          label="Saved jobs"
          value="0"
          note="No LinkedIn jobs have been imported into the workspace yet."
        />
        <StatCard
          label="Applications in flight"
          value="0"
          note="Tracker stages stay empty until the first application is created."
        />
        <StatCard
          label="Average match score"
          value="--"
          note="Scoring appears once onboarding and job ingestion are wired."
          badge={<Badge variant="statusWarning">Pending data</Badge>}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <EmptyStateCard
          eyebrow="Next action"
          title="No jobs saved yet."
          description="When your first LinkedIn role is saved into OpenApply, it will appear here with fit context, ghost-job checks, and the next recommended step."
          details={
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-4 text-sm text-muted-foreground">
                Your profile foundation is ready. The next real milestone is
                saving the first LinkedIn role into OpenApply.
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-4 text-sm text-muted-foreground">
                Save your first LinkedIn role to start the shared jobs and
                tracker workflow.
              </div>
            </div>
          }
          actions={[
            { label: "Review onboarding", to: "/onboarding/review", variant: "glow" },
            { label: "Open jobs", to: "/jobs" },
          ]}
        />

        <GlassCard>
          <CardContent className="space-y-5 pt-6">
            <Badge variant="statusNeutral">What appears here later</Badge>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>A fit summary for the saved role.</p>
              <p>Ghost-job checks that help you decide whether to apply.</p>
              <p>Next actions that keep the tracker moving forward.</p>
            </div>
          </CardContent>
        </GlassCard>
      </div>
    </div>
  );
}

export default DashboardPage;
