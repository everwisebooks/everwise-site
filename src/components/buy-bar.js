import React from "react"
import { useSiteMetadata } from "../hooks/use-site-metadata"
import { trackAmazonClick } from "../lib/analytics"

/** Sticky "Buy on Amazon" bar shown on phones (most Instagram visitors). */
const BuyBar = () => {
  const { amazonAuthorUrl } = useSiteMetadata()
  return (
    <div className="buy-bar">
      <span><strong>EverWise by D.Y. Stone</strong>Practical wisdom for real life</span>
      <a className="btn btn--gold btn--sm" href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackAmazonClick("series", "mobile-bar")}>
        Get it on Amazon
      </a>
    </div>
  )
}
export default BuyBar
