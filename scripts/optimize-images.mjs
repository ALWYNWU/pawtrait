// One-time image pipeline: reads raw photos from image/, outputs web-optimized
// WebP files to public/showcase/.
//
// Phone photos can carry EXIF orientation; sharp's .rotate() with no args
// applies it. Never add manual rotation on top.
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'image'
const OUT = 'public/showcase'

/** @type {{src: string, out: string, size: number, region?: import('sharp').Region}[]} */
const manifest = [
  // Patches (iron-on patch DIY line)
  { src: 'sukh-pouch.png', out: 'sukh-pouch.webp', size: 1050 },
  { src: 'dino-suitcase.png', out: 'dino-suitcase.webp', size: 800 },
  { src: 'wish-clover.png', out: 'wish-clover.webp', size: 800 },
  {
    src: 'market-keychains.png',
    out: 'market-keychains.webp',
    size: 480,
    region: { left: 266, top: 877, width: 452, height: 353 },
  },
  { src: 'patch-felt-charm.jpg', out: 'patch-felt-charm.webp', size: 800 },
  { src: 'patch-strap-cat.jpg', out: 'patch-strap-cat.webp', size: 1100 },
  { src: 'patch-bandanas.jpg', out: 'patch-bandanas.webp', size: 1100 },
  { src: 'patch-pouches.jpg', out: 'patch-pouches.webp', size: 1100 },
  { src: 'patch-set-outdoors.jpg', out: 'patch-set-outdoors.webp', size: 1100 },
  { src: 'patch-set-black-cats.jpg', out: 'patch-set-black-cats.webp', size: 1100 },
  { src: 'patch-set-dachshunds.jpg', out: 'patch-set-dachshunds.webp', size: 1100 },
  { src: 'patch-set-halloween.jpg', out: 'patch-set-halloween.webp', size: 1100 },
  { src: 'patch-set-ghosts.jpg', out: 'patch-set-ghosts.webp', size: 1100 },
]

await mkdir(OUT, { recursive: true })

for (const item of manifest) {
  const input = path.join(SRC, item.src)
  const output = path.join(OUT, item.out)
  const photo = sharp(input).rotate()
  if (item.region) photo.extract(item.region)
  const info = await photo
    .resize(item.size, item.size, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(output)
  console.log(`${item.src} -> ${item.out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`)
}
console.log('Done.')
