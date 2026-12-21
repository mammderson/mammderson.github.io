import { Callout } from '../components/Callout'
import { ExternalLink } from '../components/ExternalLink'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { DiscoBall } from '../components/DiscoBall'
import { MapPill } from '../components/MapPill'
import { PromoVideo } from '../components/PromoVideo'
import { links, pjParty as p } from '../content'
import saveTheDateSquare from '../content/assets/pj-party-save-the-date.png'
import saveTheDateWide from '../content/assets/pj-party-save-the-date-horizontal.png'

// Repeated through the section so a buy button is never far away.
function BuyTicketsButton() {
  return (
    <p>
      <ExternalLink url={links.campusGroupsPjParty} variant="button" className="button-tickets on-light shine">
        🎟️ Buy tickets on Campus Groups
      </ExternalLink>
    </p>
  )
}

// Its own section, between Day Activities and Night Activities. id="pj-party" is where its nav link lands.
// The first buy button comes right after where/when, so it shows without scrolling after a nav jump.
export function PjParty() {
  return (
    <section id="pj-party" className="section">
      <h2>PJ Party! <DiscoBall /></h2>
      <p>
        <strong>Where:</strong> {p.where}{' '}
        <MapPill provider="apple" url={links.limelightAppleMaps} />{' '}
        <MapPill provider="google" url={links.limelightGoogleMaps} />
        <br />
        <strong>When:</strong> {p.when}
      </p>

      <div className="pj-preview">
        <PromoVideo placement="pj-party" onLight />
      </div>
      <BuyTicketsButton />

      <div className="party-highlights">
        {p.highlights.map((h) => (
          <div key={h.title} className="party-highlight">
            <FontAwesomeIcon icon={h.icon} className="party-highlight-icon" />
            <span className="party-highlight-title">{h.title}</span>
          </div>
        ))}
      </div>
      <p className="party-highlights-note">{p.highlightsNote}</p>


      <p>{p.uberNote}</p>
      
      {[p.theme, p.food].map((block) => (
        <div key={block.title}>
          <h4>{block.title}</h4>
          <p>{block.body}</p>
        </div>
      ))}
      <div>
        <h4>{p.music.title}</h4>
        <p>
          {p.music.body} <ExternalLink url={links.freshTracks}>{p.music.djName}</ExternalLink>{p.music.afterDj}
        </p>
      </div>

      <h4>Ticket Tiers</h4>
      <p>{p.ticketsNote}</p>
      <table>
        <thead>
          <tr>
            <th>Tier</th>
            <th className="tier-col-quantity">Tickets available</th>
            <th className="tier-col-price">Price</th>
          </tr>
        </thead>
        <tbody>
          {p.tiers.map((t) => (
            // A tier with text in place of a number for its price (e.g. 'Sold out') gets the stamp and a grayed-out row
            <tr key={t.name} className={typeof t.price === 'string' ? 'tier-sold-out' : undefined}>
              <td>{t.name}</td>
              <td>{t.quantity}</td>
              <td>{typeof t.price === 'number' ? `$${t.price}` : <span className="sold-out-stamp">{t.price}</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <BuyTicketsButton />
      <Callout type="deadline">{p.ticketsCallout}</Callout>

      {/* Wide screens get the horizontal flyer; phones and small windows get the square one.
          701px matches the phone breakpoint used everywhere else (max-width: 700px). */}
      <picture>
        <source media="(min-width: 701px)" srcSet={saveTheDateWide} />
        <img
          className="flyer"
          src={saveTheDateSquare}
          alt="Mammderson 2027 save the date: PJ Party, Limelight Hotel, Mammoth, January 23, 2027"
        />
      </picture>
    </section>
  )
}
