import books from "../data/books.json"

/**
 * Book data, bundled straight into the site's code from src/data/books.json.
 * (Not a Gatsby static query: on hosts that cache data files, such as the
 * GitHub Pages preview, a changed static query could leave visitors who had
 * the old version open with a blank page until their cache expired.)
 */
// Newest first: the book with the highest "number" is the latest release.
const all = [...books].sort((a, b) => b.number - a.number)
const available = all.filter((b) => b.status === "available")
// The "New" label goes on the latest book once there is more than one.
const latestSlug = available.length > 1 ? available[0].slug : null

export const useBooks = () => ({
  all,
  available,
  isNew: (book) => book.slug === latestSlug,
})

/** How many books get the large layout before the rest switch to a compact one. */
export const FULL_SIZE_COUNT = 3
