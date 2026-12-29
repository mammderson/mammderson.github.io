import type { links } from './links'

// Instagram reels shown at the bottom of Day Activities > Off the slopes, one at a time, with a tab (pill) per reel.
// The first reel in the list is the first tab. `label` is the short text on its tab.
// Two kinds of reel (see components/ReelStrip.tsx):
//   embed: plays right on the page. `code` is the part of the reel link after /reel/
//          (instagram.com/reel/<code>/). Tracking parameters like ?evlk=... are not needed.
//   card:  a tile that opens the reel on Instagram. `linkKey` is an entry in links.ts, so clicks are tracked.
// Only public posts whose owner allows embedding will load as an embed; the rest work as cards.
// `account` credits the creator (without the @).
export type Reel =
  | { kind: 'embed'; label: string; code: string; account: string }
  | { kind: 'card'; label: string; linkKey: keyof typeof links; account: string; caption: string }

export const reels = {
  title: 'Get inspired',
  list: [
    { kind: 'embed', label: '10 non-skiing activities', code: 'DglWhEjzJov', account: 'gisellelelux' },
    { kind: 'embed', label: '3-day itinerary', code: 'DGPekMEROdX', account: 'lisarosaa' },
  ] satisfies Reel[] as Reel[],
}
