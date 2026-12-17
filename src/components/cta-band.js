import React from "react"
import { useSiteMetadata } from "../hooks/use-site-metadata"
import { trackAmazonClick } from "../lib/analytics"

const CtaBand = ({ title = "Ready to face life's challenges with wisdom?", text = "Available on Amazon in Kindle and paperback." }) => {
  const { amazonAuthorUrl } = useSiteMetadata()
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <a className="btn btn--navy" href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackAmazonClick("series", "cta-band")}>
          Get it on Amazon
        </a>
      </div>
    </section>
  )
}
export default CtaBand
