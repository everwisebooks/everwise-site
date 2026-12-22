import React from "react"
import { useBooks } from "../hooks/use-books"

/** Gold "New" label shown on the latest book (only when there is more than one). */
const NewBadge = ({ book, className = "" }) => {
  const { isNew } = useBooks()
  if (!isNew(book)) return null
  return <span className={`new-badge ${className}`}>New</span>
}
export default NewBadge
