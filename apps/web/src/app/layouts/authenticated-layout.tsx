import { Outlet } from "react-router-dom";

import { AppShell } from "@/components/shared/app-shell";

function AuthenticatedLayout() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}

export { AuthenticatedLayout };
