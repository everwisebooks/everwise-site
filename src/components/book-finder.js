import React, { useState } from "react"
import { Link } from "gatsby"
import { useBooks } from "../hooks/use-books"
import BookCover from "./book-cover"
import AmazonButton from "./amazon-button"

/** "Which EverWise book is right for me?" — helps visitors pick a book fast. */
const challenges = [
  { key: "decide", label: "A hard decision", hint: "I'm stuck at a crossroads", book: "clear-mind-clear-path" },
  { key: "overthink", label: "Overthinking", hint: "My mind won't stop spinning", book: "clear-mind-clear-path" },
  { key: "setback", label: "A setback or loss", hint: "Something knocked me down", book: "rise-again" },
  { key: "restart", label: "Starting over", hint: "I need to rebuild", book: "rise-again" },
  { key: "conflict", label: "Conflict with someone", hint: "A relationship feels strained", book: "the-steady-heart" },
  { key: "boundaries", label: "Setting boundaries", hint: "I keep saying yes when I mean no", book: "the-steady-heart" },
]

const BookFinder = () => {
  const { available } = useBooks()
  const [choice, setChoice] = useState(null)
  const picked = choice && available.find((b) => b.slug === choice.book)
  return (
    <section className="section section--mist" aria-labelledby="finder-title">
      <div className="container">
        <div className="finder">
          <span className="eyebrow">Find your starting point</span>
          <h2 id="finder-title">What are you facing right now?</h2>
          <p className="lead">Every EverWise book stands on its own. Pick the challenge that feels closest and we'll point you to the right one.</p>
          <div className="finder__options" role="group" aria-label="Choose a challenge">
            {challenges.map((c) => (
              <button key={c.key} type="button" className="finder__opt" aria-pressed={choice?.key === c.key} onClick={() => setChoice(c)}>
                <strong>{c.label}</strong>
                <span>{c.hint}</span>
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {picked && (
              <div className="finder__result">
                <BookCover book={picked} />
                <div>
                  <span className="eyebrow">We recommend</span>
                  <h3>{picked.title}</h3>
                  <p>{picked.short}</p>
                  <div className="btn-row">
                    <AmazonButton book={picked} location="book-finder" />
                    <Link className="btn btn--outline" to={`/books/${picked.slug}/`}>Read more</Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
export default BookFinder
