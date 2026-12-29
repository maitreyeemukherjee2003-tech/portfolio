import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

/** shadcn/ui native select, sized to the 8-point grid. */
function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <div data-slot="native-select-wrapper" className="relative">
      <select
        data-slot="native-select"
        className={cn(
          "h-12 w-full min-w-0 appearance-none border border-muted-foreground bg-background pr-12 pl-4 text-base outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
        {...props}
      />
      <ChevronDown aria-hidden className="pointer-events-none absolute top-4 right-4 size-4" />
    </div>
  );
}

export { NativeSelect };
