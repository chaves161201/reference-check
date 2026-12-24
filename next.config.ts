import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Em produção, qualquer endereço de deploy (trustworkoficial-xxxx.vercel.app) vai pro endereço oficial.
  // O login do LinkedIn só aceita o endereço oficial, e o cookie de login precisa nascer nele.
  async redirects() {
    if (process.env.VERCEL_ENV !== "production") return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "trustworkoficial-(?<deploy>.+)\\.vercel\\.app" }],
        destination: "https://trustworkoficial.vercel.app/:path*",
        permanent: false,
      },
    ];
  },
  partialPrefetching: true,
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
