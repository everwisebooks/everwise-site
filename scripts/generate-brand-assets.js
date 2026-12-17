/**
 * Generates EverWise brand assets: vector logo mark, placeholder book covers,
 * author placeholder portrait, favicon/app icon and social share image.
 *
 *   node scripts/generate-brand-assets.js
 *
 * Replace any generated cover in static/covers/ with your real cover art
 * (keep the same file name, or update "cover" in src/data/books.json).
 */
const fs = require("fs")
const path = require("path")
const sharp = require("sharp")

const root = path.join(__dirname, "..")
const out = (...p) => path.join(root, "static", ...p)
const NAVY = "#13233a"
const GOLD = "#d4a240"

// Vector recreation of the EverWise mark (open book + infinity)
const mark = (stroke = NAVY, gold = GOLD, w = 5) => `
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}">
    <path stroke="${stroke}" d="M14 24 V106 Q60 106 100 126 Q140 106 186 106 V24"/>
    <path stroke="${stroke}" d="M100 30 Q68 6 30 8 V96 Q68 96 100 118"/>
    <path stroke="${stroke}" d="M100 30 Q132 6 170 8 V96 Q132 96 100 118"/>
    <path stroke="${stroke}" d="M100 30 V118"/>
    <path stroke="${stroke}" d="M100 62 C86 44 60 44 60 62 C60 80 86 80 100 62"/>
    <path stroke="${gold}" d="M100 62 C114 44 140 44 140 62 C140 80 114 80 100 62"/>
    <ellipse cx="100" cy="128" rx="9" ry="4" fill="${stroke}" stroke="none"/>
  </g>`

const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 136">${mark()}</svg>`
const markLightSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 136">${mark("#ffffff")}</svg>`

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
const words = ["ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN"]

function wrap(text, max) {
  const lines = []
  let line = ""
  for (const word of text.split(" ")) {
    if ((line + " " + word).trim().length > max) { lines.push(line.trim()); line = word }
    else line += " " + word
  }
  lines.push(line.trim())
  return lines
}

const palettes = [
  { bg1: "#13233a", bg2: "#1f3a5c", accent: GOLD },
  { bg1: "#1a2e2a", bg2: "#24463f", accent: "#e0b45a" },
  { bg1: "#2a1f33", bg2: "#40304f", accent: "#e2b04f" },
  { bg1: "#3b2a18", bg2: "#5a4024", accent: "#f0c770" },
  { bg1: "#16313a", bg2: "#20505c", accent: "#e8bd5e" },
]

function cover(book, i) {
  const p = palettes[i % palettes.length]
  const titleLines = wrap(book.title.toUpperCase(), 12)
  const subLines = wrap(book.subtitle, 30)
  const upcoming = book.status === "upcoming"
  const titleY = 330 - (titleLines.length - 1) * 30
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="${p.bg2}"/><stop offset="1" stop-color="${p.bg1}"/>
    </linearGradient>
  </defs>
  <rect width="400" height="600" fill="url(#g)"/>
  <rect x="0" y="0" width="14" height="600" fill="#000" opacity=".18"/>
  <rect x="26" y="22" width="352" height="556" fill="none" stroke="${p.accent}" stroke-opacity=".55" stroke-width="1.5"/>
  <circle cx="200" cy="330" r="150" fill="none" stroke="${p.accent}" stroke-opacity=".08" stroke-width="40"/>
  <g transform="translate(150 70) scale(0.5)">${mark("#ffffff", p.accent, 6)}</g>
  <text x="200" y="170" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-size="15" letter-spacing="5" fill="${p.accent}" font-weight="600">EVERWISE · BOOK ${words[book.number - 1] || book.number}</text>
  <line x1="150" y1="196" x2="250" y2="196" stroke="${p.accent}" stroke-width="1.5"/>
  ${titleLines.map((l, k) => `<text x="200" y="${titleY + k * 60}" text-anchor="middle" font-family="Fraunces, Georgia, 'Times New Roman', serif" font-size="50" font-weight="700" fill="#ffffff">${esc(l)}</text>`).join("\n  ")}
  ${subLines.map((l, k) => `<text x="200" y="${titleY + titleLines.length * 60 + 14 + k * 26}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" fill="#dfe6ee">${esc(l)}</text>`).join("\n  ")}
  ${upcoming ? `<rect x="120" y="470" width="160" height="30" rx="15" fill="${p.accent}"/><text x="200" y="490" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="3" fill="${p.bg1}">COMING SOON</text>` : ""}
  <text x="200" y="545" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-size="20" letter-spacing="7" fill="#ffffff" font-weight="600">D.Y. STONE</text>
</svg>`
}

const portrait = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720">
  <defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3a5c"/><stop offset="1" stop-color="${NAVY}"/></linearGradient></defs>
  <rect width="600" height="720" fill="url(#p)"/>
  <circle cx="300" cy="270" r="110" fill="#2d4466"/>
  <path d="M110 720 C120 520 200 440 300 440 C400 440 480 520 490 720 Z" fill="#2d4466"/>
  <g transform="translate(230 600) scale(0.7)">${mark("#ffffff", GOLD, 6)}</g>
</svg>`

async function main() {
  fs.mkdirSync(out("covers"), { recursive: true })
  fs.mkdirSync(out("images"), { recursive: true })
  fs.writeFileSync(out("images", "everwise-mark.svg"), markSvg)
  fs.writeFileSync(out("images", "everwise-mark-light.svg"), markLightSvg)
  fs.writeFileSync(out("images", "author-placeholder.svg"), portrait)

  const books = require(path.join(root, "src", "data", "books.json"))
  books.forEach((b, i) => {
    const file = out("covers", path.basename(b.cover))
    fs.writeFileSync(file, cover(b, i))
  })

  // App icon / favicon from the vector mark
  const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -62 260 260"><rect x="-30" y="-62" width="260" height="260" fill="#ffffff"/>${mark()}</svg>`
  await sharp(Buffer.from(iconSvg), { density: 300 }).resize(512, 512).png().toFile(out("images", "icon.png"))

  // Share image from the original logo file supplied by the author
  const logo = path.join(root, "brand", "everwise-logo-original.jpg")
  if (fs.existsSync(logo)) {
    const logoBuf = await sharp(logo).resize(630, 630).toBuffer()
    await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#e6ebf1" } })
      .composite([{ input: logoBuf, left: 285, top: 0 }])
      .png().toFile(out("images", "og-image.png"))
    await sharp(logo).resize(800, 800).jpeg({ quality: 88 }).toFile(out("images", "everwise-logo.jpg"))
  }
  console.log("Brand assets generated.")
}
main()
