import Link from "next/link";
import { calculatorNav, mainNav, siteConfig } from "@/lib/site-config";
import { buildSearchIndex } from "@/lib/search-index";
import { guides } from "@/data/guides";
import { countries } from "@/data/countries";
import { loanTypes } from "@/data/loan-types";
import { BlogMenu } from "./blog-menu";
import { CalculatorsMenu } from "./calculators-menu";
import { HeaderNav } from "./header-nav";
import { MobileNav } from "./mobile-nav";
import { Logo } from "./logo";
import { SiteSearch } from "./site-search";
import { ThemeToggle } from "./theme-toggle";

const labelFor = (href: string, fallback: string) => mainNav.find((l) => l.href === href)?.label ?? fallback;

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
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="rounded-md" aria-label={`${siteConfig.name} — home`}>
          <Logo />
        </Link>

        <HeaderNav
          links={mainNav}
          calculatorsMenu={<CalculatorsMenu label={labelFor("/calculators", "Calculators")} />}
          blogMenu={<BlogMenu label={labelFor("/blog", "Blog")} />}
          calculatorPaths={calculatorPaths}
        />

        <div className="flex items-center gap-1.5">
          <SiteSearch index={searchIndex} />
          <ThemeToggle />
          <MobileNav
            links={mainNav}
            calculators={calculatorNav}
            blogPosts={guides.map((g) => ({ href: `/blog/${g.slug}`, label: g.title }))}
          />
        </div>
      </div>
    </header>
  );
}
