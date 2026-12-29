import { cn } from "@/lib/utils";

export function SectionHeading({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-sans text-heading font-semibold tracking-tight text-balance uppercase lg:text-display",
        className,
      )}
      {...props}
    />
  );
}
