"use client";

import { usePathname } from "next/navigation";
import { SmartLink } from "@/components/atoms/smart-link";
import { SheetClose } from "@/components/ui/sheet";
import type { LinkItem } from "@/content/types";

/** Numbered page links, with the current page in black. Closes the menu when used. */
export function MenuList({ items }: { items: LinkItem[] }) {
  const pathname = usePathname();

  return (
    <ol className="font-sans text-heading font-medium tracking-tight text-primary sm:text-[4rem]/16">
      {items.map((item, index) => (
        <li key={item.href}>
          <SheetClose asChild>
            <SmartLink
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex py-2 decoration-2 underline-offset-8 outline-none hover:underline focus-visible:underline aria-[current=page]:text-foreground"
            >
              <span aria-hidden className="w-24 sm:w-40">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </SmartLink>
          </SheetClose>
        </li>
      ))}
    </ol>
  );
}
