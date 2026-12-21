import type { NextConfig } from "next";

/** Blog articles that were published under /guides/ before the blog moved to /blog/. */
const MOVED_BLOG_SLUGS = [
  "how-loan-amortization-works",
  "apr-vs-interest-rate",
  "extra-loan-payments",
  "mortgage-in-germany-as-a-foreigner",
  "apr-names-in-europe",
  "fixed-vs-variable-rates-europe",
  "annuity-vs-linear-repayment",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      // The author page was replaced by the Author popup in the header.
      { source: "/author", destination: "/about", permanent: true },
      // The mortgage page moved; keep old links and any indexed URL working.
      { source: "/mortgage-calculator", destination: "/mortgage-loan-calculator", permanent: true },
      // Blog articles used to live at /guides/<slug>; keep old links and any indexed
      // URL working. Only these slugs move: /guides/<slug> now also hosts the
      // calculator guides, which must not be redirected.
      {
        source: `/guides/:slug(${MOVED_BLOG_SLUGS.join("|")})`,
        destination: "/blog/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
