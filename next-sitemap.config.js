/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://saasartist.com",
  outDir: "out",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
};
