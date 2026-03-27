import { type ReactNode, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Bell,
  ChevronRight,
  Menu,
  Search,
  UserCircle2,
} from "lucide-react";

import {
  Badge,
  Button,
  GlassCard,
  Input,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  cn,
  useIsMobile,
} from "@openapply/ui";

import { Logo } from "./logo";
import { clearPreviewSession } from "@/features/auth/lib/preview-session";
import {
  clearOnboardingDraft,
  isOnboardingComplete,
  readOnboardingDraft,
} from "@/features/onboarding/lib/onboarding-draft";

type AppShellProps = {
  children: ReactNode;
};

const primaryLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/jobs", label: "Jobs" },
  { to: "/tracker", label: "Tracker" },
];

const secondaryLinks = [
  { to: "/optimize", label: "Optimize" },
  { to: "/alerts", label: "Alerts" },
  { to: "/settings", label: "Settings" },
];

function getPageTitle(pathname: string) {
  if (pathname.startsWith("/jobs")) return "Jobs";
  if (pathname.startsWith("/optimize")) return "Optimize";
  if (pathname.startsWith("/tracker")) return "Tracker";
  if (pathname.startsWith("/alerts")) return "Alerts";
  if (pathname.startsWith("/settings")) return "Settings";

  return "Dashboard";
}

function SidebarNavigation({
  currentPath,
  onboardingReady,
  onNavigate,
}: {
  currentPath: string;
  onboardingReady: boolean;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-4 py-5">
        <Link
          aria-label="OpenApply dashboard"
          to="/dashboard"
          onClick={onNavigate}
        >
          <Logo compact />
        </Link>
      </div>
      <Separator className="bg-white/[0.08]" />

      <div className="flex-1 space-y-6 p-4">
        <div className="space-y-2">
          <p className="px-2 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Workspace
          </p>
          <div className="space-y-1">
            {primaryLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    "flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 text-sm text-muted-foreground transition-all hover:border-white/10 hover:bg-white/5 hover:text-foreground",
                    isActive && "border-primary/20 bg-primary/10 text-foreground",
                  )
                }
              >
                <span>{link.label}</span>
                {currentPath === link.to ? (
                  <Badge variant="aiMatch">Current</Badge>
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </NavLink>
            ))}
          </div>
        </div>

        <GlassCard className="gap-4 border-white/[0.08] bg-white/[0.04]">
          <div className="space-y-3 px-5 py-5">
            <Badge variant={onboardingReady ? "aiMatch" : "statusWarning"}>
              {onboardingReady ? "Profile ready" : "Start here"}
            </Badge>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {onboardingReady
                  ? "Your workspace has a usable profile foundation"
                  : "Get your workspace ready"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {onboardingReady
                  ? "Your LinkedIn-first setup and job preferences are in place. The next real step is saving the first role into OpenApply."
                  : "Bring in your LinkedIn profile, add a base resume, and keep the workspace ready for the first saved role."}
              </p>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-2">
          <p className="px-2 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Coming soon
          </p>
          <div className="space-y-1">
            {secondaryLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    "flex items-center justify-between rounded-xl border border-white/[0.06] px-3 py-2.5 text-sm text-muted-foreground transition-all hover:border-white/10 hover:bg-white/5 hover:text-foreground",
                    isActive && "border-primary/20 bg-primary/10 text-foreground",
                  )
                }
              >
                <span>{link.label}</span>
                <Badge variant="statusNeutral">Soon</Badge>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AppShell({ children }: AppShellProps) {
  const location = useLocation();
  const isMobile = useIsMobile();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const pageTitle = getPageTitle(location.pathname);
  const onboardingReady = isOnboardingComplete(readOnboardingDraft());

  const sidebar = (
    <SidebarNavigation
      currentPath={location.pathname}
      onboardingReady={onboardingReady}
      onNavigate={() => setMobileNavOpen(false)}
    />
  );

  return (
    <div className="min-h-screen">
      {isMobile ? (
        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetContent
            side="left"
            className="border-white/10 bg-sidebar p-0 text-foreground sm:max-w-sm"
          >
            <SheetHeader className="sr-only">
              <SheetTitle>OpenApply navigation</SheetTitle>
              <SheetDescription>
                Switch between dashboard, jobs, and tracker views.
              </SheetDescription>
            </SheetHeader>
            {sidebar}
          </SheetContent>
        </Sheet>
      ) : null}

      <div className="mx-auto flex min-h-screen w-full max-w-[1600px]">
        <aside className="hidden w-72 border-r border-white/[0.08] bg-sidebar backdrop-blur-xl lg:block">
          {sidebar}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-white/[0.08] bg-background/80 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-10">
            <div className="flex items-center gap-3">
              <Button
                className="lg:hidden"
                size="icon"
                variant="ghostOutline"
                onClick={() => setMobileNavOpen(true)}
              >
                <Menu className="h-4 w-4" />
                <span className="sr-only">Open navigation</span>
              </Button>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <p className="text-lg font-semibold text-foreground">
                    {pageTitle}
                  </p>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Keep saved roles, next steps, and application progress in one
                  place.
                </p>
              </div>

              <div className="hidden min-w-0 flex-[0_0_320px] items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 md:flex">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  aria-label="Workspace search"
                  className="h-7 border-none bg-transparent px-0 shadow-none focus-visible:ring-0"
                  placeholder="Search your workspace"
                  readOnly
                />
              </div>

              <div className="flex items-center gap-2">
                <Button asChild size="icon" variant="ghostOutline">
                  <Link to="/alerts" aria-label="Open alerts">
                    <Bell className="h-4 w-4" />
                  </Link>
                </Button>
                <Badge className="hidden md:inline-flex" variant="statusNeutral">
                  Soon
                </Badge>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-foreground">
                <UserCircle2 className="h-4 w-4 text-primary-light" />
                <span className="hidden sm:inline">You</span>
              </div>
              <Button
                size="sm"
                variant="ghostOutline"
                onClick={() => {
                  clearPreviewSession();
                  clearOnboardingDraft();
                  setMobileNavOpen(false);
                }}
                asChild
              >
                <Link to="/login">Leave preview</Link>
              </Button>
            </div>
          </header>

          <main className="flex-1 px-4 pb-10 pt-6 sm:px-6 lg:px-10">
            <div className="mx-auto w-full max-w-6xl">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}

export { AppShell };
