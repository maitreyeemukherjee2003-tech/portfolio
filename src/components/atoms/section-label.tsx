import { cn } from "@/lib/utils";

/** Small uppercase line above a heading. */
export function SectionLabel({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("mb-4 text-sm text-muted-foreground uppercase", className)} {...props} />;
}
