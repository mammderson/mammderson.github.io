import { useState, type ReactNode } from 'react'
import { BulletList } from '../components/BulletList'
import { Callout } from '../components/Callout'
import { ExternalLink } from '../components/ExternalLink'
import { MapPill } from '../components/MapPill'
import { Section } from '../components/Section'
import { accommodations as a, links, pricing } from '../content'

const usd = (n: number) => `$${n.toFixed(2)}`

interface Tab {
  id: string
  label: string
  content: ReactNode
}

const limelightTabs: Tab[] = [
  {
    id: 'rooms-cost',
    label: 'Rooms & cost',
    content: (
      <>
        <p>Check-in: {a.checkIn} · Check-out: {a.checkOut}</p>
        <Callout type="warning">{a.parking.warning}</Callout>
        <p>
          {usd(pricing.baseRate)} + 10% amenity fee ({usd(pricing.amenityFee)}) = {usd(pricing.subtotal)} + 16%
          lodging taxes ({usd(pricing.lodgingTax)}) = <strong>{usd(pricing.nightlyTotal)} per night per room</strong>
        </p>
        <table>
          <thead>
            <tr><th>People in room</th><th>Per person / night</th><th>Per person / weekend (2 nights)</th></tr>
          </thead>
          <tbody>
            {pricing.splits.map((s) => (
              <tr key={s.people}>
                <td>{s.people}</td><td>{usd(s.perNight)}</td><td><strong>{usd(s.perWeekend)}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
        <h4>Room types</h4>
        <BulletList items={a.roomTypes.map((r) => `${r.name} (max ${r.maxPeople} people)`)} />
        <p>{a.rateNote}</p>
        <p>{a.flexibilityNote}</p>
        <p>{a.soldOutFootnote}</p>
      </>
    ),
  },
  {
    id: 'amenities-parking',
    label: 'Amenities & parking',
    content: (
      <>
        <BulletList items={a.amenities} />
        <p>
          <ExternalLink url={links.limelightAmenities}>Learn more</ExternalLink>
        </p>
        <h4>Additional items</h4>
        <BulletList items={a.additionalItems} />
        <h4>Parking</h4>
        <p>{a.parking.summary}</p>
      </>
    ),
  },
]

// A row of pills and the panel for whichever one is selected. The first tab starts selected.
function Tabs({ tabs, label, className }: { tabs: Tab[]; label: string; className: string }) {
  const [activeId, setActiveId] = useState(tabs[0].id)
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0]
  return (
    <>
      <div className={className} role="tablist" aria-label={label}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`stay-tab-${tab.id}`}
            aria-selected={tab.id === active.id}
            aria-controls={`stay-panel-${tab.id}`}
            className={tab.id === active.id ? 'active' : undefined}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`stay-panel-${active.id}`} aria-labelledby={`stay-tab-${active.id}`}>
        {active.content}
      </div>
    </>
  )
}

export function Accommodations() {
  return (
    <Section id="stay" title="Accommodations">
      <p><strong>Dates:</strong> {a.dates}</p>

      <h3 className="subsection-title stay-title">{a.where}</h3>
      <p>
        <MapPill provider="apple" url={links.limelightAppleMaps} />{' '}
        <MapPill provider="google" url={links.limelightGoogleMaps} />
      </p>
      <p>{a.optionalNote}</p>
      <Callout type="warning">
        {a.soldOutNote} {a.soldOutAlternative} <ExternalLink url={links.expedia}>{a.airbnb.orLink}</ExternalLink> or an Airbnb
        with friends: see <strong>{a.airbnb.title}</strong> below.
      </Callout>
      <Callout type="deadline">{a.howToBook.note}</Callout>
      <p>Room block name: <strong>{a.howToBook.roomBlockName}</strong></p>
      <p>
        <ExternalLink url={links.roomBlockBooking} variant="button">Book your room</ExternalLink>
      </p>
      <details className="group-rates stay-box">
        <summary>Booking & details</summary>
        <Tabs tabs={limelightTabs} label="Limelight details" className="group-rates-tabs" />
      </details>

      <h3 id="roomride" className="subsection-title stay-title">
        {a.airbnb.title}<span className="new-tag">New</span>
      </h3>
      <p>
        {a.airbnb.body}{' '}
        <ExternalLink url={links.airbnbWishlist}>{a.airbnb.browseLink}</ExternalLink> or{' '}
        <ExternalLink url={links.expedia}>{a.airbnb.orLink}</ExternalLink>{' '}
        {a.airbnb.afterBrowse}
      </p>
      <p>
        <ExternalLink url={links.ridesRoomsSheet} variant="button">{a.airbnb.signupButton}</ExternalLink>
      </p>
      <p>{a.alternatives}</p>
    </Section>
  )
}
