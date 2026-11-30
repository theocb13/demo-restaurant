import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Site d'une page : le CSS (Tailwind) est inliné dans le HTML pour supprimer la requête bloquante.
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Photos servies directement par le CDN d'Unsplash (voir src/lib/unsplash-loader.ts).
    loader: "custom",
    loaderFile: "./src/lib/unsplash-loader.ts",
  },
};

export default nextConfig;
