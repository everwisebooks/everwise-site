import { graphql, useStaticQuery } from "gatsby"

export const useBooks = () => {
  const data = useStaticQuery(graphql`
    query AllBooks {
      allBooksJson(sort: { number: ASC }) {
        nodes {
          slug number status title subtitle tagline focus short description
          highlights idealFor amazonUrl cover formats expected featured
        }
      }
    }
  `)
  const all = data.allBooksJson.nodes
  return {
    all,
    available: all.filter((b) => b.status === "available"),
    upcoming: all.filter((b) => b.status === "upcoming"),
  }
}
