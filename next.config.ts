import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
      },
      {
        protocol: "https",
        hostname: "downloads.ctfassets.net",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/admin",
        destination: "https://app.contentful.com",
        permanent: false,
      },
      {
        source: "/webmail",
        destination: "https://kreso.org:2096/",
        permanent: false,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
