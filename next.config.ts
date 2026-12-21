import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      // The mortgage page moved; keep old links and any indexed URL working.
      { source: "/mortgage-calculator", destination: "/mortgage-loan-calculator", permanent: true },
      // Articles used to live at /guides/<slug>; keep old links and any indexed URL
      // working. /guides itself is now the topic hub, so it is not redirected.
      { source: "/guides/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
