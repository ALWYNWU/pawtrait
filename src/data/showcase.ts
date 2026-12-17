export const CONTACT_EMAIL = 'pawtraitpet@gmail.com'
export const INSTAGRAM = 'https://www.instagram.com/pawtrait.yyc/'
export const HERO_PRODUCTS = [
  {
    type: 'pouch',
    src: '/showcase/sukh-pouch.webp',
    alt: 'Blue canvas pouch with a smiling sun and colourful letters that spell SUKH',
  },
  {
    type: 'suitcase',
    src: '/showcase/dino-suitcase.webp',
    alt: 'Pink felt suitcase with a green dinosaur and a yellow rider',
  },
  {
    type: 'clover',
    src: '/showcase/wish-clover.webp',
    alt: 'Green felt clover with animal patches and the word WISH',
  },
]

/* ---------- Patches: iron-on embroidered patch DIY line ---------- */

export interface PatchImage {
  src: string
  alt: string
  caption: string
}

export const PATCH_IMAGES: PatchImage[] = [
  {
    src: '/showcase/patch-strap-cat.webp',
    alt: 'Cream keychain strap decorated with a black cat and balloon patches',
    caption: 'Keychain strap — black cat & balloons',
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
  'Felt charms',
  'Canvas zip pouches',
  'Pet bandanas',
  'Tote bags',
  'Bring your own cap, jacket or jeans',
]

/** Shown under the blanks list when non-empty, e.g. "Patches $2–5 · Blanks $8–15". */
export const PATCH_PRICING_NOTE = ''

export interface Market {
  name: string
  start: string
  end: string
  location: string
  poster?: string
}

export const MARKETS: Market[] = [
  {
    name: 'Holiday Cheer Market',
    start: '2026-12-19T11:00',
    end: '2026-12-19T16:00',
    location: 'North Hill Centre, Calgary',
    poster: '/holiday-cheer-2026.jpg',
  },
]
