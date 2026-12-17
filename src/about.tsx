import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { STUDIO_STORY } from './data/showcase'
import './index.css'
import './about.css'

function About() {
  return (
    <div id="top">
      <Navbar about />
      <main className="story wrap">
        <div className="story-heading">
          <p>About Us</p>
          <h1>It started with <em>two cats.</em></h1>
        </div>
        <figure className="story-photos">
          {STUDIO_STORY.photos.map(photo => (
            <img key={photo.src} src={photo.src} alt={photo.alt} />
          ))}
          <img className="story-patch" src="/patches/cats-02.webp" alt="" />
        </figure>
        <div className="story-copy">
          {STUDIO_STORY.paragraphs.map(text => <p key={text}>{text}</p>)}
          <div className="actions">
            <a href="/#designer" className="studio-button">Try a design <span aria-hidden="true">↗</span></a>
            <a href="/#find-us">Find us at a market</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><About /></StrictMode>,
)
