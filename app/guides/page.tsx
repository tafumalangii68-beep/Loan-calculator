import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Container } from "@/components/content-blocks";
import { GuideCards } from "@/components/guide-cards";
import { LoanCategoryCards } from "@/components/loan-category-cards";
import { PageImage } from "@/components/page-image";
import { calculatorGuides } from "@/data/calculator-guides";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Loan Calculator Guides: How to Use Each Calculator",
  description:
    "Step-by-step guides to the LoanCalm loan calculators: what to enter, how to read the monthly payment, total interest and amortization schedule, and how to compare loan offers.",
  path: "/guides",
});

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
          <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">Loan calculator guides</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            Step-by-step help for every calculator on the site: what to enter, how to read the results, and how to use
            them to compare loans. Start with the{" "}
            <Link href="/guides/how-to-use-the-loan-calculator" className="link">
              loan calculator guide
            </Link>
            .
          </p>
        </div>
        <PageImage path="/guides" priority sizes="(min-width: 768px) 50vw, 100vw" />
      </div>

      <section aria-labelledby="all-guides" className="mt-12">
        <h2 id="all-guides" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          All guides
        </h2>
        <div className="mt-6">
          <GuideCards headingLevel="h3" posts={calculatorGuides} basePath="/guides" linkLabel="Read guide" />
        </div>
      </section>

      <section aria-labelledby="calculators" className="mt-16">
        <h2 id="calculators" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          Open a calculator
        </h2>
        <div className="mt-6">
          <LoanCategoryCards />
        </div>
      </section>
    </Container>
  );
}
