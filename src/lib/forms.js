/**
 * Sends newsletter / contact submissions to the AWS form endpoint
 * (see aws/README.md). Set GATSBY_FORMS_ENDPOINT at build time.
 */
export const FORMS_ENDPOINT = process.env.GATSBY_FORMS_ENDPOINT || ""

export async function submitForm(type, payload) {
  if (!FORMS_ENDPOINT) {
    throw new Error("NO_ENDPOINT")
  }
  const res = await fetch(FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, ...payload, page: window.location.pathname }),
  })
  if (!res.ok) throw new Error("REQUEST_FAILED")
  return res.json().catch(() => ({}))
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim())
