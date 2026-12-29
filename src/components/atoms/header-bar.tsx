/** Row shared by the header and the open menu, so their buttons line up. */
export function HeaderBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex h-16 w-full max-w-360 shrink-0 items-center justify-between px-4 font-sans font-semibold lg:px-8">
      {children}
    </div>
  );
}
