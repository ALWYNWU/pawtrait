import { useEffect, useRef, useState } from 'react'
import {
  PATCH_SETS,
  PATCH_STICKERS,
  type PatchSetKey,
  type PatchSticker,
} from '../data/patches.generated'

import ItemPreview from './ItemPreview'

const COLORS = [
  { name: 'Midnight blue', fill: '#20365c' },
  { name: 'Forest green', fill: '#1c5043' },
  { name: 'Burgundy', fill: '#762c40' },
  { name: 'Plum', fill: '#513658' },
  { name: 'Charcoal', fill: '#343338' },
]

// Use the same coordinates as the 400 by 360 preview.
const ITEMS = {
  pouch: {
    label: 'Pouch',
    size: 80,
    fabric: { left: 49, right: 392, top: 74, bottom: 319 },
    spots: [[148, 142], [292, 142], [148, 248], [292, 248]],
    extraSpots: [[220, 195], [100, 194], [340, 194], [220, 120], [220, 272]],
  },
  keychain: {
    label: 'Keychain',
    size: 68,
    fabric: { left: 140, right: 260, top: 110, bottom: 345 },
    spots: [[200, 152], [200, 227], [200, 302]],
    extraSpots: [[180, 190], [220, 264], [220, 190], [180, 264]],
  },
}
type Item = keyof typeof ITEMS
/** Pixels the pointer must travel before a press becomes a drag. */
const DRAG_THRESHOLD = 4

interface Placed {
  id: number
  sticker: PatchSticker
  x: number
  y: number
  rot: number
}

type Drag =
  | { kind: 'new'; sticker: PatchSticker; startX: number; startY: number; x: number; y: number; active: boolean }
  | {
      kind: 'move'
      id: number
      offX: number
      offY: number
      startX: number
      startY: number
      active: boolean
      outside: boolean
    }

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const randomRot = () => Math.round((Math.random() - 0.5) * 16)
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

function starter(src: string, id: number, x: number, y: number, rot: number): Placed[] {
  const sticker = PATCH_STICKERS.find((s) => s.src === `/patches/${src}.webp`)
  return sticker ? [{ id, sticker, x, y, rot }] : []
}

export default function PouchDesigner() {
  const [item, setItem] = useState<Item>('pouch')
  const { size, fabric, spots, extraSpots } = ITEMS[item]
  const [colors, setColors] = useState({ pouch: COLORS[0], keychain: COLORS[1] })
  const color = colors[item]
  const [activeSet, setActiveSet] = useState<PatchSetKey>('cats')
  const pouch = useState<Placed[]>(() => [
    ...starter('cats-09', 1, 148, 145, -6),
    ...starter('dogs-05', 2, 288, 148, 5),
    ...starter('halloween-06', 3, 215, 246, -2),
  ])
  const keychain = useState<Placed[]>(() => [
    ...starter('dogs-05', 1, 200, 152, -5),
    ...starter('cats-09', 2, 200, 302, 6),
  ])
  const [placed, setPlaced] = item === 'pouch' ? pouch : keychain
  const [selected, setSelected] = useState<number | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(100)
  const suppressClick = useRef(false)

  function position(clientX: number, clientY: number) {
    const r = previewRef.current!.getBoundingClientRect()
    const x = ((clientX - r.left) / r.width) * 400
    const y = ((clientY - r.top) / r.height) * 360
    const margin = size / 2 + 5
    return {
      x: clamp(x, fabric.left + margin, fabric.right - margin),
      y: clamp(y, fabric.top + margin, fabric.bottom - margin),
      inside: x >= fabric.left && x <= fabric.right && y >= fabric.top && y <= fabric.bottom,
    }
  }

  function addSticker(sticker: PatchSticker, point?: { x: number; y: number }) {
    const id = nextId.current++
    const rot = randomRot()
    setPlaced((prev) => {
      if (point) return [...prev, { id, sticker, x: point.x, y: point.y, rot }]
      // Prefer open space. If the item is full, leave part of each patch visible.
      const distance = ([x, y]: number[]) => Math.min(size, ...prev.map((p) => Math.hypot(x - p.x, y - p.y)))
      const [x, y] = [...spots, ...extraSpots].sort((a, b) => distance(b) - distance(a))[0]
      return [...prev, { id, sticker, x, y, rot }]
    })
    setSelected(id)
  }

  function removeSticker(id: number) {
    setPlaced((prev) => prev.filter((it) => it.id !== id))
    setSelected(null)
  }

  function surprise() {
    setPlaced(
      spots.map(([x, y]) => ({ id: nextId.current++, sticker: pick(PATCH_STICKERS), x, y, rot: randomRot() })),
    )
    setSelected(null)
  }

  // drag lives in a ref (source of truth for the handlers) mirrored into state (for rendering),
  // so no setState runs inside another setState's updater
  const dragRef = useRef<Drag | null>(null)
  function updateDrag(next: Drag | null) {
    dragRef.current = next
    setDrag(next)
  }

  const dragging = drag !== null
  // window listeners only while a press/drag is in progress
  useEffect(() => {
    if (!dragging) return
    function onMove(e: PointerEvent) {
      const d = dragRef.current
      if (!d) return
      const moved = Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > DRAG_THRESHOLD
      if (d.kind === 'new') {
        updateDrag({ ...d, x: e.clientX, y: e.clientY, active: d.active || moved })
        return
      }
      if (!(d.active || moved)) return
      const centre = position(e.clientX - d.offX, e.clientY - d.offY)
      const pointer = position(e.clientX, e.clientY)
      setPlaced((prev) =>
        prev.map((it) =>
          it.id === d.id
            ? { ...it, x: centre.x, y: centre.y }
            : it,
        ),
      )
      updateDrag({ ...d, active: true, outside: !pointer.inside })
    }
    function onUp(e: PointerEvent) {
      const d = dragRef.current
      if (!d) return
      updateDrag(null)
      if (d.active) suppressClick.current = true
      if (d.kind === 'new' && d.active) {
        const p = position(e.clientX, e.clientY)
        if (p.inside) addSticker(d.sticker, p)
      }
      if (d.kind === 'move') {
        if (d.active && d.outside) removeSticker(d.id)
        else if (!d.active) setSelected(d.id)
      }
    }
    function onCancel() {
      updateDrag(null)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onCancel)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
    }
  }, [dragging, item])

  function startMove(e: React.PointerEvent, item: Placed) {
    e.preventDefault()
    e.stopPropagation()
    const r = previewRef.current!.getBoundingClientRect()
    const cx = r.left + (item.x / 400) * r.width
    const cy = r.top + (item.y / 360) * r.height
    // bring to front
    setPlaced((prev) => [...prev.filter((it) => it.id !== item.id), item])
    updateDrag({
      kind: 'move',
      id: item.id,
      offX: e.clientX - cx,
      offY: e.clientY - cy,
      startX: e.clientX,
      startY: e.clientY,
      active: false,
      outside: false,
    })
  }

  function startNew(e: React.PointerEvent, sticker: PatchSticker) {
    suppressClick.current = false
    // touch: tap-to-add only, so the tray stays scrollable
    if (e.pointerType === 'touch') return
    e.preventDefault()
    updateDrag({ kind: 'new', sticker, startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY, active: false })
  }

  const ghostWidth = previewRef.current ? (previewRef.current.getBoundingClientRect().width * size) / 400 : 100
  const tray = PATCH_STICKERS.filter((s) => s.set === activeSet)
  const movingOutside = drag?.kind === 'move' && drag.active && drag.outside

  return (
    <div className="grid items-start gap-x-8 gap-y-6 rounded-3xl bg-linen p-5 shadow-soft sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr]">
      <div className="lg:col-start-2 lg:row-start-1">
        <h3 className="font-display text-2xl font-semibold">Design your own item</h3>
        <p className="mt-1 font-semibold text-coffee-light">Choose an item and show us your design at the booth.</p>
        <div role="group" aria-label="Item" className="mt-4 inline-flex rounded-full bg-cream p-1 shadow-soft">
          {(['pouch', 'keychain'] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={item === key}
              onClick={() => {
                updateDrag(null)
                setSelected(null)
                setItem(key)
              }}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                item === key ? 'bg-coffee text-cream' : 'text-coffee hover:bg-cream-dark'
              }`}
            >
              {ITEMS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
        <div
          ref={previewRef}
          onPointerDown={() => setSelected(null)}
          className="relative mx-auto w-full max-w-[520px] select-none"
          style={{ aspectRatio: '400 / 360' }}
        >
          <ItemPreview item={item} fill={color.fill} />
          {placed.map((item) => {
            const isDragging = drag?.kind === 'move' && drag.id === item.id
            const lifted = isDragging && drag.active
            return (
              <div
                key={item.id}
                onPointerDown={(e) => startMove(e, item)}
                onKeyDown={(e) => {
                  if (e.key === 'Delete' || e.key === 'Backspace') removeSticker(item.id)
                }}
                tabIndex={0}
                role="button"
                aria-label="Placed patch: drag to move, Delete to remove"
                className={`absolute cursor-grab touch-none outline-none active:cursor-grabbing ${
                  lifted && movingOutside ? 'opacity-40' : ''
                }`}
                style={{
                  width: `${(size / 4) * item.sticker.w / Math.max(item.sticker.w, item.sticker.h)}%`,
                  aspectRatio: `${item.sticker.w} / ${item.sticker.h}`,
                  left: `${item.x / 4}%`,
                  top: `${item.y / 3.6}%`,
                  transform: `translate(-50%, -50%) rotate(${item.rot}deg) scale(${lifted ? 1.08 : 1})`,
                  transition: isDragging ? 'none' : 'transform 150ms',
                  filter: `drop-shadow(0 0 1px #fff3db) drop-shadow(0 0 1px #fff3db) drop-shadow(0 ${lifted ? 6 : 2}px ${lifted ? 6 : 2}px rgb(60 40 20 / 0.35))`,
                }}
              >
                <img src={item.sticker.src} alt="" draggable={false} className="pointer-events-none h-full w-full" />
                {selected === item.id && !drag && (
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => removeSticker(item.id)}
                    aria-label="Remove patch"
                    className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-coffee text-xs font-bold text-cream shadow-soft hover:bg-terracotta"
                    style={{ transform: `rotate(${-item.rot}deg)` }}
                  >
                    ✕
                  </button>
                )}
              </div>
            )
          })}
        </div>

        <p className="mt-4 text-center text-sm font-semibold text-coffee-light">
          {movingOutside
            ? 'Release to remove this patch.'
            : `Tap a patch to add it. Drag to move it. Drag it off the ${item} to remove it.`}
        </p>
      </div>

      {/* ---------- controls ---------- */}
      <div className="lg:col-start-2 lg:row-start-2">
        <p className="text-sm font-bold">Colour <span className="ml-2 font-semibold text-coffee-light">{color.name}</span></p>
        <div role="group" aria-label="Colour" className="mt-2 flex flex-wrap gap-2.5">
          {COLORS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setColors({ ...colors, [item]: c })}
              aria-label={c.name}
              aria-pressed={color.name === c.name}
              title={c.name}
              className={`h-9 w-9 rounded-full border-2 shadow-soft transition-transform hover:scale-110 ${
                color.name === c.name
                  ? 'border-cream ring-2 ring-coffee ring-offset-1 ring-offset-linen'
                  : 'border-transparent'
              }`}
              style={{ background: c.fill }}
            />
          ))}
        </div>

        <p className="mt-5 text-sm font-bold">Patches</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {PATCH_SETS.map((set) => (
            <button
              key={set.key}
              type="button"
              onClick={() => setActiveSet(set.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                activeSet === set.key
                  ? 'bg-sage text-cream'
                  : 'bg-cream-dark text-coffee-light hover:bg-sage-light hover:text-coffee'
              }`}
            >
              {set.label}
            </button>
          ))}
        </div>

        <div className="mt-3 grid max-h-72 grid-cols-4 gap-2 overflow-y-auto rounded-2xl bg-cream p-2.5 sm:grid-cols-5">
          {tray.map((sticker) => (
            <button
              key={sticker.src}
              type="button"
              onPointerDown={(e) => startNew(e, sticker)}
              onClick={(e) => {
                if (suppressClick.current && e.detail > 0) {
                  suppressClick.current = false
                  return
                }
                addSticker(sticker)
              }}
              aria-label={`Add this patch to the ${item}`}
              className="grid aspect-square cursor-grab place-items-center rounded-xl p-1.5 transition-colors hover:bg-sage-light/70 active:cursor-grabbing"
            >
              <img
                src={sticker.src}
                alt=""
                draggable={false}
                loading="lazy"
                className="pointer-events-none max-h-full max-w-full object-contain"
              />
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={surprise}
            className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-bold text-cream shadow-soft transition-colors hover:bg-terracotta-dark"
          >
            🎲 Surprise me
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaced([])
              setSelected(null)
            }}
            className="rounded-full border-2 border-coffee/15 px-5 py-2.5 text-sm font-bold text-coffee transition-colors hover:border-terracotta hover:text-terracotta"
          >
            Start over
          </button>
        </div>
      </div>

      {/* floating patch while dragging from the tray */}
      {drag?.kind === 'new' && drag.active && (
        <img
          src={drag.sticker.src}
          alt=""
          className="pointer-events-none fixed z-50"
          style={{
            width: ghostWidth * (drag.sticker.w / Math.max(drag.sticker.w, drag.sticker.h)),
            left: drag.x,
            top: drag.y,
            transform: 'translate(-50%, -50%) rotate(-4deg) scale(1.08)',
            filter: 'drop-shadow(0 8px 8px rgb(60 40 20 / 0.35))',
          }}
        />
      )}
    </div>
  )
}
