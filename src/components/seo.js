import React from "react"
import { withPrefix } from "gatsby"
import { useSiteMetadata } from "../hooks/use-site-metadata"

/**
 * SEO for the Gatsby Head API: title, description, canonical URL,
 * Open Graph / Twitter cards and optional JSON-LD structured data.
 */
const Seo = ({ title, description, pathname = "/", image, type = "website", jsonLd, noindex, children }) => {
  const meta = useSiteMetadata()
  const url = `${meta.siteUrl}${pathname}`
  const img = `${meta.siteUrl}${image || meta.image}`
  const fullTitle = title ? meta.titleTemplate.replace("%s", title) : `${meta.title} | Practical Wisdom for Life's Challenges`
  const desc = description || meta.description
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: meta.title,
      url: meta.siteUrl,
      publisher: { "@type": "Person", name: meta.author },
    },
    ...(Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []),
  ]
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      {(noindex || process.env.GATSBY_PREVIEW === "true") && <meta name="robots" content="noindex" />}
      <meta property="og:site_name" content={meta.title} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
      <meta name="theme-color" content="#13233a" />
      <link rel="icon" type="image/svg+xml" href={withPrefix("/images/everwise-mark.svg")} />
      <script type="application/ld+json">{JSON.stringify(ld)}</script>
      {children}
    </>
  )
}
export default Seo
