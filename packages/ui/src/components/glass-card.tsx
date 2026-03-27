import * as React from "react";

import { Card, type CardProps } from "./card";
import { cn } from "../lib/utils";

function GlassCard({ className, ...props }: CardProps) {
  return (
    <Card
      className={cn(
        "border-white/10 bg-card backdrop-blur-md shadow-[0_24px_90px_rgba(11,15,26,0.45)]",
        className,
      )}
      {...props}
    />
  );
}

export { GlassCard };
