// Resolve local files under the repository path on GitHub Pages.
import { assetUrl } from '../assetUrl'

// Shared navigation, images and headings keep pages visually consistent.
import { Link, NavLink, useLocation } from 'react-router'
import { useState } from 'react'
import { ArrowUpRight, Asterisk, Menu, X } from 'lucide-react'
import { profile } from '../content/profile'

// Both menus read the same list of destinations.
const pages = [
  ['Home', '/'],
  ['Projects', '/projects'],
  ['Resume', '/resume'],
  ['Certificates', '/certificates'],
]

// Add a small arrow to internal calls to action.
export function Action({ to, children, variant = 'light' }) {
  return (
    <Link className={'pill ' + variant} to={to}>
      {children}
      <ArrowUpRight size={16} />
    </Link>
  )
}

// Pair a small symbol with each section label.
export function Label({ children }) {
  return (
    <small className="label">
      <Asterisk size={17} />
      {children}
    </small>
  )
}

// Named photos use a local contact sheet. Other images accept a direct file path.
export function Photo({ image, alt = '' }) {
  const tile = ['reports', 'towers', 'coins', 'port'].includes(image)
  if (!tile)
    return <img className="photo" loading="lazy" src={assetUrl(image)} alt={alt} />
  return (
    <span
      className={'photo ' + image}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
    />
  )
}

// Show the same destinations in a compact expandable menu on small screens.
export function Navigation() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the dropdown after following any link.
  return (
    <nav
      aria-label="Main"
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        {profile.firstName}
        <Asterisk size={16} />
      </Link>
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <div className={open ? 'links open' : 'links'}>
        {/* NavLink marks the current page for assistive technology. */}
        {pages.map(([name, url]) => (
          <NavLink key={url} to={url} onClick={() => setOpen(false)}>
            {name}
          </NavLink>
        ))}
      </div>
      <Link
        className="pill"
        to={pathname + '#contact'}
        onClick={() => setOpen(false)}
      >
        Contact <ArrowUpRight size={15} />
      </Link>
    </nav>
  )
}

// Share contact details between the footer and resume.
export function Contact() {
  return (
    <div className="contact">
      {profile.email ? (
        <a href={'mailto:' + profile.email}>{profile.email}</a>
      ) : (
        <small>Contact details pending</small>
      )}
      {/* Add one named link for each professional profile. */}
      {profile.links.map((link) => (
        <a key={link.url} href={link.url}>
          {link.name} ↗
        </a>
      ))}
    </div>
  )
}

// Repeat the navigation and provide a route to the original demos.
export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Get in <em>touch</em>
        </h2>
        <Contact />
        <div className="bottom">
          {/* Generate footer links from the navigation data. */}
          {pages.map(([name, url]) => (
            <Link key={url} to={url}>
              {name}
            </Link>
          ))}
          <Link to="/demos">React demos</Link>
          <a href="#top">Back to top ↑</a>
        </div>
        <div className="wordmark">
          {profile.firstName} <em>{profile.lastName}</em>
        </div>
      </div>
    </footer>
  )
}
