import { type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { Badge, Button, CardContent, GlassCard } from "@openapply/ui";

import {
  enablePreviewSession,
  getSafeRedirectPath,
} from "@/features/auth/lib/preview-session";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = getSafeRedirectPath(
    new URLSearchParams(location.search).get("redirect"),
  );

  function handlePreviewAccess(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    enablePreviewSession();
    navigate(redirect);
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center">
      <GlassCard className="w-full">
        <CardContent className="space-y-6 pt-6">
          <Badge variant="statusNeutral">Sign in</Badge>
          <div className="space-y-3">
            <h1>Welcome back.</h1>
            <p className="text-base text-muted-foreground">
              This is a temporary product preview for external reviewers. Use
              it to complete onboarding and walk the workspace while Google and
              LinkedIn sign-in are not live yet.
            </p>
          </div>
          <div className="grid gap-3">
            <Button onClick={handlePreviewAccess} variant="glow">
              Enter workspace preview
            </Button>
            <Button disabled aria-disabled="true" variant="ghostOutline">
              Google sign-in coming soon
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Need to set up the workspace first?{" "}
            <Link className="text-primary hover:underline" to="/signup">
              Create an account
            </Link>
            .
          </p>
        </CardContent>
      </GlassCard>
    </div>
  );
}

export default LoginPage;
