import { type ReactNode } from "react";

import { Badge, CardContent, GlassCard } from "@openapply/ui";

type StatCardProps = {
  label: string;
  value: string;
  note: string;
  badge?: ReactNode;
};

function StatCard({ label, value, note, badge }: StatCardProps) {
  return (
    <GlassCard>
      <CardContent className="space-y-4 pt-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{label}</p>
          {badge ?? <Badge variant="statusNeutral">Waiting</Badge>}
        </div>
        <div>
          <p className="text-4xl font-semibold tracking-tight text-foreground">
            {value}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{note}</p>
        </div>
      </CardContent>
    </GlassCard>
  );
}

export { StatCard };
