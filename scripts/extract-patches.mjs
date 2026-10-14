// Cuts individual patches out of the patch-set product photos so the
// "Design your pouch" demo can drag them around one by one.
//
// How: estimate the background colour from the image border, flood-fill the
// background from the edges, then label the remaining foreground blobs
// (after a small dilation so thin bits like yarn stay attached) and export
// each blob as a transparent WebP. Output: public/patches/*.webp plus
// src/data/patches.generated.ts listing them by set.
import sharp from 'sharp'
import { mkdir, writeFile, rm } from 'node:fs/promises'

const SETS = [
  { key: 'cats', label: 'Black cats', src: 'image/patch-set-black-cats.jpg', threshold: 70 },
  { key: 'dogs', label: 'Doggos', src: 'image/patch-set-dachshunds.jpg', threshold: 45, dilate: 1 },
  { key: 'halloween', label: 'Halloween', src: 'image/patch-set-halloween.jpg', threshold: 60 },
  { key: 'ghosts', label: 'Ghosts', src: 'image/patch-set-ghosts.jpg', threshold: 45 },
  { key: 'outdoors', label: 'Outdoors', src: 'image/patch-set-outdoors.jpg', threshold: 45, dilate: 1 },
]
const OUT_DIR = 'public/patches'
const MAX_SIDE = 260 // px of exported patch
const MIN_AREA_RATIO = 0.0015 // of image area; smaller blobs are dust
const DEFAULT_DILATE = 5

await rm(OUT_DIR, { recursive: true, force: true })
await mkdir(OUT_DIR, { recursive: true })
const manifest = []

for (const set of SETS) {
  const { data, info } = await sharp(set.src).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  const DILATE = set.dilate ?? DEFAULT_DILATE
  const px = (i) => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]]

  // background colour = median of border pixels, per channel
  const border = []
  for (let x = 0; x < W; x++) border.push(px(x), px((H - 1) * W + x))
  for (let y = 0; y < H; y++) border.push(px(y * W), px(y * W + W - 1))
  const bg = [0, 1, 2].map((c) => border.map((p) => p[c]).sort((a, b) => a - b)[border.length >> 1])

  const differs = new Uint8Array(W * H)
  for (let i = 0; i < W * H; i++) {
    const [r, g, b] = px(i)
    differs[i] = Math.abs(r - bg[0]) + Math.abs(g - bg[1]) + Math.abs(b - bg[2]) > set.threshold ? 1 : 0
  }

  // flood background from all edges through non-differing pixels
  const isBg = new Uint8Array(W * H)
  const stack = []
  const pushBg = (i) => { if (!isBg[i] && !differs[i]) { isBg[i] = 1; stack.push(i) } }
  for (let x = 0; x < W; x++) { pushBg(x); pushBg((H - 1) * W + x) }
  for (let y = 0; y < H; y++) { pushBg(y * W); pushBg(y * W + W - 1) }
  while (stack.length) {
    const i = stack.pop(), x = i % W, y = (i / W) | 0
    if (x > 0) pushBg(i - 1)
    if (x < W - 1) pushBg(i + 1)
    if (y > 0) pushBg(i - W)
    if (y < H - 1) pushBg(i + W)
  }
  const fg = new Uint8Array(W * H)
  for (let i = 0; i < W * H; i++) fg[i] = isBg[i] ? 0 : 1

  // dilated mask joins near fragments; labels come from it
  const dil = new Uint8Array(W * H)
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      if (!fg[y * W + x]) continue
      for (let dy = -DILATE; dy <= DILATE; dy++)
        for (let dx = -DILATE; dx <= DILATE; dx++) {
          const nx = x + dx, ny = y + dy
          if (nx >= 0 && ny >= 0 && nx < W && ny < H) dil[ny * W + nx] = 1
        }
    }
  const label = new Int32Array(W * H)
  const blobs = []
  for (let s = 0; s < W * H; s++) {
    if (!dil[s] || label[s]) continue
    const id = blobs.length + 1
    let minX = W, minY = H, maxX = 0, maxY = 0, area = 0
    label[s] = id
    stack.push(s)
    while (stack.length) {
      const i = stack.pop(), x = i % W, y = (i / W) | 0
      if (fg[i]) { area++; if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y }
      for (const n of [x > 0 && i - 1, x < W - 1 && i + 1, y > 0 && i - W, y < H - 1 && i + W]) {
        if (n !== false && dil[n] && !label[n]) { label[n] = id; stack.push(n) }
      }
    }
    blobs.push({ id, minX, minY, maxX, maxY, area })
  }

  const keep = blobs
    .filter((b) => b.area > W * H * MIN_AREA_RATIO)
    // reading order: row bands, then left to right
    .sort((a, b) => {
      const rowA = Math.round(((a.minY + a.maxY) / 2) / (H / 12)), rowB = Math.round(((b.minY + b.maxY) / 2) / (H / 12))
      return rowA - rowB || a.minX - b.minX
    })

  let n = 0
  for (const b of keep) {
    const pad = 2
    const x0 = Math.max(0, b.minX - pad), y0 = Math.max(0, b.minY - pad)
    const x1 = Math.min(W - 1, b.maxX + pad), y1 = Math.min(H - 1, b.maxY + pad)
    const w = x1 - x0 + 1, h = y1 - y0 + 1
    const rgba = Buffer.alloc(w * h * 4)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const si = (y0 + y) * W + (x0 + x), di = (y * w + x) * 4
        rgba[di] = data[si * 3]; rgba[di + 1] = data[si * 3 + 1]; rgba[di + 2] = data[si * 3 + 2]
        rgba[di + 3] = fg[si] && label[si] === b.id ? 255 : 0
      }
    n++
    const file = `${set.key}-${String(n).padStart(2, '0')}.webp`
    const out = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
      .resize(MAX_SIDE, MAX_SIDE, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 88, alphaQuality: 100 })
      .toFile(`${OUT_DIR}/${file}`)
    manifest.push({ set: set.key, src: `/patches/${file}`, w: out.width, h: out.height })
  }
  console.log(`${set.key}: ${n} patches (bg rgb ${bg.join(',')})`)
}

const ts = `// AUTO-GENERATED by scripts/extract-patches.mjs — do not edit by hand.
export const PATCH_SETS = ${JSON.stringify(SETS.map(({ key, label }) => ({ key, label })), null, 2)} as const

export type PatchSetKey = (typeof PATCH_SETS)[number]['key']

export interface PatchSticker {
  set: PatchSetKey
  src: string
  /** natural size in px, used for aspect ratio */
  w: number
  h: number
}

export const PATCH_STICKERS: PatchSticker[] = ${JSON.stringify(manifest, null, 2)}
`
await writeFile('src/data/patches.generated.ts', ts)
console.log(`Total ${manifest.length} patches → ${OUT_DIR}`)
