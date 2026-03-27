import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import {
  Badge,
  Button,
  CardContent,
  CardFooter,
  GlassCard,
} from "@openapply/ui";

type EmptyStateAction = {
  label: string;
  to: string;
  variant?: "glow" | "ghostOutline";
};

type EmptyStateCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  details?: ReactNode;
  actions: EmptyStateAction[];
};

function EmptyStateCard({
  eyebrow,
  title,
  description,
  details,
  actions,
}: EmptyStateCardProps) {
  return (
    <GlassCard>
      <CardContent className="space-y-5 pt-6">
        <Badge variant="aiMatch">{eyebrow}</Badge>
        <div className="space-y-3">
          <h3>{title}</h3>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>
        {details ? <div>{details}</div> : null}
      </CardContent>

      <CardFooter className="flex flex-wrap gap-3">
        {actions.map((action) => (
          <Button
            key={action.label}
            asChild
            variant={action.variant ?? "ghostOutline"}
          >
            <Link to={action.to}>
              {action.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        ))}
      </CardFooter>
    </GlassCard>
  );
}

export { EmptyStateCard };
