import React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageHero from "../components/page-hero"
import { useSiteMetadata } from "../hooks/use-site-metadata"

const PrivacyPage = () => {
  const { contactEmail } = useSiteMetadata()
  return (
    <Layout buyBar={false}>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="section">
        <div className="container narrow prose">
          <p><em>Last updated: December 2026</em></p>
          <p>This policy explains what information www.everwisebooks.com collects and how it is used.</p>
          <h2>Information you give us</h2>
          <p>When you join the newsletter we collect your email address and, if you provide it, your first name. When you use the contact form we collect your name, email address and message. We use this information only to send the newsletter you asked for and to reply to you.</p>
          <h2>How it is stored</h2>
          <p>Submissions are stored securely with Amazon Web Services (AWS). We never sell or rent your information.</p>
          <h2>Unsubscribing and deletion</h2>
          <p>Every newsletter email includes an unsubscribe link. To have your information deleted, email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
          <h2>Links to Amazon and other sites</h2>
          <p>This site links to Amazon and social media sites. Those sites have their own privacy policies, which apply when you visit them.</p>
          <h2>Cookies and analytics</h2>
          <p>This site does not set advertising cookies. If basic visitor analytics are enabled, they are used only to understand which pages are helpful.</p>
          <h2>Contact</h2>
          <p>Questions about this policy? Email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
        </div>
      </section>
    </Layout>
  )
}
export default PrivacyPage
export const Head = () => <Seo title="Privacy Policy" pathname="/privacy/" />
