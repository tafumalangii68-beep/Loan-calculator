import Link from "next/link";
import { calculatorNav, mainNav, siteConfig } from "@/lib/site-config";
import { buildSearchIndex } from "@/lib/search-index";
import { countries } from "@/data/countries";
import { loanTypes } from "@/data/loan-types";
import { emmaCarter } from "@/data/authors";
import { AuthorMenu } from "./author-menu";
import { CalculatorsMenu } from "./calculators-menu";
import { HeaderNav } from "./header-nav";
import { MobileNav } from "./mobile-nav";
import { Logo } from "./logo";
import { SiteSearch } from "./site-search";
import { ThemeToggle } from "./theme-toggle";

/** Pages that highlight "Calculators" in the header */
const calculatorPaths = [
  ...loanTypes.map((p) => `/${p.slug}`),
  "/countries",
  ...countries.map((c) => `/${c.slug}`),
];

export function SiteHeader() {
  const searchIndex = buildSearchIndex();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl lg:h-[88px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="rounded-md transition-[transform,opacity] duration-300 ease-out hover:opacity-90 motion-safe:hover:scale-[1.03]"
          aria-label={`${siteConfig.name} — home`}>
          <Logo className="h-11 sm:h-12" />
        </Link>

        <HeaderNav
          links={mainNav}
          calculatorsMenu={
            <CalculatorsMenu label={mainNav.find((l) => l.href === "/calculators")?.label ?? "Calculators"} />
          }
          authorMenu={<AuthorMenu author={emmaCarter} label={mainNav.find((l) => l.href === "#author")?.label ?? "Author"} />}
          calculatorPaths={calculatorPaths}
        />

        <div className="flex items-center gap-2">
          <SiteSearch index={searchIndex} />
          <ThemeToggle />
          <MobileNav links={mainNav} calculators={calculatorNav} author={emmaCarter} />
        </div>
      </div>
    </header>
  );
}
