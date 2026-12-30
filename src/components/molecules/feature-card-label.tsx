import { IndexNumber } from "@/components/atoms/index-number";

type FeatureCardLabelProps = { tag: string; number: number };

/** Card tag with its index. A marker slides in when the card is hovered. */
export function FeatureCardLabel({ tag, number }: FeatureCardLabelProps) {
  return (
    <div className="flex items-center justify-between px-6 py-4 lg:px-8">
      <p className="flex items-center text-sm uppercase">
        <span
          aria-hidden
          className="h-2 w-0 bg-primary transition-all group-hover:mr-2 group-hover:w-2 motion-reduce:transition-none"
        />
        {tag}
      </p>
      <IndexNumber value={number} />
    </div>
  );
}
