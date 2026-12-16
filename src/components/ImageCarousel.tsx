import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Image carousel built on CSS scroll snapping: swiping is the browser's own scrolling,
// and the arrows and dots just scroll the track to a slide.
export interface CarouselImage {
  src: string
  alt: string
}

interface ImageCarouselProps {
  images: CarouselImage[]
  onZoom: (image: CarouselImage) => void
  startIndex?: number // which slide is showing when the carousel first appears
}

export function ImageCarousel({ images, onZoom, startIndex = 0 }: ImageCarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(startIndex)

  // Jump to the starting slide before the first paint, without the smooth-scroll animation
  useLayoutEffect(() => {
    const track = trackRef.current
    track?.scrollTo({ left: startIndex * track.clientWidth, behavior: 'instant' })
  }, [startIndex])

  const goTo = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const wrapped = (index + images.length) % images.length
    track.scrollTo({ left: wrapped * track.clientWidth })
  }

  // Left/right arrow keys. With a dialog open, only the carousel inside it responds;
  // otherwise the carousel responds while the mouse is over it or focus is inside it.
  useEffect(() => {
    const onKeyDown = (keyEvent: KeyboardEvent) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[keyEvent.key]
      const root = rootRef.current
      if (!step || !root || keyEvent.altKey || keyEvent.ctrlKey || keyEvent.metaKey || keyEvent.shiftKey) return

      const openDialog = document.querySelector('dialog[open]')
      const isActive = openDialog ? openDialog.contains(root) : root.matches(':hover, :focus-within')
      if (!isActive) return

      keyEvent.preventDefault()
      goTo(current + step)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  // Keep the active dot in sync, whether the visitor swiped or used the buttons
  const onScroll = () => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return
    setCurrent(Math.round(track.scrollLeft / track.clientWidth))
  }

  return (
    <div ref={rootRef} className="carousel" role="group" aria-roledescription="carousel" aria-label="Swag photos">
      <div className="carousel-viewport">
        <div ref={trackRef} className="carousel-track" onScroll={onScroll}>
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className="carousel-slide"
              onClick={() => onZoom(image)}
              aria-label={`Zoom in: ${image.alt}`}
              tabIndex={index === current ? 0 : -1}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      <div className="carousel-dots">
        <button type="button" className="carousel-arrow" onClick={() => goTo(current - 1)} aria-label="Previous photo">‹</button>
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className={`carousel-dot${index === current ? ' active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`Photo ${index + 1} of ${images.length}`}
            aria-current={index === current}
          />
        ))}
        <button type="button" className="carousel-arrow" onClick={() => goTo(current + 1)} aria-label="Next photo">›</button>
      </div>
    </div>
  )
}
