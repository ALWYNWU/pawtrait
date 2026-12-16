import { useState } from 'react'
import { PATCH_IMAGES, PATCH_BLANKS, PATCH_PRICING_NOTE } from '../data/showcase'
import Lightbox, { type LightboxImage } from './Lightbox'
import Zoomable from './Zoomable'
import PouchDesigner from './PouchDesigner'

const STEPS = [
  { title: 'Choose your item', text: 'Pick a pouch, keychain strap, felt charm, tote or pet bandana.' },
  { title: 'Place your patches', text: 'Arrange your favourite designs. Add letters to spell a name.' },
  { title: 'We press them on', text: 'We attach your patches with heat at the booth. Take your design home.' },
]

export default function Patches() {
  const [zoomed, setZoomed] = useState<LightboxImage | null>(null)

  return (
    <section id="patches">
      <div className="steps">
        <div className="wrap">
          <h2>How it works</h2>
          <ol>
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <div><h3>{step.title}</h3><p>{step.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="wrap">
        <div id="designer"><PouchDesigner /></div>
        <h2>Patch ideas</h2>
        <p className="my-5 text-lg">{PATCH_BLANKS.join(' · ')}</p>
        {PATCH_PRICING_NOTE && <p className="mb-5">{PATCH_PRICING_NOTE}</p>}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {PATCH_IMAGES.map(image => (
            <Zoomable
              key={image.src}
              image={image}
              onZoom={setZoomed}
              className="aspect-square rounded-2xl bg-linen"
              imgClassName="h-full"
            />
          ))}
        </div>
      </div>
      <Lightbox image={zoomed} onClose={() => setZoomed(null)} />
    </section>
  )
}
