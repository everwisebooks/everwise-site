import React, { useEffect } from "react"
import Header from "./header"
import Footer from "./footer"
import BuyBar from "./buy-bar"

const Layout = ({ children, buyBar = true }) => {
  useEffect(() => {
    document.body.classList.toggle("has-buy-bar", buyBar)
  }, [buyBar])
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      {buyBar && <BuyBar />}
    </>
  )
}
export default Layout
