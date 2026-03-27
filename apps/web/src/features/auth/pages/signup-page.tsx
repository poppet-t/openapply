import { type MouseEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Badge, Button, CardContent, GlassCard } from "@openapply/ui";

import { enablePreviewSession } from "@/features/auth/lib/preview-session";

function SignupPage() {
  const navigate = useNavigate();

  function handleContinueToOnboarding(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    enablePreviewSession();
    navigate("/onboarding");
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center">
      <GlassCard className="w-full">
        <CardContent className="space-y-6 pt-6">
          <Badge variant="aiMatch">Get started</Badge>
          <div className="space-y-3">
            <h1>Set up the workspace.</h1>
            <p className="text-base text-muted-foreground">
              This starts the onboarding preview for external reviewers. It
              does not create a real account yet, but it does walk through the
              product entry flow and protected workspace surfaces.
            </p>
          </div>
          <div className="grid gap-3">
            <Button onClick={handleContinueToOnboarding} variant="glow">
              Start onboarding preview
            </Button>
            <Button disabled aria-disabled="true" variant="ghostOutline">
              LinkedIn sign-in coming soon
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Already have access to the workspace?{" "}
            <Link className="text-primary hover:underline" to="/login">
              Log in
            </Link>
            .
          </p>
        </CardContent>
      </GlassCard>
    </div>
  );
}

export default SignupPage;
