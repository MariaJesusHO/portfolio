'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

/**
 * Technical figure with an optional full-size view. The image is never
 * upscaled beyond its intrinsic width (max-width = width), so low-resolution
 * assets are not stretched in wide containers.
 */
export function LightboxImage({
  src,
  alt,
  width,
  height,
  caption,
  containerClassName = '',
  unoptimized = false,
  cropped = false,
}: {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
  containerClassName?: string
  /** Serve the file as is (e.g. interface screenshots already exported as WebP). */
  unoptimized?: boolean
  /** The inline frame shows only the top of a tall image; the lightbox shows all of it. */
  cropped?: boolean
}) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const trigger = triggerRef.current
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      trigger?.focus()
    }
  }, [open])

  return (
    <>
      <figure className="min-w-0" style={{ maxWidth: width }}>
        <button
          ref={triggerRef}
          type="button"
          className={`group relative block ${/(^|\s)(w-|flex-1)/.test(containerClassName) ? '' : 'w-full'} overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--card)] cursor-zoom-in transition-colors hover:border-[var(--line-strong)] ${containerClassName}`}
          onClick={() => setOpen(true)}
          aria-label={`View full size: ${alt}`}
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized={unoptimized}
            className="h-auto w-full"
          />
          {cropped && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--card)] to-transparent"
            />
          )}
          <span
            aria-hidden
            className="absolute right-2 bottom-2 rounded-[var(--radius-sm)] bg-[var(--bg)]/90 px-2 py-0.5 text-xs text-[var(--muted)] border border-[var(--line)]"
          >
            {cropped ? 'View full screen' : 'Enlarge'}
          </span>
        </button>
        {caption && (
          <figcaption className="t-meta mt-2">
            {caption}
          </figcaption>
        )}
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/85 p-6 pt-12 cursor-zoom-out"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative my-4 w-full cursor-default"
            style={{ maxWidth: width }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="absolute -top-10 right-0 inline-flex h-9 items-center rounded-[var(--radius)] px-3 text-sm font-medium text-white/80 hover:text-white focus-visible:outline-white"
            >
              ✕ Close
            </button>
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              unoptimized={unoptimized}
              className="h-auto w-full rounded-[var(--radius-lg)]"
            />
            {caption && (
              <p className="mt-3 text-center text-sm text-neutral-300">{caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
