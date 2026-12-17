/**
 * EverWise — Gatsby configuration
 * Site-wide settings (title, URL, social links, Amazon author page) live in
 * siteMetadata below so you can change them in one place.
 */
const siteUrl = process.env.SITE_URL || "https://www.everwisebooks.com"

module.exports = {
  siteMetadata: {
    title: "EverWise Books",
    titleTemplate: "%s | EverWise by D.Y. Stone",
    description:
      "EverWise is a book series by D.Y. Stone offering practical problem-solving strategies and timeless wisdom for life's challenges.",
    author: "D.Y. Stone",
    siteUrl,
    image: "/images/og-image.png",
    contactEmail: "hello@everwisebooks.com",
    amazonAuthorUrl: "https://www.amazon.com/s?k=EverWise+D.Y.+Stone",
    social: {
      instagram: "https://www.instagram.com/everwisebooks",
      facebook: "https://www.facebook.com/everwisebooks",
      x: "https://x.com/everwisebooks",
      goodreads: "https://www.goodreads.com/search?q=D.Y.+Stone",
    },
    // Endpoint that receives newsletter + contact submissions (see aws/README.md).
    // Set GATSBY_FORMS_ENDPOINT at build time; empty = forms fall back to email.
  },
  // Only used for the GitHub Pages preview (built with --prefix-paths)
  pathPrefix: process.env.PATH_PREFIX || "",
  trailingSlash: "always",
  plugins: [
    {
      resolve: "gatsby-source-filesystem",
      options: { name: "blog", path: `${__dirname}/content/blog` },
    },
    {
      resolve: "gatsby-source-filesystem",
      options: { name: "pages", path: `${__dirname}/content/pages` },
    },
    {
      resolve: "gatsby-source-filesystem",
      options: { name: "data", path: `${__dirname}/src/data` },
    },
    "gatsby-transformer-json",
    "gatsby-transformer-remark",
    {
      resolve: "gatsby-plugin-sitemap",
      options: { excludes: ["/404/", "/404.html", "/dev-404-page/"] },
    },
    {
      resolve: "gatsby-plugin-manifest",
      options: {
        name: "EverWise Books",
        short_name: "EverWise",
        start_url: "/",
        background_color: "#FBF8F2",
        theme_color: "#1B2A41",
        display: "minimal-ui",
        icon: "static/images/icon.png",
      },
    },
  ],
}
