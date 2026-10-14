export type StyleKey = 'cartoon' | 'watercolor' | '3d' | 'lineart'

export const STYLE_LABELS: Record<StyleKey, string> = {
  cartoon: 'Cartoon',
  watercolor: 'Watercolor',
  '3d': '3D Animated',
  lineart: 'Line Art',
}

export interface PetShowcase {
  id: string
  /** playful caption shown on the card */
  title: string
  original: string
  /** magnet: photo of the finished magnet on a fridge, per style where we have one */
  art: { style: StyleKey; src: string; magnet?: string }[]
}

/** Real customer pets: original photo + finished artwork in each style. */
export const PETS: PetShowcase[] = [
  {
    id: 'pet1',
    title: 'The Dog-Bed Connoisseur',
    original: '/showcase/pet1-original.webp',
    art: [
      { style: 'cartoon', src: '/showcase/pet1-cartoon.webp', magnet: '/showcase/magnet-pet1-cartoon.webp' },
      { style: 'watercolor', src: '/showcase/pet1-watercolor.webp', magnet: '/showcase/magnet-pet1-watercolor.webp' },
    ],
  },
  {
    id: 'pet3',
    title: 'Chief of Fish Security',
    original: '/showcase/pet3-original.webp',
    art: [
      { style: 'watercolor', src: '/showcase/pet3-watercolor.webp', magnet: '/showcase/magnet-pet3-watercolor.webp' },
      { style: 'cartoon', src: '/showcase/pet3-cartoon.webp', magnet: '/showcase/magnet-pet3-cartoon.webp' },
    ],
  },
  {
    id: 'pet2',
    title: 'The Blanket Supervisor',
    original: '/showcase/pet2-original.webp',
    art: [{ style: '3d', src: '/showcase/pet2-3d.webp', magnet: '/showcase/magnet-pet2-3d.webp' }],
  },
  {
    id: 'pet4',
    title: 'The Warehouse Manager',
    original: '/showcase/pet4-original.webp',
    art: [{ style: '3d', src: '/showcase/pet4-3d.webp', magnet: '/showcase/magnet-pet4-3d.webp' }],
  },
]

/** Photos of finished magnets on a real fridge. */
export const MAGNET_SHOTS = [
  { src: '/showcase/magnets-grid4.webp', alt: 'Four custom pet magnets on a fridge' },
  { src: '/showcase/magnet-pet1-watercolor.webp', alt: 'Watercolor style pet magnet' },
  { src: '/showcase/magnet-pet3-cartoon.webp', alt: 'Cartoon style pet magnet' },
  { src: '/showcase/magnet-pet2-3d.webp', alt: '3D animated style pet magnet' },
  { src: '/showcase/magnet-pet3-watercolor.webp', alt: 'Watercolor style pet magnet on a fridge' },
  { src: '/showcase/magnet-pet1-cartoon.webp', alt: 'Cartoon style pet magnet on a fridge' },
]

/** Style options offered in the order form, with a sample image where we have one. */
export const ORDER_STYLES: { key: StyleKey; label: string; sample?: string; note?: string }[] = [
  { key: 'cartoon', label: 'Cartoon', sample: '/showcase/pet1-cartoon.webp' },
  { key: 'watercolor', label: 'Watercolor', sample: '/showcase/pet3-watercolor.webp' },
  { key: '3d', label: '3D Animated', sample: '/showcase/pet2-3d.webp' },
  { key: 'lineart', label: 'Line Art', note: 'Minimal single-line sketch' },
]

export const PRICE_PER_MAGNET = 6.99
export const DELIVERY_MINIMUM = 30
export const CONTACT_EMAIL = 'pawtraitpet@gmail.com'
export const MAGNET_SIZE = '5 cm × 5 cm'

export type CornerStyle = 'rounded' | 'square'
export const CORNER_STYLES: { key: CornerStyle; label: string; blurb: string }[] = [
  { key: 'rounded', label: 'Rounded corners', blurb: 'Soft & friendly' },
  { key: 'square', label: 'Square corners', blurb: 'Clean & classic' },
]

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
