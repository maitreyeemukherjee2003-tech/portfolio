const COPIES_PER_HALF = 10;

/** Scrolling message bar. Screen readers get the message once. */
export function Marquee({ message }: { message: string }) {
  return (
    <div className="group overflow-hidden bg-primary py-4 font-sans font-medium text-primary-foreground">
      <p className="sr-only">{message}</p>
      <div
        aria-hidden
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
      >
        {Array.from({ length: COPIES_PER_HALF * 2 }, (_, index) => (
          <span key={index} className="pr-6 whitespace-nowrap">
            {message}
          </span>
        ))}
      </div>
    </div>
  );
}
