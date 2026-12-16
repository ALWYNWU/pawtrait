import { useState } from 'react'
import { CONTACT_EMAIL, INSTAGRAM } from '../data/showcase'

const LINKS = [
  { href: '#find-us', label: 'Markets' },
  { href: '#patches', label: 'Patch Bar' },
  { href: '#designer', label: 'Try a design' },
  { href: '#orders', label: 'Online orders' },
  { href: 'mailto:' + CONTACT_EMAIL, label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="wrap" aria-label="Main">
        <a href="#top" className="wordmark" onClick={() => setOpen(false)}>
          <img src="/studio-line.png" alt="" />
          <span>Pawtrait<small>DIY STUDIO</small></span>
        </a>
        <div id="links" className={open ? 'nav-links open' : 'nav-links'}>
          {LINKS.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
        </div>
        <a href={INSTAGRAM} className="social" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r=".5" />
          </svg>
          Instagram
        </a>
        <button className="menu" onClick={() => setOpen(!open)} aria-controls="links" aria-expanded={open}>
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
    </header>
  )
}
