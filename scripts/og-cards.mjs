/**
 * Card definitions — one per page template. Kept beside the renderer so the
 * copy on a share card lives next to the design that draws it.
 *
 * Filenames here must match the map in src/layouts/Base.astro.
 */
import { services, cities } from '../src/data/site.js';

// Rotate real job photos so city cards aren't 12 identical images.
const POOL = ['kitchen', 'framing', 'ceiling', 'exterior', 'rough'];

// ---------------------------------------------------------------------------
// Photo pairs for design B (the split card).
//
// IMPORTANT: only `before` + `after` are a genuine matched pair — the same room
// photographed at two stages. Everywhere else the two photos are different
// jobs, so their captions describe *what each photo shows* ("Framing",
// "Level 5 finish") rather than "Before"/"After". Captioning unrelated photos
// Before/After would imply a same-job transformation that did not happen.
// ---------------------------------------------------------------------------
const PAIRS = {
  genuineBeforeAfter: { pair: ['before', 'after'], pairLabels: ['Before', 'After'] },
  framingToFinish: { pair: ['framing', 'kitchen'], pairLabels: ['Framing', 'Level 5 finish'] },
  roughToFinish: { pair: ['rough', 'kitchen'], pairLabels: ['Rough-in', 'Finished'] },
  installToFinish: { pair: ['ceiling', 'kitchen'], pairLabels: ['Install', 'Finished'] },
  newBuild: { pair: ['exterior', 'kitchen'], pairLabels: ['New build', 'Finished'] },
};

const SERVICE_PHOTO = {
  'drywall-installation': 'ceiling',
  'drywall-finishing-taping': 'kitchen',
  'metal-stud-framing': 'framing',
  insulation: 'rough',
  'drywall-repair': 'rough',
  'popcorn-ceiling-removal': 'ceiling',
};

const SERVICE_PAIR = {
  'drywall-installation': 'roughToFinish',
  'drywall-finishing-taping': 'installToFinish',
  'metal-stud-framing': 'framingToFinish',
  insulation: 'roughToFinish',
  'drywall-repair': 'genuineBeforeAfter',
  'popcorn-ceiling-removal': 'genuineBeforeAfter',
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
    ...PAIRS.genuineBeforeAfter,
  },
  {
    file: 'services.jpg',
    kicker: 'Our Services',
    headline: 'From the studs<br><em>to the final sand.</em>',
    sub: 'Six trades, one crew, one company accountable for the finished wall.',
    photo: 'framing',
    chips: ['Residential', 'Commercial', 'Free estimates'],
    ...PAIRS.framingToFinish,
  },
  {
    file: 'projects.jpg',
    kicker: 'Recent Work',
    headline: 'Real job sites.<br><em>Not stock photos.</em>',
    sub: 'Framing, board and finish from projects around North County San Diego.',
    photo: 'framing',
    chips: ['Remodels', 'New construction', 'Commercial'],
    ...PAIRS.roughToFinish,
  },
  {
    file: 'about.jpg',
    kicker: 'About MBM Drywall',
    headline: 'A family business<br><em>that lives here.</em>',
    sub: 'Diego walks every estimate himself and runs the crew. That is why the work stays consistent.',
    photo: 'kitchen',
    chips: ['Escondido based', 'Owner on site', 'English & Spanish'],
    ...PAIRS.genuineBeforeAfter,
  },
  {
    file: 'contact.jpg',
    kicker: 'Free Estimate',
    headline: 'Get a real number,<br><em>not a guess.</em>',
    sub: 'Call, text, or send a few photos. Most quotes go out within 24 hours.',
    photo: 'ceiling',
    chips: ['No obligation', 'Written quotes', 'Same-day reply'],
    ...PAIRS.installToFinish,
  },
  {
    file: 'service-areas.jpg',
    kicker: 'Service Area',
    headline: 'All of North<br><em>County San Diego.</em>',
    sub: 'Escondido, San Marcos, Vista, Carlsbad, Oceanside, Poway and beyond. No travel surcharge.',
    photo: 'exterior',
    chips: ['12 cities', 'No travel fee', 'Free estimates'],
    ...PAIRS.newBuild,
  },
  ...services.map((s) => ({
    file: `service-${s.slug}.jpg`,
    kicker: SERVICE_KICKER[s.slug] ?? s.name,
    headline: SERVICE_HEADLINE[s.slug] ?? `${s.name}<br><em>done right.</em>`,
    sub: s.excerpt.length > 118 ? s.excerpt.slice(0, 115).trim() + '…' : s.excerpt,
    photo: SERVICE_PHOTO[s.slug] ?? 'kitchen',
    chips: ['North County SD', 'Free estimates'],
    ...PAIRS[SERVICE_PAIR[s.slug] ?? 'genuineBeforeAfter'],
  })),
  ...cities.map((c, i) => ({
    file: `city-${c.slug}.jpg`,
    kicker: `${c.name}, California`,
    headline: `Drywall contractor<br><em>in ${c.name}.</em>`,
    sub: 'Installation, finishing, framing, insulation and repair — with no travel surcharge.',
    photo: POOL[i % POOL.length],
    chips: ['Free estimates', 'Residential & commercial'],
    // Rotate the pairing so neighbouring city cards don't look identical.
    ...PAIRS[['genuineBeforeAfter', 'framingToFinish', 'roughToFinish', 'installToFinish'][i % 4]],
  })),
];
