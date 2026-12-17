import { useLayoutEffect } from 'react'
import Navbar from './components/Navbar'
import Patches from './components/Patches'
import Footer from './components/Footer'
import { HERO_PRODUCTS, INSTAGRAM } from './data/showcase'

export default function App() {
  useLayoutEffect(() => {
    // Links from other pages need their targets after React renders the home page.
    const id = window.location.hash.slice(1)
    const target = document.getElementById(id)
    if (!target) return
    const align = () => target.scrollIntoView({ behavior: 'instant' })
    align()
    // Give the header observer one frame to measure the banner after the fonts load.
    const initialTop = target.getBoundingClientRect().top
    let active = true
    const realign = () => {
      if (!active || window.location.hash.slice(1) !== id) return
      if (Math.abs(target.getBoundingClientRect().top - initialTop) < 64) align()
    }
    document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(realign)))
    return () => { active = false }
  }, [])

  return (
    <div id="top">
      <Navbar />
      <main>
        <section className="studio-hero wrap">
          <div className="studio-intro">
            <h1>The <em>Patch Bar</em></h1>
            <p>Choose an item and arrange your favourite embroidered patches. We press them onto your item at our market booth.</p>
            <div className="actions">
              <a className="studio-button" href="#designer">Design your own item <span aria-hidden="true">↗</span></a>
              <a href="#patches">How it works ↓</a>
            </div>
          </div>
          <figure className="product-photos">
            {HERO_PRODUCTS.map(product => (
              <img key={product.src} className={product.type} src={product.src} alt={product.alt} />
            ))}
          </figure>
        </section>
        <Patches />
        <section id="orders" className="studio-orders wrap">
          <h2>Online ordering <em>coming soon</em></h2>
          <p>For now, visit us at <a href="#find-us">a Calgary market</a> or follow <a href={INSTAGRAM}>@pawtrait.yyc</a> for updates.</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
