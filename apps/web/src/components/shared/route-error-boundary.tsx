import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";

import { Badge, Button, CardContent, GlassCard } from "@openapply/ui";

function RouteErrorBoundary() {
  const error = useRouteError();

  const description = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : "This page could not render cleanly.";

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-6 py-10">
      <GlassCard className="w-full">
        <CardContent className="space-y-5 pt-6">
          <Badge variant="statusDanger">Route error</Badge>
          <div className="space-y-3">
            <h2>We couldn't load this page.</h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="glow">
              <Link to="/">Return home</Link>
            </Button>
            <Button asChild variant="ghostOutline">
              <Link to="/dashboard">Open dashboard</Link>
            </Button>
          </div>
        </CardContent>
      </GlassCard>
    </div>
  );
}

export { RouteErrorBoundary };
