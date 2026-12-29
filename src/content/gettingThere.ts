import { links } from './links'

// "Getting There" section. Facts from Caltrans (chain controls, winter driving tips), the Town of Mammoth Lakes
// (Be Snowsmart) and Visit Mammoth (snow chains, winter driving); elevations from Wikipedia.
// Short, but every line has to make sense to someone who has never driven in snow. Links are in links.ts.
// Each tab: a yellow key note, then groups (a small heading + a table and/or bullets), then optional buttons.
// A bullet is plain text, or a list of parts where some parts are inline links (a key from links.ts, or a phone number)
export type BulletPart = string | { text: string; linkKey?: keyof typeof links; phone?: string }
export type TabBullet = string | BulletPart[] // a plain string can use **double asterisks** for bold

// A table cell: plain text, or text with a dotted-underline phrase that opens the tire photo
export type LevelCell = string | (string | { tirePhotoText: string })[]

export interface TabGroup {
  heading?: string
  intro?: TabBullet // plain text (**double asterisks** make a phrase bold) or parts with inline links
  levels?: { level: string; twoWheelDrive: LevelCell; fourWheelDrive: LevelCell }[] // R1/R2/R3 table, one column per drivetrain
  levelsNote?: string // small gray note under the levels table
  bullets?: TabBullet[]
}

export interface GettingThereTab {
  id: string
  label: string
  keyPoint: string
  groups: TabGroup[]
  buttons?: { label: string; linkKey: keyof typeof links }[]
}

const tabs: GettingThereTab[] = [
  {
    id: 'chains',
    label: 'Chains',
    keyPoint: "Keep chains in your car the whole trip. You only put them on when you're told to.",
    groups: [
      {
        heading: 'When do I put them on?',
        intro: [
          "**When it snows**, Caltrans gives the road a chain control level: R1, R2 or R3. You'll see it on highway signs and on ",
          { text: 'QuickMap', linkKey: 'quickMap' },
          '. What each level means for your car:',
        ],
        levels: [
          { level: 'R1', twoWheelDrive: ['Chains, unless your tires say ', { tirePhotoText: '"M+S" (Mud and Snow)' }, ' on the side'], fourWheelDrive: 'Same as 2WD' },
          { level: 'R2', twoWheelDrive: 'Chains, even with M+S tires', fourWheelDrive: 'No chains if all 4 tires say M+S' },
          { level: 'R3', twoWheelDrive: 'Chains', fourWheelDrive: 'Chains' },
        ],
        levelsNote: 'Most all-season tires are marked M+S, but check the side of yours. Worn tires grip poorly in snow.',
        bullets: [
          "Not sure what you drive? Check your owner's manual.",
          'Signs give you about a mile to pull off and put them on, and the CHP will be at the checkpoint to check.',
          'Drive slowly with chains on. At the "End of Chain Control" sign, pull off and take them off.',
        ],
      },
      {
        heading: 'How do I put them on?',
        bullets: [
          ['They go on the drive wheels: the front tires on a front-wheel-drive car. ', { text: 'See the Caltrans chart', linkKey: 'caltransChainChart' }, '.'],
          "Some cars don't have room for chains. Check your owner's manual first.",
          'Pull fully off the road first, hazards on. A good spot is the SR-203 exit off US-395.',
          ['New to chains? ', { text: 'Watch a how-to video', linkKey: 'lesSchwabChains' }, '.'],
        ],
      },
      {
        heading: 'Where do I buy them?',
        bullets: [
          "Before you leave: Walmart, auto shops, or Amazon. Check that the size fits your tires.",
          'Forgot yours? At Mammoth, Norco (Goodyear), NAPA and Mammoth Chevron sell them.',
        ],
      },
    ],
  },
  {
    id: 'roads',
    label: 'Road info',
    keyPoint: 'Chain rules change with the weather. Check before you leave and again on the way.',
    groups: [
      {
        bullets: [
          ['Caltrans ', { text: 'QuickMap', linkKey: 'quickMap' }, ' shows chain controls, road closures and live cameras.'],
          ['Prefer a phone call? The Caltrans road hotline is ', { text: '800-427-7623', phone: '800-427-7623' }, '.'],
          ['Mammoth Mountain also posts its own ', { text: 'road conditions', linkKey: 'roadConditions' }, '.'],
          'The road signs always win over any website.',
        ],
      },
    ],
  },
  {
    id: 'tips',
    label: 'Tips',
    keyPoint: 'Leave early, keep your gas tank full, and slow down.',
    groups: [
      {
        bullets: [
          'Buy chains before you leave, matching the tire size on your sidewall. Practice once at home.',
          'Clear snow off the roof, hood and lights.',
          'Leave extra distance between you and the car ahead. Snow and ice make stopping take much longer.',
          'Black ice hides on bridges, in shade and at night.',
          "The last 45 minutes from Bishop (about 4,150 ft) to the town of Mammoth Lakes (about 8,000 ft) is a steady climb. If there's snow, you'll most likely hit it near the end, close to town. Town streets are plowed after storms.",
          'Street parking is not allowed Nov 1 to Apr 30.',
        ],
      },
    ],
    buttons: [{ label: 'Video: winter driving tips', linkKey: 'caltransWinterVideo' }],
  },
]

// The intro points to the box by its title, so both come from this one constant and always match
const toggleLabel = 'Winter driving info'

export const gettingThere = {
  title: 'Getting There',
  intro:
    `**It's a highway the whole way, not a mountain road.** 4WD is recommended but not required! A regular two-wheel-drive car can make the trip as long as you carry chains and put them on when highway signs say chains are required. No snow and no signs? No chains needed. Open **${toggleLabel}** below for chains, road conditions and tips.`,
  toggleLabel,
  tirePhotoAlt: 'The M+S marking stamped into the side of a tire',
  tirePhotoCaption: 'Look for M+S stamped on the side of the tire. It can also read MS, M/S, M-S or MUD AND SNOW.',
  sources: 'Sources: Caltrans, Visit Mammoth. General guidance only. Rules and conditions change, so always follow the road signs and the CHP. Each driver is responsible for their own vehicle and driving.',
  tabs,
}
