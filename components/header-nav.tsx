"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, House, Info, Mail, Newspaper, type LucideIcon } from "lucide-react";
import type { NavLink } from "@/lib/site-config";
import { navIconClass, navLinkClass } from "./nav-styles";

const ICONS: Record<string, LucideIcon> = {
  "/": House,
  "/blog": Newspaper,
  "/about": Info,
  "/faq": CircleHelp,
  "/contact": Mail,
};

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
      <ul className="flex items-center gap-0.5 rounded-[40px] border border-line bg-surface p-1.5 shadow-[0_1px_2px_rgba(37,37,34,0.04),0_6px_20px_-8px_rgba(23,96,59,0.18)]">
        {links.map((link) => {
          const active = isActive(link.href);
          const Icon = ICONS[link.href];
          return (
            <li key={link.href} data-active={active} className="group/item">
              {link.href === "/calculators" ? (
                calculatorsMenu
              ) : link.href === "#author" ? (
                authorMenu
              ) : (
                <Link href={link.href} aria-current={active ? "page" : undefined} className={navLinkClass}>
                  {Icon && <Icon aria-hidden="true" className={navIconClass} strokeWidth={2} />}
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
