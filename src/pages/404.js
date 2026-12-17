import React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"

const NotFoundPage = () => (
  <Layout>
    <section className="section center">
      <div className="container narrow">
        <span className="eyebrow">Page not found</span>
        <h1>Even the wise take a wrong turn.</h1>
        <p className="lead">The page you're looking for doesn't exist or has moved.</p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link className="btn btn--gold" to="/">Back to home</Link>
          <Link className="btn btn--outline" to="/books/">Browse the books</Link>
        </div>
      </div>
    </section>
  </Layout>
)
export default NotFoundPage
export const Head = () => <Seo title="Page not found" noindex />
