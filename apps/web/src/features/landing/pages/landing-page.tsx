import { Link } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  ScanSearch,
  ShieldAlert,
  Sparkles,
  Workflow,
} from "lucide-react";

import {
  Badge,
  Button,
  CardContent,
  GlassCard,
} from "@openapply/ui";

const featureCards = [
  {
    icon: Sparkles,
    title: "Match scoring that stays explainable",
    description:
      "Surface likely-fit roles first, then show the exact skills and experience signals behind the score.",
  },
  {
    icon: ShieldAlert,
    title: "Ghost-job signals before you waste effort",
    description:
      "Put stale, vague, or suspicious listings in context before they eat your application time.",
  },
  {
    icon: Workflow,
    title: "One workspace from save to follow-up",
    description:
      "Carry a saved LinkedIn job through optimization, application tracking, and reminders without losing context.",
  },
];

function LandingPage() {
  return (
    <div className="space-y-16 pb-10 pt-6 sm:space-y-24 sm:pt-14">
      <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-8">
          <Badge variant="aiMatch">LinkedIn-first AI workflow</Badge>
          <div className="space-y-5">
            <h1>Move faster on LinkedIn without applying blindly.</h1>
            <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
              OpenApply turns saved jobs into a clear next step: score the fit,
              spot ghost signals, prep your resume, and keep the tracker clean
              from day one.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" variant="glow">
              <Link to="/signup">
                Start the workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghostOutline">
              <Link to="/login?redirect=%2Fdashboard">
                Preview the workspace
              </Link>
            </Button>
          </div>

          <div className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-4">
              <p className="text-2xl font-semibold text-foreground">1</p>
              <p className="mt-2">One workspace from saved role to follow-up.</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-4">
              <p className="text-2xl font-semibold text-foreground">3</p>
              <p className="mt-2">Core workspaces: dashboard, jobs, and tracker.</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-4">
              <p className="text-2xl font-semibold text-foreground">v1</p>
              <p className="mt-2">Dark-first product system built for the OpenApply workspace.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <GlassCard>
            <CardContent className="space-y-6 pt-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <Badge variant="statusNeutral">UI preview only</Badge>
                  <p className="text-sm font-medium text-foreground">
                    Reviewer walkthrough
                  </p>
                  <p className="text-sm text-muted-foreground">
                    External reviewers can move from preview login into
                    onboarding, dashboard, jobs, and tracker without any live
                    backend dependency.
                  </p>
                </div>
                <div className="rounded-xl border border-primary/20 bg-primary/10 p-2 text-primary">
                  <Eye className="h-4 w-4" />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-4 text-sm text-muted-foreground">
                  <p className="text-xs uppercase tracking-[0.22em]">
                    Access path
                  </p>
                  <p className="mt-2 font-medium text-foreground">
                    Login preview to onboarding to dashboard
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-card-inner px-4 py-4 text-sm text-muted-foreground">
                  <p className="text-xs uppercase tracking-[0.22em]">
                    Live dependencies
                  </p>
                  <p className="mt-2 font-medium text-foreground">
                    None for this showcase release
                  </p>
                </div>
              </div>
            </CardContent>
          </GlassCard>

          <div className="grid gap-4 sm:grid-cols-2">
            <GlassCard>
              <CardContent className="space-y-4 pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-amber-300/20 bg-amber-300/[0.12] p-2 text-amber-200">
                    <ScanSearch className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Ghost-check surface
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Product UI placeholder only. Signals are not connected to
                      live job data in this release.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="statusNeutral">Preview state</Badge>
                  <Badge variant="statusNeutral">Not live yet</Badge>
                </div>
              </CardContent>
            </GlassCard>

            <GlassCard>
              <CardContent className="space-y-4 pt-6">
                <p className="font-medium text-foreground">Tracker posture</p>
                <p className="text-sm text-muted-foreground">
                  The reviewer flow shows where applications and next actions
                  will live once real job import and submission logging arrive.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="statusNeutral">Jobs placeholder</Badge>
                  <Badge variant="statusNeutral">Tracker placeholder</Badge>
                </div>
              </CardContent>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <Badge variant="statusNeutral">How the workspace starts</Badge>
          <h2>Start with clear entry points and room for the first saved job.</h2>
          <p className="text-base text-muted-foreground sm:text-lg">
            OpenApply begins with a public landing page, protected workspace
            routes, and focused onboarding so the first saved LinkedIn role has
            a clear home when it arrives.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {featureCards.map(({ icon: Icon, title, description }) => (
            <GlassCard key={title}>
              <CardContent className="space-y-4 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h3>{title}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </CardContent>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
