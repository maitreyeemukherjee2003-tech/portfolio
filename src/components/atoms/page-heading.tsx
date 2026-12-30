/** The single h1 on each page. */
export function PageHeading({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="font-sans text-heading font-medium tracking-tighter text-balance text-primary uppercase sm:text-display xl:text-[4rem]/16">
      {children}
    </h1>
  );
}
