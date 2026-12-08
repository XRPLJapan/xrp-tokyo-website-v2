import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
    ],
  },
  // 2026 のプログラムは /2026 に統合した
  async redirects() {
    return [
      { source: "/agenda", destination: "/2026#program", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/ogp.jpg",
        headers: [{ key: "Content-Type", value: "image/jpeg" }],
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
export default withNextIntl(nextConfig);
