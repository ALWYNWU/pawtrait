import Navbar from './components/Navbar'
import Market from './components/Market'
import Patches from './components/Patches'
import Footer from './components/Footer'
import { HERO_PRODUCTS, INSTAGRAM } from './data/showcase'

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
