/** Decorative position in a list, such as [01]. */
export function IndexNumber({ value }: { value: number }) {
  return (
    <span aria-hidden className="text-sm text-muted-foreground">
      [{String(value).padStart(2, "0")}]
    </span>
  );
}
