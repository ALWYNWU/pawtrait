import { useLayoutEffect, useRef, useState } from 'react'
import { CONTACT_EMAIL, INSTAGRAM } from '../data/showcase'
import Market from './Market'
import { InstagramIcon, Wordmark } from './Brand'

const LINKS = [
  { href: '/#patches', label: 'Patch Bar' },
  { href: '/#designer', label: 'Try a design' },
  { href: '/#orders', label: 'Online orders' },
  { href: '/about', label: 'About Us' },
  { href: 'mailto:' + CONTACT_EMAIL, label: 'Contact' },
]

export default function Navbar({ about = false }: { about?: boolean }) {
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    // The market details can span several lines on phones.
    const element = header.current!
    const style = document.documentElement.style
    const measure = () => style.setProperty('--header-height', element.offsetHeight + 'px')
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => {
      observer.disconnect()
      style.removeProperty('--header-height')
    }
  }, [])

  return (
    <header ref={header} className="site-header">
      <Market />
      <nav className="wrap" aria-label="Main">
        <Wordmark onClick={() => setOpen(false)} />
        <div id="links" className={open ? 'nav-links open' : 'nav-links'}>
          {LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              aria-current={about && link.href === '/about' ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a href={INSTAGRAM} className="social" target="_blank" rel="noopener noreferrer">
          <InstagramIcon />
          Instagram
        </a>
        <button className="menu" onClick={() => setOpen(!open)} aria-controls="links" aria-expanded={open}>
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
    </header>
  )
}
