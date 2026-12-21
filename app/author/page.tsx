import Link from "next/link";
import { AuthorProfile } from "@/components/author-profile";
import { JsonLd } from "@/components/json-ld";
import { emmaCarter } from "@/data/authors";
import { SimplePage } from "@/components/simple-page";
import { guides } from "@/data/guides";
import { calculatorGuides } from "@/data/calculator-guides";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const title = `${siteConfig.name} Editorial Team`;

export const metadata = buildMetadata({
  title: `Author: ${title}`,
  description: `Who writes the ${siteConfig.name} loan guides and calculators, how worked examples are checked, which sources we rely on and how to report a correction.`,
  path: "/author",
});

export default function AuthorPage() {
  return (
    <>
      <SimplePage
        title={title}
        path="/author"
        intro={`Every calculator and guide on ${siteConfig.name} is written and maintained by the ${siteConfig.name} editorial team.`}
        related
      >
        <section aria-labelledby="writer">
          <h2 id="writer">Meet our writer</h2>
          <AuthorProfile author={emmaCarter} />
        </section>

        <section aria-labelledby="who">
          <h2 id="who">Who we are</h2>
          <p>
            We are the team behind {siteConfig.name}. We build the calculators and write the articles that explain
            them, so the text and the tools always describe the same math. We are not a lender, broker or financial
            adviser, and nothing we publish is personalized advice. See our <Link href="/disclaimer">disclaimer</Link>.
          </p>
        </section>

        <section aria-labelledby="what">
          <h2 id="what">What we write about</h2>
          <ul>
            <li>
              <strong>Loan basics:</strong> amortization, APR versus interest rate, and how extra payments cut interest.
            </li>
            <li>
              <strong>Borrowing in Europe:</strong> local names for the APR, fixed versus variable rates and Euribor,
              annuity versus linear repayment, and buying a home abroad.
            </li>
            <li>
              <strong>Calculator guides:</strong> step-by-step help with each calculator and with comparing loan
              offers.
            </li>
            <li>
              <strong>Calculator pages:</strong> mortgage, auto, personal and student loans, plus calculators for
              European countries in the local currency.
            </li>
          </ul>
          <p>
            See our step-by-step <Link href="/guides">calculator guides</Link>.
          </p>
        </section>

        <section aria-labelledby="how">
          <h2 id="how">How we check our work</h2>
          <ul>
            <li>
              Worked examples in the articles are computed with the same code as the calculators, so the numbers in the
              text always match what the tools show.
            </li>
            <li>The calculations are tested against published worked examples.</li>
            <li>
              Factual and regulatory points link to primary sources, such as the Consumer Financial Protection Bureau,
              Federal Student Aid, EU consumer credit directives, the European Central Bank and national financial
              regulators.
            </li>
            <li>Each article shows the date it was last updated.</li>
          </ul>
        </section>

        <section aria-labelledby="corrections">
          <h2 id="corrections">Corrections</h2>
          <p>
            If you spot an error or an out-of-date figure, please <Link href="/contact">contact us</Link>. We review
            every report and update the page when a correction is needed.
          </p>
        </section>
      </SimplePage>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: absoluteUrl("/author"),
          mainEntity: {
            "@type": "Organization",
            "@id": `${siteConfig.url}/#organization`,
            name: siteConfig.name,
            url: siteConfig.url,
          },
          hasPart: [
            ...guides.map((g) => ({ "@type": "Article", headline: g.title, url: absoluteUrl(`/blog/${g.slug}`) })),
            ...calculatorGuides.map((g) => ({
              "@type": "Article",
              headline: g.title,
              url: absoluteUrl(`/guides/${g.slug}`),
            })),
          ],
        }}
      />
    </>
  );
}
