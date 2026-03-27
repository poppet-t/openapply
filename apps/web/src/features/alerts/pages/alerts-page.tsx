import { Badge } from "@openapply/ui";

import { PlaceholderRoutePage } from "@/components/shared/placeholder-route-page";

function AlertsPage() {
  return (
    <PlaceholderRoutePage
      badge="Alerts"
      title="Saved search alerts and reminders will appear here."
      description="This area will collect notification preferences, saved search delivery, and follow-up reminders without leaving the workspace."
      details={
        <div className="flex flex-wrap gap-2">
          <Badge variant="statusNeutral">Saved searches</Badge>
          <Badge variant="statusNeutral">Reminder controls</Badge>
        </div>
      }
      actions={[
        { label: "Go to dashboard", to: "/dashboard", variant: "glow" },
        { label: "Open tracker", to: "/tracker" },
      ]}
    />
  );
}

export default AlertsPage;
