import React from "react"
import { graphql, Link, withPrefix } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageHero from "../components/page-hero"
import CtaBand from "../components/cta-band"
import NewsletterSection from "../components/newsletter-section"
import SocialLinks from "../components/social-links"

/**
 * Text for this page lives in content/pages/about.md and content/pages/story.md
 * so it can be edited without touching code.
 */
const AboutPage = ({ data }) => {
  const { bio, story } = data
  return (
    <Layout>
      <PageHero eyebrow="About the Author" title="Meet D.Y. Stone">
        The writer behind EverWise, on a mission to make wisdom practical.
      </PageHero>

      <section className="section">
        <div className="container about-grid">
          <div className="headshot">
            <img
              src={withPrefix(bio.frontmatter.photo || "/images/author-placeholder.svg")}
              alt="Portrait of author D.Y. Stone"
              width="600"
              height="720"
            />
          </div>
          <div>
            <div className="prose" dangerouslySetInnerHTML={{ __html: bio.html }} />
            <SocialLinks />
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="story-title">
        <div className="container narrow">
          <span className="eyebrow">The Story Behind EverWise</span>
          <h2 id="story-title">{story.frontmatter.title}</h2>
          <div className="prose" dangerouslySetInnerHTML={{ __html: story.html }} />
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link className="btn btn--gold" to="/books/">Explore the series</Link>
            <Link className="btn btn--outline" to="/contact/">Invite D.Y. to speak</Link>
          </div>
        </div>
      </section>

      <NewsletterSection source="about" />
      <CtaBand />
    </Layout>
  )
}

export const query = graphql`
  query AboutPage {
    bio: markdownRemark(fields: { collection: { eq: "pages" }, slug: { eq: "/about/" } }) {
      html
      frontmatter { title photo description }
    }
    story: markdownRemark(fields: { collection: { eq: "pages" }, slug: { eq: "/story/" } }) {
      html
      frontmatter { title }
    }
  }
`
export default AboutPage

export const Head = () => (
  <Seo
    title="About D.Y. Stone"
    pathname="/about/"
    description="Meet D.Y. Stone, author of the EverWise book series, and discover the story and mission behind books that turn timeless wisdom into practical strategies."
    jsonLd={{
      "@context": "https://schema.org",
      "@type": "Person",
      name: "D.Y. Stone",
      jobTitle: "Author",
      url: "https://www.everwisebooks.com/about/",
    }}
  />
)
