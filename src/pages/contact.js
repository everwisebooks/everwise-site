import React, { useState } from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageHero from "../components/page-hero"
import SocialLinks from "../components/social-links"
import { useSiteMetadata } from "../hooks/use-site-metadata"
import { submitForm, isEmail } from "../lib/forms"
import { IconMail, IconClock, IconBook } from "../components/icons"

const faqs = [
  { q: "Where can I buy the EverWise books?", a: "All available EverWise books can be bought on Amazon in paperback and Kindle. Use any \"Get it on Amazon\" button on this site to go straight to the right listing." },
  { q: "Do I need to read the books in order?", a: "No. Each book focuses on one challenge and stands on its own. Start with whichever one fits what you're facing right now." },
  { q: "Can I order copies for a group, class or book club?", a: "Yes. Choose \"Bulk orders\" in the contact form and tell us how many copies you need and when." },
  { q: "Is D.Y. Stone available for interviews, podcasts or events?", a: "Yes. Choose \"Media & speaking\" in the form with a few details about your audience, format and dates." },
]

const ContactPage = () => {
  const { contactEmail } = useSiteMetadata()
  const [form, setForm] = useState({ name: "", email: "", topic: "Question about the books", message: "" })
  const [status, setStatus] = useState("idle")
  const [error, setError] = useState("")
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (e.target.website.value) return // honeypot
    if (!form.name.trim() || !isEmail(form.email) || form.message.trim().length < 10) {
      setStatus("error"); setError("Please add your name, a valid email and a message (at least 10 characters)."); return
    }
    setStatus("loading")
    try {
      await submitForm("contact", form)
      setStatus("ok"); setForm({ name: "", email: "", topic: form.topic, message: "" })
    } catch (err) {
      if (err.message === "NO_ENDPOINT") {
        // No backend configured yet: open the visitor's email app instead.
        const body = `${form.message}\n\n— ${form.name} (${form.email})`
        window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(`[EverWise] ${form.topic}`)}&body=${encodeURIComponent(body)}`
        setStatus("idle")
      } else {
        setStatus("error"); setError(`Sorry, your message didn't send. Please try again or email ${contactEmail}.`)
      }
    }
  }

  return (
    <Layout>
      <PageHero eyebrow="Contact" title="Let's talk">
        Questions about the books, feedback, media requests or collaboration ideas: D.Y. Stone would love to hear from you.
      </PageHero>
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card">
            <h2 style={{ fontSize: "1.7rem" }}>Send a message</h2>
            {status === "ok" ? (
              <div className="alert alert--ok" role="status">
                Thank you! Your message has been sent. You'll usually hear back within 2–3 business days.
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="c-name">Your name</label>
                    <input id="c-name" value={form.name} onChange={update("name")} autoComplete="name" required />
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">Email address</label>
                    <input id="c-email" type="email" value={form.email} onChange={update("email")} autoComplete="email" required />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="c-topic">What's this about?</label>
                  <select id="c-topic" value={form.topic} onChange={update("topic")}>
                    <option>Question about the books</option>
                    <option>Reader feedback</option>
                    <option>Media &amp; speaking</option>
                    <option>Collaboration or partnership</option>
                    <option>Bulk orders</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="c-message">Message</label>
                  <textarea id="c-message" value={form.message} onChange={update("message")} required />
                </div>
                <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <button className="btn btn--gold" type="submit" disabled={status === "loading"}>
                  {status === "loading" ? "Sending…" : "Send message"}
                </button>
                <div aria-live="polite">{status === "error" && <div className="alert alert--err">{error}</div>}</div>
              </form>
            )}
          </div>
          <div>
            <ul className="info-list">
              <li><IconMail /><div><strong>Email</strong><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div></li>
              <li><IconClock /><div><strong>Response time</strong>Usually within 2–3 business days</div></li>
              <li><IconBook /><div><strong>Media, speaking &amp; bulk orders</strong>Use the form and pick the matching topic</div></li>
            </ul>
            <h3>Follow EverWise</h3>
            <p style={{ color: "var(--muted)" }}>Daily wisdom, behind-the-scenes and new-release news.</p>
            <SocialLinks />
          </div>
        </div>
      </section>
      <section className="section section--white" aria-labelledby="faq-title">
        <div className="container">
          <div className="section-head"><span className="eyebrow">FAQ</span><h2 id="faq-title">Common questions</h2></div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
export default ContactPage

export const Head = () => (
  <Seo
    title="Contact"
    pathname="/contact/"
    description="Contact D.Y. Stone and the EverWise team with questions, feedback, media and speaking requests, bulk orders or collaboration ideas."
    jsonLd={{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    }}
  />
)
