import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Public Formspree waitlist endpoint (overridable via env / Vercel).
  env: {
    NEXT_PUBLIC_FORM_ENDPOINT:
      process.env.NEXT_PUBLIC_FORM_ENDPOINT ??
      "https://formspree.io/f/mdezgwgo",
  },
  // Static export does not support Cache Components / Partial Prefetching yet.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
