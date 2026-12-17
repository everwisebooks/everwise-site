/**
 * Tiny analytics helper. If Google Analytics 4 (gtag) or Plausible is added
 * to the site, Amazon button clicks are reported as events so you can see
 * which books and pages drive sales clicks. Safe no-op otherwise.
 */
export function trackAmazonClick(book, location) {
  if (typeof window === "undefined") return
  try {
    if (window.gtag) window.gtag("event", "amazon_click", { book, location })
    if (window.plausible) window.plausible("Amazon Click", { props: { book, location } })
  } catch (e) { /* ignore */ }
}
