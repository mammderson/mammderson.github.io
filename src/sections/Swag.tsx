// Pre-order deadline callout hidden until there's a date; uncomment with the <Callout> below.
import { Callout } from '../components/Callout'
import { useRef, useState } from 'react'
import { ImageCarousel, type CarouselImage } from '../components/ImageCarousel'
import { track } from '../analytics'
import { Pill } from '../components/Pill'
import { Section } from '../components/Section'
import { links, swag } from '../content'
import strapWrapImage from '../content/assets/swag-luggage.jpg'
import swagBanner from '../content/assets/swag-banner.png'
import boardPhoto from '../content/assets/swag-board.jpg'
import backpackPhoto from '../content/assets/swag-backpack-strap.jpg'
import thatOnePhoto from '../content/assets/swag-thatone.jpg'
import hikingPhoto from '../content/assets/swag-hiking.jpg'
import liftPhoto from '../content/assets/swag-lift.jpg'

export function Swag() {
  // Split the text around its {whatsapp} placeholder so the link pill can sit inline
  const [beforeWhatsApp, afterWhatsApp] = swag.stayTuned.split('{whatsapp}')

  // Tapping a carousel photo opens it full size in a <dialog> (same look as the promo video: dark backdrop, ✕ in the corner).
  // Esc, the ✕, or a tap anywhere closes it.
  const zoomRef = useRef<HTMLDialogElement>(null)
  const [zoomed, setZoomed] = useState<CarouselImage | null>(null)
  const images = [
    { src: strapWrapImage, alt: swag.imageAlt },
    { src: boardPhoto, alt: 'Find your people: a snowboarder with a strap wrap on their helmet, above the lodge' },
    { src: liftPhoto, alt: 'Find your people: two riders on a chairlift with strap wraps on their helmets' },
    { src: backpackPhoto, alt: 'Find your people: a snowboarder with a strap wrap on their backpack' },
    { src: hikingPhoto, alt: 'Find your people: a snowshoer with a strap wrap on their backpack handle' },
    { src: thatOnePhoto, alt: 'Find your people. Yes, even that one: a snowboarder posing belly-down in the snow with a strap wrap on their helmet' },
  ]
  const openZoom = (image: CarouselImage) => {
    setZoomed(image)
    zoomRef.current?.showModal()
    track('Swag image zoom')
  }
  const closeZoom = () => zoomRef.current?.close()

  return (
    <Section id="swag" title="Swag" tag="New">
      {/* Text on the left, vertical photo carousel on the right (stacked on phones). The horizontal banner goes below both. */}
      <div className="swag-item">
        <div className="swag-text">
          <h3 className="subsection-title">{swag.title}</h3>
          <p>{swag.body}</p>
          <p><strong>Price:</strong> {swag.price}</p>
          <p><strong>Pre-order:</strong> <a href={links.preOrderForm} target="_blank">Fill out this form</a></p>
          <Callout type="deadline">{swag.preOrderDeadline}</Callout>
          <p>
            {beforeWhatsApp}<Pill url={links.whatsappCommunity}>WhatsApp Community</Pill>{afterWhatsApp}
          </p>
        </div>
        <figure className="swag-figure">
          <ImageCarousel images={images} onZoom={openZoom} />
          <figcaption className="swag-caption">{swag.imageCaption}</figcaption>
        </figure>
      </div>

      <button type="button" className="swag-zoom swag-banner" onClick={() => openZoom({ src: swagBanner, alt: swag.bannerAlt })} aria-label="Zoom in on the strap wrap banner">
        <img src={swagBanner} alt={swag.bannerAlt} className="swag-img" />
        <span className="swag-zoom-hint" aria-hidden="true">🔍 Tap to zoom</span>
      </button>

      <dialog
        ref={zoomRef}
        className="video-dialog"
        onClose={() => setZoomed(null)}
        onClick={(clickEvent) => {
          // A tap closes the zoom, except on the dots and arrows
          const target = clickEvent.target as Element
          if (!target.closest('.carousel-dots')) closeZoom()
        }}
      >
        <div className="video-frame">
          {zoomed && (images.some((image) => image.src === zoomed.src) ? (
            <div className="swag-zoom-carousel">
              <ImageCarousel images={images} onZoom={closeZoom} startIndex={images.findIndex((image) => image.src === zoomed.src)} />
            </div>
          ) : (
            <img src={zoomed.src} alt={zoomed.alt} className="swag-zoom-img" />
          ))}
          <button type="button" className="video-close" onClick={closeZoom} aria-label="Close image">
            ✕
          </button>
        </div>
      </dialog>
    </Section>
  )
}
