import { useEffect, useRef, useState } from 'react'
import {
  PATCH_SETS,
  PATCH_STICKERS,
  type PatchSetKey,
  type PatchSticker,
} from '../data/patches.generated'

/* Pouch colours, sampled from the real canvas pouches we sell. */
const POUCH_COLORS = [
  { name: 'Lavender', fill: '#d9d3ec' },
  { name: 'Blush', fill: '#f2e1da' },
  { name: 'Lemon', fill: '#efe58a' },
  { name: 'Matcha', fill: '#bcdc9c' },
  { name: 'Natural', fill: '#efeddb' },
]

/** Largest side of a placed patch, as % of pouch width. */
const PATCH_SIZE = 22
/** Where patch centres may sit, in % of the pouch box (on the body, below the zip). */
const BOUNDS = { minX: 12, maxX: 88, minY: 27, maxY: 88 }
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

function stickerStyle(s: PatchSticker): React.CSSProperties {
  const ratio = s.w / Math.max(s.w, s.h)
  return { width: `${PATCH_SIZE * ratio}%`, aspectRatio: `${s.w} / ${s.h}` }
}

const STARTER = [
  { src: '/patches/cats-09.webp', x: 32, y: 48, rot: -6 },
  { src: '/patches/dogs-05.webp', x: 66, y: 44, rot: 5 },
  { src: '/patches/halloween-06.webp', x: 48, y: 73, rot: -2 },
]

export default function PouchDesigner() {
  const [color, setColor] = useState(POUCH_COLORS[0])
  const [activeSet, setActiveSet] = useState<PatchSetKey>('cats')
  const [placed, setPlaced] = useState<Placed[]>(() =>
    STARTER.flatMap((s, i) => {
      const sticker = PATCH_STICKERS.find((p) => p.src === s.src)
      return sticker ? [{ id: i + 1, sticker, x: s.x, y: s.y, rot: s.rot }] : []
    }),
  )
  const [selected, setSelected] = useState<number | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const pouchRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(100)
  const suppressClick = useRef(false)

  function toPercent(clientX: number, clientY: number) {
    const r = pouchRef.current!.getBoundingClientRect()
    return {
      x: ((clientX - r.left) / r.width) * 100,
      y: ((clientY - r.top) / r.height) * 100,
      inside: clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom,
    }
  }

  function addSticker(sticker: PatchSticker, x?: number, y?: number) {
    const id = nextId.current++
    setPlaced((prev) => [
      ...prev,
      {
        id,
        sticker,
        x: clamp(x ?? 25 + Math.random() * 50, BOUNDS.minX, BOUNDS.maxX),
        y: clamp(y ?? 38 + Math.random() * 40, BOUNDS.minY, BOUNDS.maxY),
        rot: randomRot(),
      },
    ])
    setSelected(id)
  }

  function removeSticker(id: number) {
    setPlaced((prev) => prev.filter((it) => it.id !== id))
    setSelected(null)
  }

  function surprise() {
    const spots = [
      [32, 44],
      [68, 42],
      [36, 74],
      [66, 72],
    ]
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
      const centre = toPercent(e.clientX - d.offX, e.clientY - d.offY)
      const pointer = toPercent(e.clientX, e.clientY)
      setPlaced((prev) =>
        prev.map((it) =>
          it.id === d.id
            ? { ...it, x: clamp(centre.x, BOUNDS.minX, BOUNDS.maxX), y: clamp(centre.y, BOUNDS.minY, BOUNDS.maxY) }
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
        const p = toPercent(e.clientX, e.clientY)
        if (p.inside) addSticker(d.sticker, p.x, p.y)
      }
      if (d.kind === 'move') {
        if (d.active && d.outside) removeSticker(d.id)
        else if (!d.active) setSelected(d.id)
      }
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [dragging])

  function startMove(e: React.PointerEvent, item: Placed) {
    e.preventDefault()
    e.stopPropagation()
    const r = pouchRef.current!.getBoundingClientRect()
    const cx = r.left + (item.x / 100) * r.width
    const cy = r.top + (item.y / 100) * r.height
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
    // touch: tap-to-add only, so the tray stays scrollable
    if (e.pointerType === 'touch') return
    e.preventDefault()
    updateDrag({ kind: 'new', sticker, startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY, active: false })
  }

  const ghostWidth = pouchRef.current ? (pouchRef.current.getBoundingClientRect().width * PATCH_SIZE) / 100 : 100
  const tray = PATCH_STICKERS.filter((s) => s.set === activeSet)
  const movingOutside = drag?.kind === 'move' && drag.active && drag.outside

  return (
    <div className="grid items-start gap-x-8 gap-y-6 rounded-3xl bg-linen p-5 shadow-soft sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr]">
      {/* heading first in the DOM so phones read it before the pouch; on desktop it sits top-right */}
      <div className="lg:col-start-2 lg:row-start-1">
        <h3 className="font-display text-2xl font-semibold">Design your own item</h3>
        <p className="mt-1 font-semibold text-coffee-light">Try your design on this sample pouch. Show it to us at the booth.</p>
      </div>

      {/* ---------- the pouch ---------- */}
      <div className="-mt-8 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0">
        <div
          ref={pouchRef}
          onPointerDown={() => setSelected(null)}
          className="relative mx-auto w-full max-w-[520px] select-none"
          style={{ aspectRatio: '400 / 360' }}
        >
          <PouchSvg fill={color.fill} />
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
                  ...stickerStyle(item.sticker),
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  transform: `translate(-50%, -50%) rotate(${item.rot}deg) scale(${lifted ? 1.08 : 1})`,
                  transition: isDragging ? 'none' : 'transform 150ms',
                  filter: `drop-shadow(0 ${lifted ? 6 : 2}px ${lifted ? 6 : 2}px rgb(60 40 20 / 0.35))`,
                }}
              >
                <img src={item.sticker.src} alt="" draggable={false} className="pointer-events-none h-full w-full" />
                {selected === item.id && !drag && (
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => removeSticker(item.id)}
                    aria-label="Remove patch"
                    className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-coffee text-xs font-bold text-white shadow-soft hover:bg-terracotta"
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
            ? 'Let go to remove this patch 👋'
            : 'Drag or tap patches to add · drag to move · drag off the pouch to remove'}
        </p>
      </div>

      {/* ---------- controls ---------- */}
      <div className="lg:col-start-2 lg:row-start-2">
        <p className="text-sm font-bold">Pouch colour</p>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {POUCH_COLORS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setColor(c)}
              aria-label={c.name}
              aria-pressed={color.name === c.name}
              title={c.name}
              className={`h-9 w-9 rounded-full border-2 shadow-soft transition-transform hover:scale-110 ${
                color.name === c.name
                  ? 'border-coffee ring-2 ring-coffee/20 ring-offset-2 ring-offset-linen'
                  : 'border-white'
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
                  ? 'bg-sage text-white'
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
              onClick={() => {
                if (suppressClick.current) {
                  suppressClick.current = false
                  return
                }
                addSticker(sticker)
              }}
              aria-label="Add this patch to the pouch"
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
            className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-colors hover:bg-terracotta-dark"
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

/** Canvas zip pouch, drawn to match the blanks we sell. */
function PouchSvg({ fill }: { fill: string }) {
  return (
    <svg viewBox="0 0 400 360" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="pouch-weave" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 2.5h5M2.5 0v5" stroke="#000" strokeOpacity="0.05" strokeWidth="1.2" />
        </pattern>
        <linearGradient id="pouch-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.1" />
        </linearGradient>
        <filter id="pouch-soft" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#4a3728" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* body */}
      <g filter="url(#pouch-soft)">
        <rect x="22" y="40" width="356" height="300" rx="16" fill={fill} style={{ transition: 'fill 250ms' }} />
      </g>
      <rect x="22" y="40" width="356" height="300" rx="16" fill="url(#pouch-weave)" />
      <rect x="22" y="40" width="356" height="300" rx="16" fill="url(#pouch-shade)" />
      <rect
        x="32"
        y="74"
        width="336"
        height="256"
        rx="10"
        fill="none"
        stroke="#000"
        strokeOpacity="0.13"
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />

      {/* zipper tape + teeth */}
      <path d="M38 40h324a16 16 0 0 1 16 16v8H22v-8a16 16 0 0 1 16-16z" fill="#2e2926" />
      <line x1="30" y1="52" x2="370" y2="52" stroke="#6d6660" strokeWidth="5" strokeDasharray="2.5 2.5" />

      {/* zipper slider + pull */}
      <g transform="translate(300 44)">
        <rect x="-12" y="0" width="24" height="17" rx="4" fill="#9a948d" />
        <rect x="-4" y="12" width="8" height="26" rx="4" fill="#b7b1aa" stroke="#8c867f" strokeWidth="1.5" />
      </g>

      {/* striped side tab + ring */}
      <circle cx="8" cy="112" r="15" fill="none" stroke="#c8c3bc" strokeWidth="4" />
      <rect x="6" y="98" width="30" height="28" rx="3" fill="#1f2a44" />
      <rect x="6" y="105" width="30" height="5" fill="#fff" />
      <rect x="6" y="110" width="30" height="6" fill="#c8323a" />
      <rect x="6" y="116" width="30" height="5" fill="#fff" />
    </svg>
  )
}
