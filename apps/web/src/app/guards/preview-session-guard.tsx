import { Navigate, Outlet, useLocation } from "react-router-dom";

import { hasPreviewSession } from "@/features/auth/lib/preview-session";

function PreviewSessionGuard() {
  const location = useLocation();

  if (!hasPreviewSession()) {
    const redirect = `${location.pathname}${location.search}${location.hash}`;

    return (
      <Navigate
        replace
        to={`/login?redirect=${encodeURIComponent(redirect)}`}
      />
    );
  }

  return <Outlet />;
}

export { PreviewSessionGuard };
