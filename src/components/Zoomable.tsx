import type { LightboxImage } from './Lightbox'

export type ZoomHandler = (image: LightboxImage) => void

/** Image that opens in the lightbox when clicked. Shared by Gallery and Patch Bar. */
export default function Zoomable({
  image,
  onZoom,
  className,
  imgClassName,
  eager = false,
}: {
  image: LightboxImage
  onZoom: ZoomHandler
  /** shape/size of the clickable frame */
  className: string
  /** aspect ratio / fit of the thumbnail */
  imgClassName: string
  eager?: boolean
}) {
  return (
    <button
      type="button"
      onClick={() => onZoom(image)}
      aria-label={`View larger: ${image.caption}`}
      className={`group relative block cursor-zoom-in overflow-hidden ${className}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${imgClassName}`}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 grid place-items-center bg-coffee/20 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8 rounded-full bg-cream/90 p-1.5 text-coffee shadow-soft"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5M11 8v6M8 11h6" />
        </svg>
      </span>
    </button>
  )
}
