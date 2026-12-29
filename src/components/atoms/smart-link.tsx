import Link from "next/link";

type SmartLinkProps = Omit<React.ComponentProps<"a">, "href"> & { href: string };

/** Fast in-app navigation for our own pages, a plain link for everything else. */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  return href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} {...props} />;
}
