import type { CSSProperties, ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

type GlassCardProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  accent?: string;
};

export function GlassCard({
  as,
  children,
  className,
  style,
  accent
}: GlassCardProps) {
  const Component = as ?? "div";

  return (
    <Component
      className={cn("glass-card", className)}
      style={{
        ...style,
        ...(accent ? { ["--card-accent" as "--card-accent"]: accent } : {})
      }}
    >
      {children}
    </Component>
  );
}
