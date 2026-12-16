/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://tinktank.hr",
  generateRobotsTxt: true,
  alternateRefs: [
    {
      href: process.env.SITE_URL || "https://tinktank.hr",
      hreflang: "hr",
    },
    {
      href: `${process.env.SITE_URL || "https://tinktank.hr"}/en`,
      hreflang: "en",
    },
  ],
};
