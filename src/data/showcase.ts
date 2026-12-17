export const CONTACT_EMAIL = 'pawtraitpet@gmail.com'
export const INSTAGRAM = 'https://www.instagram.com/pawtrait.yyc/'

export const STUDIO_STORY = {
  photos: [
    { src: '/showcase/cat-chair.webp', alt: 'Our silver tabby in a plush chair shaped like a puppy' },
    { src: '/showcase/cat-shop.webp', alt: 'Our brown tabby on the roof of a cardboard shop' },
  ],
  paragraphs: [
    'Our cats have very different ideas about the perfect seat. One chose a plush puppy chair. The other chose the roof of a cardboard shop.',
    'In our logo, they share a nap. These two inspired us to design some of the embroidered patches we bring to Calgary markets.',
    'At our Patch Bar, you choose the patches and we press them onto your item. Does that little cat in a box remind you of anyone?',
  ],
}

export const HERO_PRODUCTS = [
  {
    type: 'pouch',
    src: '/showcase/party-pouch.webp',
    alt: 'Navy denim pouch with a dog patch. The dog wears heart-shaped sunglasses and a party hat.',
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
    src: '/showcase/idea-party.webp',
    alt: 'A denim pouch with a dog in heart sunglasses, a party hat and a tennis racket',
    caption: 'Party dog pouch',
  },
  {
    src: '/showcase/idea-card.webp',
    alt: 'A canvas card holder on a yellow tray with tiny food and animal patches',
    caption: 'Canvas card holder',
  },
  {
    src: '/showcase/idea-travel.webp',
    alt: 'A navy travel pouch with a postage stamp, palm tree and ENJOY patch',
    caption: 'Travel pouch',
  },
  {
    src: '/showcase/idea-journal.webp',
    alt: 'A denim notebook cover with black and cream animal patches and heart letters',
    caption: 'Denim notebook cover',
  },
  {
    src: '/showcase/idea-minibag.webp',
    alt: 'A small denim handbag with a puppy, a yellow hat and three other patches',
    caption: 'Mini denim bag',
  },
]

export const PATCH_IDEAS_INTRO = 'Start with one favourite patch or combine a few to tell a story.'

/** If you add a price note, it appears above the gallery. */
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
