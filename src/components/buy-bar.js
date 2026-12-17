import React from "react"
import { useSiteMetadata } from "../hooks/use-site-metadata"
import { trackAmazonClick } from "../lib/analytics"

/** Sticky "Buy on Amazon" bar shown on phones (most Instagram visitors). */
const BuyBar = () => {
  const { amazonAuthorUrl } = useSiteMetadata()
  return (
    <div className="buy-bar">
      <span><strong>The EverWise Series</strong>Practical wisdom for real life</span>
      <a className="btn btn--gold btn--sm" href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackAmazonClick("series", "mobile-bar")}>
        Shop on Amazon
      </a>
    </div>
  )
}
export default BuyBar
