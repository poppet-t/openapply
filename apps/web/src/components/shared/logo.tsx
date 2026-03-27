import { cn } from "@openapply/ui";

type LogoProps = {
  compact?: boolean;
  className?: string;
};

function Logo({ compact = false, className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_40px_rgba(178,110,255,0.24)]">
        <div className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_20px_rgba(178,110,255,0.7)]" />
      </div>
      {!compact ? (
        <div className="space-y-0.5">
          <div className="text-base font-semibold tracking-tight text-foreground">
            OpenApply
          </div>
          <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
            LinkedIn-first AI workspace
          </div>
        </div>
      ) : (
        <span className="sr-only">OpenApply</span>
      )}
    </div>
  );
}

export { Logo };
