import { graphql, useStaticQuery } from "gatsby"

export const useSiteMetadata = () => {
  const data = useStaticQuery(graphql`
    query SiteMetadata {
      site {
        siteMetadata {
          title
          titleTemplate
          description
          author
          siteUrl
          image
          contactEmail
          amazonAuthorUrl
          social { instagram facebook x goodreads }
        }
      }
    }
  `)
  return data.site.siteMetadata
}
