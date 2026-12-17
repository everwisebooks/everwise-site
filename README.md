# EverWise Books: www.everwisebooks.com

Official website for the **EverWise** book series by **D.Y. Stone**.
Built with **React + Gatsby 5** (static site generator), **GraphQL** for data, and
hosted on **AWS** (S3 + CloudFront, with Lambda/DynamoDB/SES for forms).

## Pages

| Page | Path | Highlights |
|---|---|---|
| Home | `/` | Hero + CTA, why EverWise, featured books, "Which book is for me?" finder, reader reviews, newsletter, latest posts |
| About | `/about/` | Author bio + headshot, story & mission behind the series |
| Books | `/books/` | Full listings with Amazon buttons, upcoming titles |
| Book detail | `/books/<slug>/` | Per-book SEO page (Book schema), highlights, related posts |
| Blog | `/blog/` | Posts, category filters, search, sidebar (search, popular posts, topics, newsletter) |
| Blog topic | `/blog/category/<topic>/` | Posts by problem area |
| Contact | `/contact/` | Contact form with topic picker, email, socials, FAQ |
| Links | `/links/` | **Instagram link-in-bio page:** put `www.everwisebooks.com/links/` in your bio |
| Privacy | `/privacy/` | Privacy policy for newsletter/contact data |

Extras: sticky "Shop on Amazon" bar on phones, Amazon-click event tracking
(when GA4 or Plausible is added), sitemap, robots.txt, Open Graph/Twitter cards,
JSON-LD structured data (Book, BookSeries, Person, BlogPosting, FAQ),
web manifest, accessible markup (skip link, labels, focus states).

## Run it on your computer

### Easiest: double-click (same as Ebook Studio)

1. Install **Node.js** (the LTS version) from [nodejs.org](https://nodejs.org), if you haven't already.
2. Download this project: on GitHub click the green **Code** button, then **Download ZIP**, and unzip it
   (or `git clone https://github.com/danysleemm-cell/everwise-site.git`).
3. Double-click the launcher:
   - **Windows:** `Start EverWise Site.bat`
   - **Mac:** `Start EverWise Site (Mac).command` (if macOS blocks it, right-click it, choose **Open**, then **Open** again)

The first time, it installs everything automatically (a few minutes). Then the site opens in your
browser at **http://localhost:8000**. Edits you save to books, blog posts or pages show up right away.
A black window stays open while the site runs. Close it to stop the site.

### Or with the terminal

```bash
npm install
npm run develop      # http://localhost:8000  (GraphQL explorer: /___graphql)
npm run build && npm run serve   # final production version at http://localhost:9000
```

Requires Node 18+.

**Note:** running on your computer is a preview only you can see. To put the site on the internet at
www.everwisebooks.com, follow the AWS steps below.

## Editing content (no coding needed)

| What | Where |
|---|---|
| Books (titles, descriptions, highlights, **Amazon links**, upcoming titles) | `src/data/books.json` |
| Reader reviews | `src/data/testimonials.json` |
| Author bio and headshot | `content/pages/about.md` |
| Story & mission | `content/pages/story.md` |
| Blog posts | `content/blog/<post-name>/index.md` (copy an existing one) |
| Email, social links, Amazon author page | `siteMetadata` in `gatsby-config.js` |
| Colors and fonts | top of `src/styles/global.css` |

### Before launch: replace placeholders

- [ ] **Book titles, descriptions and covers.** The three books and two
      upcoming titles are *sample content*. Put your real details in
      `src/data/books.json` and your cover images in `static/covers/`.
- [ ] **Amazon links.** Each `amazonUrl` is currently an Amazon *search* link.
      Replace it with the book's real link, e.g. `https://www.amazon.com/dp/B0XXXXXXX`.
      Also set `amazonAuthorUrl` in `gatsby-config.js` to your Amazon author page.
- [ ] **Reader reviews.** The entries in `testimonials.json` are marked
      `"sample": true`. Samples show only in development and are **left out of
      the live site**, so the reviews section appears once you add real reviews
      (with the reader's permission) and remove `"sample": true`.
- [ ] **Author headshot and bio.** Add `static/images/author-headshot.jpg` and
      update `content/pages/about.md` (look for `EDIT ME` notes).
- [ ] **Email and social links** in `gatsby-config.js`.
- [ ] Optional: regenerate placeholder covers after editing books:
      `node scripts/generate-brand-assets.js`

## Deploying to AWS

See **[aws/README.md](aws/README.md)**. In short: deploy
`aws/everwise-stack.yml` once with CloudFormation, then run `npm run deploy`
(or push to `main` with the included GitHub Actions workflow).

## Project structure

```
brand/                  Original EverWise logo file
content/blog/           Blog posts (Markdown)
content/pages/          About page text (Markdown)
src/data/               books.json, testimonials.json (queried via GraphQL)
src/components/         Layout, header, footer, SEO, forms, book cards, finder…
src/pages/              Home, About, Books, Blog, Contact, Links, Privacy, 404
src/templates/          Book detail, blog post, blog category
static/                 Covers, images, robots.txt
aws/                    CloudFormation stack + hosting guide
scripts/                Deploy script, brand asset generator
.github/workflows/      Automatic deploy to AWS
```
