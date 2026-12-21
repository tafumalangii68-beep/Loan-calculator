import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Container } from "@/components/content-blocks";
import { GuideCards } from "@/components/guide-cards";
import { LoanCategoryCards } from "@/components/loan-category-cards";
import { PageImage } from "@/components/page-image";
import { guides } from "@/data/guides";
import { europeGuides } from "@/data/guides-europe";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Loan Guides by Topic",
  description:
    "LoanCalm loan guides grouped by topic: loan basics like amortization, APR and extra payments, and borrowing in Europe, from Euribor to annuity repayment and getting a mortgage in Germany.",
  path: "/guides",
});

const europeSlugs = new Set(europeGuides.map((g) => g.slug));

/** The blog lists articles by date; this page groups the same articles by topic. */
const topics = [
  {
    id: "loan-basics",
    title: "Loan basics",
    intro: "How any fixed-rate loan works: what you pay each month, what it costs in total and how to pay it off faster.",
    slugs: guides.filter((g) => !europeSlugs.has(g.slug)).map((g) => g.slug),
  },
  {
    id: "borrowing-in-europe",
    title: "Borrowing in Europe",
    intro: "Rates, repayment styles and local terms you meet when you borrow in a European country.",
    slugs: [...europeSlugs],
  },
];

export default function GuidesPage() {
  return (
    <Container className="pt-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ]}
      />
      <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">Loan guides by topic</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            Plain-English guides grouped by subject, so you can find what you need. For the newest articles first, see
            the{" "}
            <Link href="/blog" className="link">
              blog
            </Link>
            .
          </p>
        </div>
        <PageImage path="/guides" priority sizes="(min-width: 768px) 50vw, 100vw" />
      </div>

      {topics.map((topic) => (
        <section key={topic.id} aria-labelledby={topic.id} className="mt-12">
          <h2 id={topic.id} className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            {topic.title}
          </h2>
          <p className="mt-2 max-w-2xl text-muted">{topic.intro}</p>
          <div className="mt-6">
            <GuideCards headingLevel="h3" slugs={topic.slugs} />
          </div>
        </section>
      ))}

      <section aria-labelledby="calculators" className="mt-16">
        <h2 id="calculators" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          Put it into practice
        </h2>
        <div className="mt-6">
          <LoanCategoryCards />
        </div>
      </section>
    </Container>
  );
}
