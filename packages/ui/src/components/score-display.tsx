import { Badge } from "./badge";
import { Progress } from "./progress";
import { cn } from "../lib/utils";

type ScoreDisplayProps = {
  score: number;
  title?: string;
  summary?: string;
  className?: string;
  matchedLabel?: string;
  missingLabel?: string;
};

function ScoreDisplay({
  score,
  title = "Match snapshot",
  summary = "Prioritize roles where your experience already aligns with the brief.",
  className,
  matchedLabel = "Matched strengths",
  missingLabel = "Gaps to close",
}: ScoreDisplayProps) {
  const normalizedScore = Math.max(0, Math.min(100, score));

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">{title}</p>
          <p className="text-sm text-muted-foreground">{summary}</p>
        </div>
        <Badge variant="aiMatch">{normalizedScore}/100</Badge>
      </div>

      <Progress
        aria-label={`${title} score`}
        value={normalizedScore}
        className="h-2.5 bg-primary/15"
      />

      <div className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
        <div className="rounded-xl border border-white/[0.08] bg-card-inner px-4 py-3">
          <p className="mb-1 font-medium text-foreground">{matchedLabel}</p>
          <p>Skill overlap, relevant experience, and role-fit signals.</p>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-card-inner px-4 py-3">
          <p className="mb-1 font-medium text-foreground">{missingLabel}</p>
          <p>Keywords, depth signals, and profile details to tighten next.</p>
        </div>
      </div>
    </div>
  );
}

export { ScoreDisplay };
