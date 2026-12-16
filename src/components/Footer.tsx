import { CONTACT_EMAIL, INSTAGRAM } from '../data/showcase'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <h2>Pawtrait DIY Studio</h2>
          <p>Calgary, Alberta · © {new Date().getFullYear()} Pawtrait</p>
        </div>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram · @pawtrait.yyc ↗</a>
        <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
      </div>
    </footer>
  )
}
