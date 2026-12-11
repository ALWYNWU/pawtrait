import { useState } from 'react'
import {
  CONTACT_EMAIL,
  MARKETS,
  PATCH_BAR_IMAGES,
  PATCH_BLANKS,
  PATCH_PRICING_NOTE,
} from '../data/showcase'
import Lightbox, { type LightboxImage } from './Lightbox'
import Zoomable from './Zoomable'
import PouchDesigner from './PouchDesigner'

const STEPS = [
  {
    emoji: '👜',
    title: 'Pick a blank',
    text: 'Keychain strap, zip pouch, pet bandana, tote bag — or bring something of your own.',
  },
  {
    emoji: '🧵',
    title: 'Pick your patches',
    text: 'Hundreds of embroidered designs: cats, dogs, outdoors, seasonal, and letters for names.',
  },
  {
    emoji: '🔥',
    title: 'We press it on',
    text: 'Heat-pressed at the booth in a couple of minutes. No sewing, no glue, no waiting.',
  },
]

export default function PatchBar() {
  const [zoomed, setZoomed] = useState<LightboxImage | null>(null)

  return (
    <section id="patch-bar" className="scroll-mt-20 bg-sage-light/40 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-sage px-4 py-1.5 text-sm font-bold text-white">
            <span aria-hidden>✨</span> New at local markets
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">The Patch Bar</h1>
          <p className="mt-4 text-lg font-semibold text-coffee-light">
            Iron-on embroidered patches, your way. Pick a blank, pick your patches, and we
            heat-press your one-of-a-kind piece right at the booth — the DIY craze from Seoul,
            now in Calgary.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative rounded-3xl bg-linen p-6 shadow-soft">
              <span className="absolute -top-4 left-6 grid h-9 w-9 place-items-center rounded-full bg-sage font-display text-lg font-semibold text-white shadow-soft">
                {i + 1}
              </span>
              <div className="text-3xl">{step.emoji}</div>
              <h3 className="mt-3 font-display text-xl font-semibold">{step.title}</h3>
              <p className="mt-1.5 font-semibold text-coffee-light">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <PouchDesigner />
        </div>

        {/* mosaic: squares set the row height; tall/big items stretch to fill their spans */}
        <div className="mt-12 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {PATCH_BAR_IMAGES.map((img) => (
            <Zoomable
              key={img.src}
              image={img}
              onZoom={setZoomed}
              className={`rounded-2xl shadow-soft ${
                img.size === 'tall'
                  ? 'row-span-2'
                  : img.size === 'big'
                    ? 'col-span-2 row-span-2'
                    : 'aspect-square'
              }`}
              imgClassName="h-full"
            />
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-linen p-7 shadow-soft">
            <h3 className="font-display text-2xl font-semibold">What can you patch?</h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {PATCH_BLANKS.map((blank) => (
                <li key={blank} className="flex items-start gap-2.5 font-semibold">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage-light text-sm text-sage">
                    ✓
                  </span>
                  {blank}
                </li>
              ))}
            </ul>
            {PATCH_PRICING_NOTE && (
              <p className="mt-5 inline-block rounded-full bg-apricot px-4 py-1.5 font-display font-semibold">
                {PATCH_PRICING_NOTE}
              </p>
            )}
            <p className="mt-5 text-sm font-semibold text-coffee-light">
              Every patch is iron-on, so you can also take a handful home and press them onto
              jackets, caps, jeans — anything fabric.
            </p>
          </div>

          <div id="find-us" className="scroll-mt-24 rounded-3xl bg-coffee p-7 text-cream shadow-lift">
            <h3 className="font-display text-2xl font-semibold text-apricot">Find us at a market</h3>
            {MARKETS.length === 0 ? (
              <p className="mt-4 font-semibold text-cream/80">
                We&apos;re booking our first Calgary markets now — dates will be posted here.
                Want the Patch Bar at your event, or a private patch party?{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-apricot hover:underline">
                  Email us
                </a>
                .
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {MARKETS.map((market) => (
                  <li key={market.name + market.date} className="rounded-2xl bg-white/10 px-4 py-3">
                    <p className="font-display text-lg font-semibold">
                      {market.url ? (
                        <a href={market.url} className="hover:underline">
                          {market.name}
                        </a>
                      ) : (
                        market.name
                      )}
                    </p>
                    <p className="text-sm font-semibold text-cream/80">
                      {market.date} · {market.location}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <Lightbox image={zoomed} onClose={() => setZoomed(null)} />
    </section>
  )
}
