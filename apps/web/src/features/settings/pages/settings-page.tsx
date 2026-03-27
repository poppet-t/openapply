import { Badge } from "@openapply/ui";

import { PlaceholderRoutePage } from "@/components/shared/placeholder-route-page";

function SettingsPage() {
  return (
    <PlaceholderRoutePage
      badge="Settings"
      title="Profile and workspace settings will live here."
      description="Settings will manage profile imports, resume sources, account preferences, and connected workspace defaults."
      details={
        <div className="flex flex-wrap gap-2">
          <Badge variant="statusNeutral">Profile import</Badge>
          <Badge variant="statusNeutral">Resume sources</Badge>
          <Badge variant="statusNeutral">Workspace preferences</Badge>
        </div>
      }
      actions={[
        { label: "Return to dashboard", to: "/dashboard", variant: "glow" },
        { label: "Open onboarding", to: "/onboarding" },
      ]}
    />
  );
}

export default SettingsPage;
