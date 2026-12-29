import { useEffect, useState } from 'react'
import { ExternalLink } from './ExternalLink'
import { links, reels } from '../content'

// Two reels side by side take 2 x 20.5rem + a 1rem gap = 42rem; the extra 4rem is room for the page's side padding.
// At or above this width every reel is shown; below it we use the collapsible box with one reel at a time.
const WIDE_SCREEN_QUERY = '(min-width: 46rem)'

function useIsWideScreen() {
  const [isWide, setIsWide] = useState(() => window.matchMedia(WIDE_SCREEN_QUERY).matches)
  useEffect(() => {
    const query = window.matchMedia(WIDE_SCREEN_QUERY)
    const update = () => setIsWide(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return isWide
}

// Embeds are a preview that opens the reel on Instagram; cards are a tile that does the same.
function ReelSlide({ reel }: { reel: (typeof reels.list)[number] }) {
  if (reel.kind === 'card') {
    return (
      <div className="reel-slide reel-card">
        <span className="reel-card-play" aria-hidden="true">▶</span>
        <span className="reel-card-caption">{reel.caption}</span>
        <span className="reel-credit">@{reel.account}</span>
        <ExternalLink url={links[reel.linkKey]} variant="button">Watch on Instagram</ExternalLink>
      </div>
    )
  }
  return (
    <figure className="reel-slide">
      {/* A click inside an iframe can't be seen by the site's analytics, and Instagram's embed only opens the reel
          on Instagram anyway. So a transparent link sits over it: same result for the visitor, and the click is
          recorded as a "Link click" named "Reel: <account>" (data-track). */}
      <div className="reel-frame">
        <iframe
          className="reel-embed"
          src={`https://www.instagram.com/reel/${reel.code}/embed`}
          title={`Instagram reel by @${reel.account}`}
          loading="lazy"
          scrolling="no"
          tabIndex={-1}
        />
        <a
          className="reel-overlay"
          href={`https://www.instagram.com/reel/${reel.code}/`}
          target="_blank"
          rel="noreferrer"
          data-track={`Reel: ${reel.account}`}
          aria-label={`Watch the reel by @${reel.account} on Instagram`}
        />
      </div>
      <figcaption className="reel-credit">Reel by @{reel.account}</figcaption>
    </figure>
  )
}

// Wide screens: a plain heading and every reel side by side (wrapping to more rows if needed), no collapsible box.
// Narrow screens (phones): the collapsible box, expanded by default, with a tab (pill) per reel. Only the selected
// reel is on the page, so a phone never has to load or scroll past more than one. The first tab starts selected.
export function ReelStrip() {
  const isWide = useIsWideScreen()
  const [activeIndex, setActiveIndex] = useState(0)
  const reel = reels.list[activeIndex]

  if (isWide) {
    return (
      <div className="reel-wide">
        <h4>{reels.title}<span className="new-tag">New</span></h4>
        <div className="reel-strip">
          {reels.list.map((wideReel) => (
            <ReelSlide key={wideReel.kind === 'embed' ? wideReel.code : wideReel.linkKey} reel={wideReel} />
          ))}
        </div>
      </div>
    )
  }

  return (
    // The same collapsible box as the group rates: expanded by default, and the bar still collapses it
    <details className="group-rates reel-box" open>
      <summary>{reels.title}<span className="new-tag">New</span></summary>
      <div className="group-rates-tabs reel-tabs" role="tablist" aria-label="Instagram reels">
        {reels.list.map((tabReel, index) => (
          <button
            key={tabReel.kind === 'embed' ? tabReel.code : tabReel.linkKey}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            className={index === activeIndex ? 'active' : undefined}
            onClick={() => setActiveIndex(index)}
          >
            {tabReel.label}
          </button>
        ))}
      </div>
      <div className="reel-strip" role="tabpanel">
        <ReelSlide key={reel.kind === 'embed' ? reel.code : reel.linkKey} reel={reel} />
      </div>
    </details>
  )
}
