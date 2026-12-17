import React from "react"
import { useSiteMetadata } from "../hooks/use-site-metadata"
import { IconInstagram, IconFacebook, IconX, IconGoodreads } from "./icons"

const SocialLinks = () => {
  const { social } = useSiteMetadata()
  const items = [
    { href: social.instagram, label: "Instagram", Icon: IconInstagram },
    { href: social.facebook, label: "Facebook", Icon: IconFacebook },
    { href: social.x, label: "X (Twitter)", Icon: IconX },
    { href: social.goodreads, label: "Goodreads", Icon: IconGoodreads },
  ].filter((i) => i.href)
  return (
    <div className="socials">
      {items.map(({ href, label, Icon }) => (
        <a key={label} className="social-btn" href={href} target="_blank" rel="noopener noreferrer" aria-label={`EverWise on ${label}`}>
          <Icon />
        </a>
      ))}
    </div>
  )
}
export default SocialLinks
