/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [
      "images.ctfassets.net",
      "images.unsplash.com",
      "www.hyperui.dev",
      "downloads.ctfassets.net",
    ],
  },
  i18n: {
    locales: ["en", "hr"],
    defaultLocale: "hr",
    localeDetection: false,
  },
};

module.exports = nextConfig;
