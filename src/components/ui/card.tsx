import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card text-card-foreground shadow-sm",
        className
      )}
      {...props}
    />
  );
}

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "outline" | "warning" | "success";
}) {
  const styles = {
    default: "bg-primary/10 text-primary border border-primary/20",
    outline: "border border-border bg-background text-muted-foreground",
    warning:
      "bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25",
    success:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
