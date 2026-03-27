import { type ReactNode } from "react";

import { Badge, CardContent, GlassCard } from "@openapply/ui";

import { EmptyStateCard } from "./empty-state-card";

type PlaceholderRoutePageProps = {
  badge: string;
  title: string;
  description: string;
  details?: ReactNode;
  actions: {
    label: string;
    to: string;
    variant?: "glow" | "ghostOutline";
  }[];
};

function PlaceholderRoutePage({
  badge,
  title,
  description,
  details,
  actions,
}: PlaceholderRoutePageProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Badge variant="statusNeutral">{badge}</Badge>
        <h2>{title}</h2>
        <p className="max-w-3xl text-base text-muted-foreground">
          {description}
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <EmptyStateCard
          eyebrow={badge}
          title="This workspace area is not available yet."
          description={description}
          details={details}
          actions={actions}
        />

        <GlassCard>
          <CardContent className="space-y-4 pt-6">
            <Badge variant="aiMatch">Planned surface</Badge>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>LinkedIn-first workflows will stay connected to the same saved job record.</p>
              <p>When this page is ready, it will open inside the existing authenticated workspace.</p>
            </div>
          </CardContent>
        </GlassCard>
      </div>
    </div>
  );
}

export { PlaceholderRoutePage };
