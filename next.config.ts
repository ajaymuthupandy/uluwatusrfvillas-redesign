import type { NextConfig } from "next";
import news from "./src/content/generated/news.json";
import { villas } from "./src/content/generated/villas.json";

// Keep every old WordPress URL working.
const villaRedirects = villas.map((v) => ({ source: `/${v.wpSlug}`, destination: `/villas/${v.slug}`, permanent: true }));
const newsRedirects = news
  .filter((n) => n.wpPath)
  .map((n) => ({ source: n.wpPath!.replace(/\/$/, ""), destination: `/news/${n.slug}`, permanent: true }));

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
    qualities: [75, 90],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      ...villaRedirects,
      ...newsRedirects,
      { source: "/ocean-view-7-new", destination: "/villas/ocean-view-7", permanent: true },
      { source: "/ocean-view-7-main", destination: "/villas/ocean-view-7", permanent: true },
      { source: "/ocean-view-7-gladek", destination: "/villas/ocean-view-7", permanent: true },
    ];
  },
};

export default nextConfig;
