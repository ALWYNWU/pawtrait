export function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a href="/#top" className="wordmark" onClick={onClick}>
      <img src="/studio-line.png" alt="" />
      <span>Pawtrait<small>DIY STUDIO</small></span>
    </a>
  )
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".5" />
    </svg>
  )
}
