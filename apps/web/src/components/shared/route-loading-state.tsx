import { GlassCard, Skeleton } from "@openapply/ui";

function RouteLoadingState() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-4xl items-center justify-center px-4">
      <GlassCard className="w-full">
        <div className="space-y-5 px-6 py-8 sm:px-8">
          <Skeleton className="h-4 w-32 bg-white/10" />
          <Skeleton className="h-12 w-full bg-white/10" />
          <Skeleton className="h-20 w-full bg-white/[0.08]" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Skeleton className="h-32 bg-white/[0.08]" />
            <Skeleton className="h-32 bg-white/[0.08]" />
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export { RouteLoadingState };
