import Navbar from './components/Navbar'
import Market from './components/Market'
import Patches from './components/Patches'
import Footer from './components/Footer'
import { HERO_ACCESSORIES, INSTAGRAM } from './data/showcase'

export default function App() {
  return (
    <div id="top">
      <Market />
      <Navbar />
      <main>
        <section className="studio-hero wrap">
          <div className="studio-intro">
            <p className="eyebrow">Calgary, Alberta</p>
            <h1>The <em>Patch Bar</em></h1>
            <p>Personalize a pouch, keychain or felt charm. Choose your patches and we press them on at our market booth.</p>
            <div className="actions">
              <a className="studio-button" href="#designer">Design your own item <span aria-hidden="true">↗</span></a>
              <a href="#patches">How it works ↓</a>
            </div>
          </div>
          <figure className="product-photos">
            <div className="pouch-photo">
              <img src="/showcase/patch-pouches.webp" alt="Canvas pouches with embroidered patches" />
              <img src="/patches/cats-01.webp" alt="" />
              <img src="/patches/dogs-10.webp" alt="" />
              <img src="/patches/outdoors-03.webp" alt="" />
            </div>
            {HERO_ACCESSORIES.map(photo => (
              <img key={photo.src} src={photo.src} alt={photo.alt} />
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
