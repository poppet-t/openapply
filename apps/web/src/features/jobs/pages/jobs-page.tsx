import { Badge, CardContent, GlassCard } from "@openapply/ui";

import { EmptyStateCard } from "@/components/shared/empty-state-card";

function JobsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="aiMatch">Jobs workspace</Badge>
          <Badge variant="statusNeutral">LinkedIn-first</Badge>
        </div>
        <h2>The jobs view is ready for imported roles, filters, and score detail.</h2>
        <p className="max-w-3xl text-base text-muted-foreground">
          This page stays empty until the first LinkedIn role reaches the
          workspace, then it becomes the place to review fit, ghost-job checks,
          and follow-through.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <EmptyStateCard
          eyebrow="Import needed"
          title="No LinkedIn jobs have been saved into OpenApply."
          description="The jobs page becomes useful as soon as a saved LinkedIn role reaches OpenApply. Until then, keep the state explicit and the next actions obvious."
          details={
            <div className="flex flex-wrap gap-2">
              <Badge variant="statusNeutral">No saved roles yet</Badge>
              <Badge variant="statusNeutral">No fit analysis yet</Badge>
              <Badge variant="statusNeutral">No ghost-job checks yet</Badge>
            </div>
          }
          actions={[
            { label: "Open onboarding", to: "/onboarding", variant: "glow" },
            { label: "Open tracker", to: "/tracker" },
          ]}
        />

        <div className="space-y-4">
          <GlassCard>
            <CardContent className="space-y-5 pt-6">
              <Badge variant="statusNeutral">Fit review</Badge>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>Saved roles will show matched strengths beside missing signals.</p>
                <p>Each job stays attached to the same workspace record from review to follow-up.</p>
              </div>
            </CardContent>
          </GlassCard>

          <GlassCard>
            <CardContent className="space-y-4 pt-6">
              <Badge variant="statusNeutral">Ghost-job checks</Badge>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>Posting age and listing freshness.</p>
                <p>Salary clarity and application requirements.</p>
                <p>Repost patterns and other signs worth a closer look.</p>
              </div>
            </CardContent>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

export default JobsPage;
