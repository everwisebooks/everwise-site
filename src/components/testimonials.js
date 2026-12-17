import React from "react"
import { graphql, useStaticQuery } from "gatsby"

/**
 * Reader reviews from src/data/testimonials.json.
 * Entries marked "sample": true are placeholders: they show in development
 * only and are left out of the production build, so the live site never
 * shows reviews that aren't real. Remove "sample" once you paste real reviews.
 */
const Testimonials = () => {
  const data = useStaticQuery(graphql`
    query Testimonials {
      allTestimonialsJson { nodes { id quote name detail book rating sample } }
    }
  `)
  const isDev = process.env.NODE_ENV !== "production"
  const items = data.allTestimonialsJson.nodes.filter((t) => isDev || !t.sample)
  if (!items.length) return null
  return (
    <section className="section section--navy" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Reader Reviews</span>
          <h2 id="reviews-title">What readers are saying</h2>
        </div>
        <div className="testimonials">
          {items.map((t) => (
            <figure className="testimonial" key={t.id}>
              <div className="testimonial__stars" aria-label={`${t.rating} out of 5 stars`}>{"★".repeat(t.rating || 5)}</div>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                {t.detail}{t.book ? ` · on ${t.book}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Testimonials
