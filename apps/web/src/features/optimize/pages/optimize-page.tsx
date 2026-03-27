import { Badge } from "@openapply/ui";

import { PlaceholderRoutePage } from "@/components/shared/placeholder-route-page";

function OptimizePage() {
  return (
    <PlaceholderRoutePage
      badge="CV optimization"
      title="Tailored resume guidance will appear here."
      description="OpenApply will compare a saved role against your base resume and prepare a job-specific version without losing the original."
      details={
        <div className="flex flex-wrap gap-2">
          <Badge variant="statusNeutral">Base resume required</Badge>
          <Badge variant="statusNeutral">Saved job required</Badge>
        </div>
      }
      actions={[
        { label: "Go to dashboard", to: "/dashboard", variant: "glow" },
        { label: "Review jobs", to: "/jobs" },
      ]}
    />
  );
}

export default OptimizePage;
