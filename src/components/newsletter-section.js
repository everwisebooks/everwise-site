import React from "react"
import NewsletterForm from "./newsletter-form"

const NewsletterSection = ({ source = "home" }) => (
  <section className="section" id="newsletter" aria-labelledby="newsletter-title">
    <div className="container">
      <div className="newsletter">
        <div>
          <span className="eyebrow">The EverWise Letter</span>
          <h2 id="newsletter-title">Wisdom you can use, every week</h2>
          <ul className="newsletter__perks">
            <li>One practical strategy for a real-life challenge</li>
            <li>First look at new books, covers and launch offers</li>
            <li>Free printable worksheets from the EverWise series</li>
          </ul>
        </div>
        <NewsletterForm source={source} buttonLabel="Join free" />
      </div>
    </div>
  </section>
)
export default NewsletterSection
