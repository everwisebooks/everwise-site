import React from "react"
import { Link } from "gatsby"

/** Sticky bar shown on phones (most Instagram visitors), leading to the books. */
const BuyBar = () => (
  <div className="buy-bar">
    <span><strong>EverWise by D.Y. Stone</strong>Practical wisdom for real life</span>
    <Link className="btn btn--gold btn--sm" to="/books/">See the books</Link>
  </div>
)
export default BuyBar
