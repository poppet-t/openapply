import { Link, Outlet } from "react-router-dom";

import { Button, cn } from "@openapply/ui";

import { Logo } from "@/components/shared/logo";

function PublicLayout() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          "before:absolute before:left-[8%] before:top-0 before:h-80 before:w-80 before:rounded-full before:bg-primary/20 before:blur-[120px] before:content-['']",
          "after:absolute after:right-[10%] after:top-40 after:h-72 after:w-72 after:rounded-full after:bg-primary-light/[0.12] after:blur-[110px] after:content-['']",
        )}
      />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-6 sm:px-8">
        <header className="mb-10 flex items-center justify-between gap-4">
          <Link aria-label="OpenApply home" to="/">
            <Logo />
          </Link>

          <nav className="flex items-center gap-3">
            <Button asChild className="hidden sm:inline-flex" variant="ghostOutline">
              <Link to="/login?redirect=%2Fdashboard">Preview workspace</Link>
            </Button>
            <Button asChild variant="glow">
              <Link to="/signup">Get started</Link>
            </Button>
          </nav>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>

        <footer className="mt-16 border-t border-white/[0.08] py-6 text-sm text-muted-foreground">
          OpenApply keeps saved jobs, application progress, and next actions in
          one LinkedIn-first workspace.
        </footer>
      </div>
    </div>
  );
}

export { PublicLayout };
