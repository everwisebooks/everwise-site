import books from "../data/books.json"

/**
 * Book data, bundled straight into the site's code from src/data/books.json.
 * (Not a Gatsby static query: on hosts that cache data files, such as the
 * GitHub Pages preview, a changed static query could leave visitors who had
 * the old version open with a blank page until their cache expired.)
 */
const all = [...books].sort((a, b) => a.number - b.number)

export const useBooks = () => ({
  all,
  available: all.filter((b) => b.status === "available"),
})
