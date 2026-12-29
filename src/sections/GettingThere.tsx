import { useEffect, useRef, useState } from 'react'
import { track } from '../analytics'
import { ExternalLink } from '../components/ExternalLink'
import { Section } from '../components/Section'
import tireMarking from '../content/assets/tire-ms-marking.jpg'
import { gettingThere as g, links } from '../content'
import type { BulletPart, LevelCell, TabBullet } from '../content/gettingThere'

// Shareable links: #winter-driving-info opens the box; #winter-driving-info-<tab> also picks a tab,
// e.g. #winter-driving-info-chains, #winter-driving-info-roads or #winter-driving-info-tips (tab ids are in content/gettingThere.ts).
const LINK_ID = 'winter-driving-info'

// One collapsible box with a pill per topic, like the group rates box in Day Activities. Content: content/gettingThere.ts
// Text with **double asterisks** around a phrase shows that phrase in bold (same convention as the group rates)
function withBold(text: string) {
  return text.split('**').map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : part))
}

// A bullet's text, with inline links for the parts that have one
function BulletText({ bullet }: { bullet: TabBullet }) {
  if (typeof bullet === 'string') return <>{withBold(bullet)}</>
  return (
    <>
      {bullet.map((part: BulletPart, index) => {
        if (typeof part === 'string') return <span key={index}>{withBold(part)}</span>
        if (part.phone) return <a key={index} href={`tel:${part.phone}`}>{part.text}</a>
        return <ExternalLink key={index} url={links[part.linkKey!]}>{part.text}</ExternalLink>
      })}
    </>
  )
}

// A table cell's text; the tire photo phrase is a dotted-underline button that opens the photo
function LevelText({ cell, onTirePhoto }: { cell: LevelCell; onTirePhoto: () => void }) {
  if (typeof cell === 'string') return <>{cell}</>
  return (
    <>
      {cell.map((part, index) =>
        typeof part === 'string' ? (
          part
        ) : (
          <button key={index} type="button" className="dotted-link" onClick={onTirePhoto}>{part.tirePhotoText}</button>
        ),
      )}
    </>
  )
}

export function GettingThere() {
  const [activeId, setActiveId] = useState(g.tabs[0].id)
  const tab = g.tabs.find((t) => t.id === activeId) ?? g.tabs[0]
  const detailsRef = useRef<HTMLDetailsElement>(null)

  // When the page is opened with (or later jumps to) a #winter-driving-info link: open the box, pick the tab, scroll to it
  useEffect(() => {
    // scrollBehavior: 'instant' when arriving from a shared link (just be there), 'smooth' for jumps within the page
    const openFromLink = (scrollBehavior: ScrollBehavior) => {
      const hash = decodeURIComponent(location.hash.slice(1))
      if (hash !== LINK_ID && !hash.startsWith(`${LINK_ID}-`)) return
      track('Winter driving link', { link: hash })
      const linkedTab = g.tabs.find((t) => hash === `${LINK_ID}-${t.id}`)
      if (linkedTab) setActiveId(linkedTab.id)
      const details = detailsRef.current
      if (!details) return
      details.open = true
      // Wait a frame so the opened box has its full height before scrolling to it
      requestAnimationFrame(() => details.scrollIntoView({ behavior: scrollBehavior, block: 'start' }))
    }

    // Arriving from a shared link: wait until images above have loaded (they push the box down), then jump
    const openOnArrival = () => openFromLink('instant')
    if (document.readyState === 'complete') openOnArrival()
    else window.addEventListener('load', openOnArrival, { once: true })

    const openOnHashChange = () => openFromLink('smooth')
    window.addEventListener('hashchange', openOnHashChange)
    return () => {
      window.removeEventListener('load', openOnArrival)
      window.removeEventListener('hashchange', openOnHashChange)
    }
  }, [])

  // The (i) next to "M+S" opens a photo of the marking in a <dialog> (same look as the swag photo zoom)
  const tireDialogRef = useRef<HTMLDialogElement>(null)
  const openTirePhoto = () => {
    tireDialogRef.current?.showModal()
    track('Tire marking photo')
  }
  const closeTirePhoto = () => tireDialogRef.current?.close()

  return (
    <Section id="getting-there" title={g.title} tag="New">
      <p>{withBold(g.intro)}</p>

      <details
        ref={detailsRef}
        id={LINK_ID}
        className="group-rates drive-box"
        onToggle={(toggleEvent) => {
          if (toggleEvent.currentTarget.open) track('Winter driving open')
        }}
      >
        {/* collapsed by default: the intro tells people to open it */}
        <summary>{g.toggleLabel}</summary>

        <div className="group-rates-tabs" role="tablist" aria-label={g.toggleLabel}>
          {g.tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === tab.id}
              className={t.id === tab.id ? 'active' : undefined}
              onClick={() => {
                setActiveId(t.id)
                track('Winter driving tab', { tab: t.id })
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div role="tabpanel">
          <p className="group-rates-key">{tab.keyPoint}</p>
          {tab.groups.map((group, index) => (
            <div key={group.heading ?? index} className="drive-group">
              {group.heading && <h4>{group.heading}</h4>}
              {group.intro && <p><BulletText bullet={group.intro} /></p>}
              {group.levels && (
                <table className="rates-table drive-levels">
                  <thead>
                    <tr><th>Level</th><th>2WD car</th><th>4WD or AWD car</th></tr>
                  </thead>
                  <tbody>
                    {group.levels.map((l) => (
                      <tr key={l.level}><th>{l.level}</th><td><LevelText cell={l.twoWheelDrive} onTirePhoto={openTirePhoto} /></td><td><LevelText cell={l.fourWheelDrive} onTirePhoto={openTirePhoto} /></td></tr>
                    ))}
                  </tbody>
                </table>
              )}
              {group.levelsNote && <p className="drive-note">{group.levelsNote}</p>}
              {group.bullets && (
                <ul>
                  {group.bullets.map((bullet, index) => (
                    <li key={index}><BulletText bullet={bullet} /></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {tab.buttons && (
            <p className="drive-buttons">
              {tab.buttons.map((b) => (
                <ExternalLink key={b.label} url={links[b.linkKey]} variant="button">{b.label}</ExternalLink>
              ))}
            </p>
          )}
        </div>
      </details>

      <p className="sources-note">{g.sources}</p>

      <dialog ref={tireDialogRef} className="video-dialog" onClick={closeTirePhoto}>
        <div className="video-frame">
          <img src={tireMarking} alt={g.tirePhotoAlt} className="swag-zoom-img" />
          <p className="tire-photo-caption">{g.tirePhotoCaption}</p>
          <button type="button" className="video-close" onClick={closeTirePhoto} aria-label="Close photo">✕</button>
        </div>
      </dialog>
    </Section>
  )
}
