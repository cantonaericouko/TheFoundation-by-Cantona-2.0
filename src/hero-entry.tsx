import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'
import './hero.css'

/**
 * Hero content for The Foundation. Copy lives here, not in the component.
 * The host page's own <nav> stays in charge of navigation, so no `brand` is passed
 * (the component then skips its built-in navbar).
 */
const content: EliasProps = {
  sectionId: 'hero',
  // Deep links (e.g. /#faq) and reduced-motion visitors skip the splash and entrance animation
  reducedMotion: window.location.hash ? true : undefined,
  name: { first: 'Cantona', last: 'Ouko' },
  // CANTONA is 7 wide capitals on a line designed for 5 letters, so it is scaled to fit
  nameScale: { first: 0.55, last: 1 },
  intro: {
    roles: ['Rugby', 'Mentor', 'Biochemist'],
    headline: ['Every starter', 'was once', 'a walk-on.'],
    description:
      'The Foundation is a mentorship program for young rugby players, built on the road from a school pitch to a starting jersey, where education matters as much as the game.'
  },
  letter: {
    eyebrow: 'A letter to tomorrow',
    greeting: 'Dear tomorrow,',
    stamp: 'Seal & send',
    postmark: 'Tomorrow',
    seal: 'F',
    sealing: 'Sealed for tomorrow',
    messages: [
      'I will finish my homework before I touch the ball, and I will not skip the session.',
      'I will show up early, work on my weaker foot and help the youngest player in the squad.',
      'I will keep my word to my coach, my family and myself.',
      'I will train like a walk-on and play like a starter.'
    ],
    counter: 'Promise'
  },
  socialLinks: [
    { label: 'Interest list', href: 'https://tally.so/r/Eqk5oo' },
    { label: 'WhatsApp', href: 'https://wa.me/254797243706?text=Hi%2C%20I%27m%20interested%20in%20The%20Foundation' },
    { label: 'Email', href: 'mailto:thefoundationmentor@gmail.com' }
  ]
}

const mount = document.getElementById('foundation-hero')

if (mount) {
  createRoot(mount).render(
    <StrictMode>
      <Elias {...content} />
    </StrictMode>
  )
}
