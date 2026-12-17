import React from "react"
import { Link } from "gatsby"

/** EverWise logo: vector mark + two-tone wordmark (matches the brand logo). */
export const LogoMark = ({ light = false, className = "logo__mark", title }) => (
  <svg className={className} viewBox="0 0 200 136" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
    {title && <title>{title}</title>}
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7" stroke={light ? "#fff" : "#13233a"}>
      <path d="M14 24 V106 Q60 106 100 126 Q140 106 186 106 V24" />
      <path d="M100 30 Q68 6 30 8 V96 Q68 96 100 118" />
      <path d="M100 30 Q132 6 170 8 V96 Q132 96 100 118" />
      <path d="M100 30 V118" />
      <path d="M100 62 C86 44 60 44 60 62 C60 80 86 80 100 62" />
      <path stroke="#d4a240" d="M100 62 C114 44 140 44 140 62 C140 80 114 80 100 62" />
    </g>
    <ellipse cx="100" cy="128" rx="10" ry="5" fill={light ? "#fff" : "#13233a"} />
  </svg>
)

const Logo = ({ light = false }) => (
  <Link to="/" className={`logo${light ? " logo--light" : ""}`} aria-label="EverWise home">
    <LogoMark light={light} />
    <span className="logo__word">
      <span className="logo__ever">Ever</span>
      <span className="logo__wise">Wise</span>
    </span>
  </Link>
)

export default Logo
