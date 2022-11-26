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

module.exports = nextConfig;
