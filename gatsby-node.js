const path = require("path")
const { createFilePath } = require("gatsby-source-filesystem")
const { slugify } = require("./src/lib/slug")

// Explicit types so the site builds even if optional fields are empty.
exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type BooksJson implements Node {
      slug: String!
      asin: String
      number: Int!
      status: String!
      title: String!
      subtitle: String
      tagline: String
      focus: String
      short: String
      description: String
      highlights: [String]
      idealFor: String
      amazonUrl: String
      cover: String
      formats: [String]
      links: [BookLink]
      expected: String
      featured: Boolean
    }
    type BookLink {
      format: String
      url: String
    }
    type TestimonialsJson implements Node {
      quote: String
      name: String
      detail: String
      book: String
      rating: Int
      sample: Boolean
    }
    type MarkdownRemark implements Node {
      frontmatter: Frontmatter
      fields: MarkdownFields
    }
    type Frontmatter {
      title: String
      date: Date @dateformat
      excerpt: String
      category: String
      tags: [String]
      popular: Boolean
      relatedBook: String
      description: String
    }
    type MarkdownFields {
      slug: String
      collection: String
    }
  `)
}

exports.onCreateNode = ({ node, getNode, actions }) => {
  if (node.internal.type !== "MarkdownRemark") return
  const file = getNode(node.parent)
  const collection = file.sourceInstanceName
  actions.createNodeField({ node, name: "collection", value: collection })
  if (collection === "blog") {
    actions.createNodeField({ node, name: "slug", value: `/blog${createFilePath({ node, getNode })}` })
  } else {
    actions.createNodeField({ node, name: "slug", value: createFilePath({ node, getNode }) })
  }
}

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions
  const result = await graphql(`
    {
      books: allBooksJson(filter: { status: { eq: "available" } }, sort: { number: ASC }) {
        nodes { slug }
      }
      posts: allMarkdownRemark(
        filter: { fields: { collection: { eq: "blog" } } }
        sort: { frontmatter: { date: DESC } }
      ) {
        nodes { id fields { slug } frontmatter { category relatedBook } }
      }
    }
  `)
  if (result.errors) {
    reporter.panicOnBuild("Error loading content", result.errors)
    return
  }

  result.data.books.nodes.forEach((b) => {
    createPage({
      path: `/books/${b.slug}/`,
      component: path.resolve("src/templates/book.js"),
      context: { slug: b.slug },
    })
  })

  const posts = result.data.posts.nodes
  posts.forEach((post, i) => {
    createPage({
      path: post.fields.slug,
      component: path.resolve("src/templates/blog-post.js"),
      context: {
        id: post.id,
        category: post.frontmatter.category,
        relatedBook: post.frontmatter.relatedBook || "__none__",
        newerId: i > 0 ? posts[i - 1].id : "__none__",
        olderId: i < posts.length - 1 ? posts[i + 1].id : "__none__",
      },
    })
  })

  const categories = [...new Set(posts.map((p) => p.frontmatter.category).filter(Boolean))]
  categories.forEach((category) => {
    createPage({
      path: `/blog/category/${slugify(category)}/`,
      component: path.resolve("src/templates/category.js"),
      context: { category },
    })
  })
}
