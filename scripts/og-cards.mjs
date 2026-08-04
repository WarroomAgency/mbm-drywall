/**
 * Card definitions — one per page template. Kept beside the renderer so the
 * copy on a share card lives next to the design that draws it.
 *
 * Filenames here must match the map in src/layouts/Base.astro.
 */
import { services, cities } from '../src/data/site.js';

// Rotate real job photos so city cards aren't 12 identical images.
const POOL = ['kitchen', 'framing', 'ceiling', 'exterior', 'rough'];

const SERVICE_PHOTO = {
  'drywall-installation': 'ceiling',
  'drywall-finishing-taping': 'kitchen',
  'metal-stud-framing': 'framing',
  insulation: 'rough',
  'drywall-repair': 'rough',
  'popcorn-ceiling-removal': 'ceiling',
};

const SERVICE_KICKER = {
  'drywall-installation': 'Drywall Installation',
  'drywall-finishing-taping': 'Taping & Finishing',
  'metal-stud-framing': 'Metal Stud Framing',
  insulation: 'Insulation',
  'drywall-repair': 'Drywall Repair',
  'popcorn-ceiling-removal': 'Popcorn Ceiling Removal',
};

// Short, punchy headlines — a share card is read at thumbnail size, so these
// are deliberately shorter than the page's own H1.
const SERVICE_HEADLINE = {
  'drywall-installation': 'Hung straight,<br><em>flat and square.</em>',
  'drywall-finishing-taping': 'Level 5 walls with<br><em>nowhere to hide.</em>',
  'metal-stud-framing': 'Steel framing that<br><em>stays dead straight.</em>',
  insulation: 'Warmer, quieter,<br><em>cheaper to run.</em>',
  'drywall-repair': 'Repairs you<br><em>genuinely can’t find.</em>',
  'popcorn-ceiling-removal': 'Scrape the 70s<br><em>off your ceiling.</em>',
};

export const CARDS = [
  {
    file: 'default.jpg',
    kicker: 'Drywall Contractor',
    headline: 'Drywall done right<br><em>the first time.</em>',
    sub: 'Installation, finishing, framing and insulation across North County San Diego.',
    photo: 'kitchen',
    chips: ['Family owned', '12+ years', 'Free estimates'],
  },
  {
    file: 'services.jpg',
    kicker: 'Our Services',
    headline: 'From the studs<br><em>to the final sand.</em>',
    sub: 'Six trades, one crew, one company accountable for the finished wall.',
    photo: 'framing',
    chips: ['Residential', 'Commercial', 'Free estimates'],
  },
  {
    file: 'projects.jpg',
    kicker: 'Recent Work',
    headline: 'Real job sites.<br><em>Not stock photos.</em>',
    sub: 'Framing, board and finish from projects around North County San Diego.',
    photo: 'framing',
    chips: ['Remodels', 'New construction', 'Commercial'],
  },
  {
    file: 'about.jpg',
    kicker: 'About MBM Drywall',
    headline: 'A family business<br><em>that lives here.</em>',
    sub: 'Diego walks every estimate himself and runs the crew. That is why the work stays consistent.',
    photo: 'kitchen',
    chips: ['Escondido based', 'Owner on site', 'English & Spanish'],
  },
  {
    file: 'contact.jpg',
    kicker: 'Free Estimate',
    headline: 'Get a real number,<br><em>not a guess.</em>',
    sub: 'Call, text, or send a few photos. Most quotes go out within 24 hours.',
    photo: 'ceiling',
    chips: ['No obligation', 'Written quotes', 'Same-day reply'],
  },
  {
    file: 'service-areas.jpg',
    kicker: 'Service Area',
    headline: 'All of North<br><em>County San Diego.</em>',
    sub: 'Escondido, San Marcos, Vista, Carlsbad, Oceanside, Poway and beyond. No travel surcharge.',
    photo: 'exterior',
    chips: ['12 cities', 'No travel fee', 'Free estimates'],
  },
  ...services.map((s) => ({
    file: `service-${s.slug}.jpg`,
    kicker: SERVICE_KICKER[s.slug] ?? s.name,
    headline: SERVICE_HEADLINE[s.slug] ?? `${s.name}<br><em>done right.</em>`,
    sub: s.excerpt.length > 118 ? s.excerpt.slice(0, 115).trim() + '…' : s.excerpt,
    photo: SERVICE_PHOTO[s.slug] ?? 'kitchen',
    chips: ['North County SD', 'Free estimates'],
  })),
  ...cities.map((c, i) => ({
    file: `city-${c.slug}.jpg`,
    kicker: `${c.name}, California`,
    headline: `Drywall contractor<br><em>in ${c.name}.</em>`,
    sub: 'Installation, finishing, framing, insulation and repair — with no travel surcharge.',
    photo: POOL[i % POOL.length],
    chips: ['Free estimates', 'Residential & commercial'],
  })),
];
