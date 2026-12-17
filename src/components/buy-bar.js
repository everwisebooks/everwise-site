import React from "react"
import ShopButton from "./shop-button"

/** Sticky buy bar shown on phones (most Instagram visitors). */
const BuyBar = () => (
  <div className="buy-bar">
    <span><strong>EverWise by D.Y. Stone</strong>Practical wisdom for real life</span>
    <ShopButton className="btn btn--gold btn--sm" location="mobile-bar" />
  </div>
)
export default BuyBar
