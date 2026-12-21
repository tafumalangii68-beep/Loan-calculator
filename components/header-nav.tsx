"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLink } from "@/lib/site-config";
import { navLinkClass } from "./nav-styles";

/**
 * Desktop header menu: links in a rounded pill, with the current section
 * highlighted. The Calculators and Author items are dropdowns passed in as
 * slots; every other item, Blog included, is a plain link.
 */
export function HeaderNav({
  links,
  calculatorsMenu,
  authorMenu,
  calculatorPaths,
}: {
  links: NavLink[];
  calculatorsMenu: ReactNode;
  authorMenu: ReactNode;
  /** Paths that belong to the Calculators section (calculators, /countries, country pages) */
  calculatorPaths: string[];
}) {
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) =>
    href === "/calculators"
      ? calculatorPaths.includes(pathname)
      : pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-0.5 rounded-full border border-line bg-surface/80 p-1 shadow-[0_1px_2px_rgba(37,37,34,0.05)]">
        {links.map((link) => {
          const active = isActive(link.href);
          return (
            <li key={link.href} data-active={active} className="group/item">
              {link.href === "/calculators" ? (
                calculatorsMenu
              ) : link.href === "#author" ? (
                authorMenu
              ) : (
                <Link href={link.href} aria-current={active ? "page" : undefined} className={navLinkClass}>
                  {link.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
