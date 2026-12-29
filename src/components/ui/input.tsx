import * as React from "react";

import { cn } from "@/lib/utils";

/** shadcn/ui input, sized to the 8-point grid. */
function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 border border-muted-foreground bg-transparent px-4 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
