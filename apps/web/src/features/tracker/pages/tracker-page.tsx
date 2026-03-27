import { Badge, CardContent, GlassCard } from "@openapply/ui";

import { EmptyStateCard } from "@/components/shared/empty-state-card";
import { StatCard } from "@/components/shared/stat-card";

const stages = [
  { title: "Saved", description: "Roles worth revisiting after scoring." },
  { title: "Applied", description: "Applications that need follow-up ownership." },
  { title: "Interview", description: "Live conversations and prep tasks." },
];

function TrackerPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Badge variant="aiMatch">Application tracker</Badge>
        <h2>Keep the pipeline visible from the first saved role onward.</h2>
        <p className="max-w-3xl text-base text-muted-foreground">
          The tracker begins empty on purpose. Once job import and submit
          confirmation exist, this surface will absorb application status,
          reminders, and next actions without forcing users back to spreadsheets.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <StatCard
          label="Pipeline entries"
          value="0"
          note="No jobs have moved into tracker stages yet."
        />
        <StatCard
          label="Follow-ups due"
          value="0"
          note="Reminders and recruiter actions land here later."
        />
        <StatCard
          label="Interview momentum"
          value="0%"
          note="Conversion stats appear after real application events exist."
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <EmptyStateCard
          eyebrow="Tracker empty"
          title="Your application board has not started yet."
          description="As soon as jobs can be saved and applications can be confirmed, this tracker becomes the central place for state changes, contacts, and reminders."
          actions={[
            { label: "Open jobs", to: "/jobs", variant: "glow" },
            { label: "Return to dashboard", to: "/dashboard" },
          ]}
        />

        <div className="space-y-4">
          {stages.map((stage) => (
            <GlassCard key={stage.title}>
              <CardContent className="space-y-3 pt-6">
                <div className="flex items-center justify-between gap-3">
                  <h3>{stage.title}</h3>
                  <Badge variant="statusNeutral">0 items</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {stage.description}
                </p>
              </CardContent>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TrackerPage;
