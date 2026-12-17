import { CONTACT_EMAIL, INSTAGRAM } from '../data/showcase'
import { InstagramIcon, Wordmark } from './Brand'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-columns">
          <div className="footer-brand">
            <Wordmark />
            <p>Design your own item with us at local markets.</p>
          </div>
          <nav aria-label="Studio">
            <h2>Studio</h2>
            <a href="/#top">Home</a>
            <a href="/about">About Us</a>
            <a href="/#orders">Online orders</a>
          </nav>
          <nav aria-label="The Patch Bar">
            <h2>The Patch Bar</h2>
            <a href="/#patches">How it works</a>
            <a href="/#ideas">Patch ideas</a>
            <a href="/#designer">Try a design</a>
          </nav>
          <div className="footer-contact">
            <h2>Stay in touch</h2>
            <p>See new designs and market dates.</p>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> @pawtrait.yyc <span aria-hidden="true">↗</span>
            </a>
            <a href={'mailto:' + CONTACT_EMAIL}>
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="3" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
        <div className="footer-seam" aria-hidden="true">
          <svg width="44" height="12" viewBox="0 0 44 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="m2 2 8 8m0-8-8 8m16-8 8 8m0-8-8 8m16-8 8 8m0-8-8 8" />
          </svg>
        </div>
        <div className="footer-base">
          <p>© {new Date().getFullYear()} Pawtrait DIY Studio <span>Alberta</span></p>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  )
}
