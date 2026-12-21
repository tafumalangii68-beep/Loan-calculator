/**
 * Public site configuration. Edit this file — there are no environment
 * variables in this project.
 *
 * BEFORE LAUNCH:
 *   1. Replace `url` with your real domain (no trailing slash).
 *   2. Set `contactEmail` to a real, monitored address.
 *   3. Review `legal.governingLaw` and the legal pages with a qualified adviser.
 */

export const siteConfig = {
  name: "LoanCalm",
  /** Canonical origin used for canonical URLs, the sitemap and structured data. */
  url: "https://www.loancalculator.pro",
  tagline: "Loan Calculator & Planning",
  description:
    "LoanCalm is a free loan calculator that shows your monthly payment, total interest and a month-by-month amortization schedule. Runs entirely in your browser — no sign-up.",
  locale: "en_US",
  // Plain "en": the site serves English readers in the US and across Europe.
  language: "en",
  country: "United States",
  /** Set to a real address before launch, e.g. "hello@yourdomain.com". */
  contactEmail: "worldwebsites906@gmail.com" as string | null,
  /**
   * Where the contact form posts. FormSubmit (formsubmit.co) relays the
   * message to `contactEmail`. The first submission sends an activation email
   * to that inbox; messages are delivered once the link in it is clicked.
   */
  contactFormEndpoint: "https://formsubmit.co/ajax/worldwebsites906@gmail.com" as string | null,
  /** Date the current versions of the legal pages took effect (ISO format). */
  legalUpdated: "2026-11-18",
  legal: {
    /** Jurisdiction for the Terms. Confirm with a qualified adviser before launch. */
    governingLaw: null as string | null,
  },
  /**
   * Optional third-party services. The site ships with none. If you add one,
   * set it here, load it through components/optional-scripts.tsx (which waits
   * for consent) and update the Privacy and Cookie policies.
   */
  optionalServices: {
    analytics: null as { name: string; src: string } | null,
    marketing: null as { name: string; src: string } | null,
  },
} as const;

export interface NavLink {
  href: string;
  label: string;
  /** Longer label for the mobile menu, where there is room */
  mobileLabel?: string;
  /** One-line summary shown under the label in dropdown menus */
  description?: string;
}

/** Links in the header's "Calculators" dropdown, desktop and mobile. */
export const calculatorNav: NavLink[] = [
  {
    href: "/mortgage-loan-calculator",
    label: "Mortgage loan calculator",
    description: "Monthly home loan payment, total interest and amortization",
  },
  {
    href: "/auto-loan-calculator",
    label: "Auto loan calculator",
    description: "Car loan payment by term, rate and loan amount",
  },
  {
    href: "/personal-loan-calculator",
    label: "Personal loan calculator",
    description: "Fixed monthly payment and total cost of a personal loan",
  },
  {
    href: "/student-loan-calculator",
    label: "Student loan calculator",
    description: "Student loan repayment and the effect of extra payments",
  },
  {
    href: "/countries",
    label: "Loan calculators by country",
    description: "Loan and mortgage calculators for 47 European countries",
  },
];

/**
 * Header menu, in order. The `/calculators` entry has no page of its own: it is
 * the "Calculators" dropdown built from `calculatorNav`.
 */
export const mainNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/calculators", label: "Calculators" },
  { href: "/blog", label: "Blog", mobileLabel: "Blog: all articles" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact", mobileLabel: "Contact us" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Calculators",
    links: [
      { href: "/", label: "Loan calculator" },
      { href: "/mortgage-loan-calculator", label: "Mortgage loan calculator" },
      { href: "/auto-loan-calculator", label: "Auto loan calculator" },
      { href: "/personal-loan-calculator", label: "Personal loan calculator" },
      { href: "/student-loan-calculator", label: "Student loan calculator" },
      { href: "/countries", label: "European countries" },
    ],
  },
  {
    heading: "Blog",
    links: [
      { href: "/blog", label: "All articles" },
      { href: "/blog/how-loan-amortization-works", label: "How amortization works" },
      { href: "/blog/apr-vs-interest-rate", label: "APR vs. interest rate" },
      { href: "/blog/extra-loan-payments", label: "Paying extra on a loan" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    heading: "About",
    links: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
      { href: "/disclaimer", label: "Disclaimer" },
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "/terms-and-conditions", label: "Terms and conditions" },
      { href: "/cookie-policy", label: "Cookie policy" },
    ],
  },
];

export function absoluteUrl(path = "/"): string {
  if (path === "/") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
