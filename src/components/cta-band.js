import React from "react"
import ShopButton from "./shop-button"

const CtaBand = ({ title = "Ready to face life's challenges with wisdom?", text = "Available on Amazon in Kindle and paperback." }) => (
  <section className="cta-band">
    <div className="container cta-band__inner">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <ShopButton className="btn btn--navy" location="cta-band" />
    </div>
  </section>
)
export default CtaBand
