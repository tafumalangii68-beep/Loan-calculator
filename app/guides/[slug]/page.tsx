import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Article, Container, Sections, SourceList, slugify } from "@/components/content-blocks";
import { GuideCards } from "@/components/guide-cards";
import { JsonLd } from "@/components/json-ld";
import { LoanCategoryCards } from "@/components/loan-category-cards";
import { TableOfContents } from "@/components/table-of-contents";
import { calculatorGuides, getCalculatorGuide } from "@/data/calculator-guides";
import { getLoanType } from "@/data/loan-types";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return calculatorGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getCalculatorGuide(slug);
  if (!guide) return {};
  return buildMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
    type: "article",
  });
}

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

const calculatorName = (href: string) => (href === "/" ? "Loan calculator" : (getLoanType(href.slice(1))?.h1 ?? href));

export default async function CalculatorGuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getCalculatorGuide(slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;

  return (
    <Container className="pt-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.metaDescription,
          datePublished: guide.published,
          dateModified: guide.updated,
          mainEntityOfPage: absoluteUrl(path),
          inLanguage: siteConfig.language,
          author: { "@type": "Organization", name: siteConfig.name, url: absoluteUrl("/author") },
          publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        }}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path },
        ]}
      />
      <article className="mt-6">
        <header className="mx-auto max-w-3xl">
          <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">{guide.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{guide.intro}</p>
          <p className="mt-4 text-sm text-muted">
            By the{" "}
            <Link href="/author" className="link">
              {siteConfig.name} team
            </Link>{" "}
            · Updated <time dateTime={guide.updated}>{dateFormat.format(new Date(guide.updated))}</time>
          </p>
        </header>
        <Article>
          <div className="mt-10">
            <TableOfContents
              items={[
                ...guide.sections.map((s) => ({ id: slugify(s.heading), label: s.heading })),
                { id: "try-it", label: "Open the calculator" },
                { id: "sources", label: "Sources and further reading" },
              ]}
            />
          </div>
          <Sections sections={guide.sections} currentPath={path} />

          <section aria-labelledby="try-it">
            <h2 id="try-it">Open the calculator</h2>
            <ul>
              {guide.relatedCalculators.map((href) => (
                <li key={href}>
                  <Link href={href}>{calculatorName(href)}</Link>
                </li>
              ))}
            </ul>
          </section>

          <SourceList sources={guide.sources} />
        </Article>
      </article>

      <section aria-labelledby="more-guides" className="mt-16">
        <h2 id="more-guides" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          More guides
        </h2>
        <div className="mt-6">
          <GuideCards exclude={guide.slug} posts={calculatorGuides} basePath="/guides" linkLabel="Read guide" />
        </div>
      </section>

      <section aria-labelledby="calculators" className="mt-16">
        <h2 id="calculators" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          Loan calculators
        </h2>
        <div className="mt-6">
          <LoanCategoryCards />
        </div>
      </section>
    </Container>
  );
}
