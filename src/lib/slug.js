const slugify = (s) =>
  String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
const categoryPath = (c) => `/blog/category/${slugify(c)}/`
module.exports = { slugify, categoryPath }
