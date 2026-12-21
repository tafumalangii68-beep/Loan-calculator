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
  /**
   * Social profiles shown as icons in the footer. Paste the full profile URL to
   * show an icon; leave it null to hide it. Only link accounts you own.
   */
  social: {
    youtube: null as string | null,
    pinterest: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
    linkedin: null as string | null,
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
];

/**
 * Header menu, in order. Two entries have no page of their own: `/calculators`
 * is the "Calculators" dropdown built from `calculatorNav`, and `#author` shows
 * the author box on hover and opens the author profile popup.
 */
export const mainNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/calculators", label: "Calculators" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact", mobileLabel: "Contact us" },
  { href: "#author", label: "Author" },
];

/** Footer link columns. "Cookie settings" is added to About as a button by the footer. */
export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Calculators",
    links: [
      { href: "/", label: "Loan Calculator" },
      { href: "/mortgage-loan-calculator", label: "Mortgage Loan Calculator" },
      { href: "/auto-loan-calculator", label: "Auto Loan Calculator" },
      { href: "/personal-loan-calculator", label: "Personal Loan Calculator" },
      { href: "/student-loan-calculator", label: "Student Loan Calculator" },
      { href: "/countries", label: "European Countries" },
    ],
  },
  {
    heading: "Blog",
    links: [
      { href: "/blog", label: "All Articles" },
      { href: "/blog/how-loan-amortization-works", label: "How Loan Interest Works" },
      { href: "/blog/apr-vs-interest-rate", label: "APR vs. Interest Rate" },
      { href: "/blog/extra-loan-payments", label: "Paying Off a Loan Early" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    heading: "About",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
      { href: "/disclaimer", label: "Disclaimer" },
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-and-conditions", label: "Terms and Conditions" },
    ],
  },
];

export function absoluteUrl(path = "/"): string {
  if (path === "/") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
