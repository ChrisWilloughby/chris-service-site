import * as React from "react";
import { cn } from "../../lib/cn";

export function Badge({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full text-white px-3 py-1 text-xs font-medium",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}