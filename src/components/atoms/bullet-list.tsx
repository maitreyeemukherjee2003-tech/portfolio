/** List with small square burgundy markers. */
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className="mt-2 size-2 shrink-0 bg-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}
