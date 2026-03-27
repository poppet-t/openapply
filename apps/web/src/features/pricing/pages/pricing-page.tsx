import { Link } from "react-router-dom";

import { Badge, Button, CardContent, GlassCard } from "@openapply/ui";

function PricingPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center">
      <GlassCard className="w-full">
        <CardContent className="space-y-6 pt-6">
          <Badge variant="statusNeutral">Pricing</Badge>
          <div className="space-y-3">
            <h2>Pricing details are not published yet.</h2>
            <p className="text-base text-muted-foreground">
              OpenApply is still focused on the first LinkedIn-first workflow.
              Pricing and plan details will appear here before public launch.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="glow">
              <Link to="/signup">Start with the workspace</Link>
            </Button>
            <Button asChild variant="ghostOutline">
              <Link to="/login">Sign in</Link>
            </Button>
          </div>
        </CardContent>
      </GlassCard>
    </div>
  );
}

export default PricingPage;
