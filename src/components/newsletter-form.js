import React, { useState } from "react"
import { submitForm, isEmail } from "../lib/forms"

/** Email capture form. `source` tells you where each signup came from. */
const NewsletterForm = ({ source = "site", buttonLabel = "Subscribe", compact = false, dark = true }) => {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [status, setStatus] = useState("idle")
  const [msg, setMsg] = useState("")

  const onSubmit = async (e) => {
    e.preventDefault()
    if (e.target.company && e.target.company.value) return // honeypot
    if (!isEmail(email)) { setStatus("error"); setMsg("Please enter a valid email address."); return }
    setStatus("loading")
    try {
      await submitForm("newsletter", { email: email.trim(), name: name.trim(), source })
      setStatus("ok"); setMsg("You're in! Check your inbox for a welcome note from D.Y. Stone.")
      setEmail(""); setName("")
    } catch (err) {
      setStatus("error")
      setMsg(err.message === "NO_ENDPOINT"
        ? "Signups open soon. Follow us on Instagram for updates in the meantime."
        : "Something went wrong. Please try again in a moment.")
    }
  }

  const id = `nl-${source}`
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Newsletter signup">
      <div className={compact ? "" : "form-inline"} style={compact ? { display: "grid", gap: 10 } : undefined}>
        {!compact && (
          <>
            <label htmlFor={`${id}-name`} className="visually-hidden">First name</label>
            <input id={`${id}-name`} type="text" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
          </>
        )}
        <label htmlFor={`${id}-email`} className="visually-hidden">Email address</label>
        <input id={`${id}-email`} type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn btn--gold" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Joining…" : buttonLabel}
        </button>
      </div>
      <div aria-live="polite">
        {status === "ok" && <div className="alert alert--ok">{msg}</div>}
        {status === "error" && <div className="alert alert--err">{msg}</div>}
      </div>
      <p className="form-note" style={dark ? undefined : { color: "var(--muted)" }}>
        One thoughtful email a week. No spam, unsubscribe anytime.
      </p>
    </form>
  )
}
export default NewsletterForm
