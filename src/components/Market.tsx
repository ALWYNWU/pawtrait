import { useEffect, useState } from 'react'
import { INSTAGRAM, MARKETS } from '../data/showcase'
import Lightbox, { type LightboxImage } from './Lightbox'

const calgaryClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Edmonton', dateStyle: 'short', timeStyle: 'short',
})
const day = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
const hour = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

function calgaryNow() {
  return calgaryClock.format(new Date()).replace(' ', 'T')
}

export default function Market() {
  const [now, setNow] = useState(calgaryNow)
  const [poster, setPoster] = useState<LightboxImage | null>(null)
  const upcoming = MARKETS.filter(event => event.end > now)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(calgaryNow()), 60000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <aside id="find-us" aria-label="Find us at a market" className="market">
      {upcoming.length === 0 && (
        <p>Find us at a market · <a href={INSTAGRAM}>Follow @pawtrait.yyc for Calgary dates</a></p>
      )}
      {upcoming.map(event => (
        <div className="market-date" key={event.start + event.name}>
          <strong>Find us at a market</strong>
          <div>
            <b>{event.name}</b>
            <span>{day.format(new Date(event.start))} · {hour.format(new Date(event.start))} – {hour.format(new Date(event.end))}</span>
          </div>
          <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(event.location)}
            target="_blank" rel="noopener noreferrer">{event.location} ↗</a>
          {event.poster && (
            <button onClick={() => setPoster({ src: event.poster!, alt: event.name, caption: event.name })}>
              View poster
            </button>
          )}
        </div>
      ))}
      <Lightbox image={poster} onClose={() => setPoster(null)} />
    </aside>
  )
}
