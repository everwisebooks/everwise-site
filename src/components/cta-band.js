import React from "react"
import { useSiteMetadata } from "../hooks/use-site-metadata"
import { trackAmazonClick } from "../lib/analytics"

const CtaBand = ({ title = "Ready to face life's challenges with wisdom?", text = "The EverWise series is available in paperback and Kindle on Amazon." }) => {
  const { amazonAuthorUrl } = useSiteMetadata()
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <a className="btn btn--navy" href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackAmazonClick("series", "cta-band")}>
          Shop the series on Amazon
        </a>
      </div>
    </section>
  )
}
export default CtaBand
