export const CONTACT_EMAIL = 'pawtraitpet@gmail.com'

/* ---------- Patch Bar: iron-on embroidered patch DIY line ---------- */

export interface PatchImage {
  src: string
  alt: string
  caption: string
  /** desktop mosaic sizing: tall = 1×2, big = 2×2, default = 1×1 */
  size?: 'tall' | 'big'
}

/** Order matters: the mosaic packs densely in this sequence. */
export const PATCH_BAR_IMAGES: PatchImage[] = [
  {
    src: '/showcase/patch-strap-cat.webp',
    alt: 'Cream keychain strap decorated with a black cat and balloon patches',
    caption: 'Keychain strap — black cat & balloons',
    size: 'tall',
  },
  {
    src: '/showcase/patch-straps-colorful.webp',
    alt: 'Six colourful keychain straps, each decorated with different patches',
    caption: 'Keychain straps — pick a colour, pick your patches',
    size: 'big',
  },
  {
    src: '/showcase/patch-bandanas.webp',
    alt: 'Pet bandanas decorated with embroidered patches and name letters',
    caption: 'Pet bandanas with name letters',
  },
  {
    src: '/showcase/patch-pouches.webp',
    alt: 'Pastel canvas zip pouches, blank and ready for patches',
    caption: 'Canvas zip pouches — blank & ready',
  },
  {
    src: '/showcase/patch-set-outdoors.webp',
    alt: 'Twenty round embroidered outdoor adventure badges',
    caption: 'Outdoor badge collection',
    size: 'big',
  },
  {
    src: '/showcase/patch-set-black-cats.webp',
    alt: 'Black cat embroidered patch collection',
    caption: 'Black cat collection',
  },
  {
    src: '/showcase/patch-set-dachshunds.webp',
    alt: 'Dachshund embroidered patch collection',
    caption: 'Dachshund collection',
  },
  {
    src: '/showcase/patch-set-halloween.webp',
    alt: 'Mini Halloween embroidered patches',
    caption: 'Halloween minis',
  },
  {
    src: '/showcase/patch-set-ghosts.webp',
    alt: 'Little ghost and black cat patches',
    caption: 'Little ghosts',
  },
]

export const PATCH_BLANKS = [
  'Keychain straps',
  'Canvas zip pouches',
  'Pet bandanas',
  'Tote bags',
  'Caps, jackets, jeans — bring your own',
]

/** Shown under the blanks list when non-empty, e.g. "Patches $2–5 · Blanks $8–15". */
export const PATCH_PRICING_NOTE = ''

export interface Market {
  name: string
  date: string
  location: string
  url?: string
}

/** Upcoming markets. Leave empty to show the "booking now" note. */
export const MARKETS: Market[] = []
