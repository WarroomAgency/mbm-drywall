// ---------------------------------------------------------------------------
// Single source of truth for every piece of business data on the site.
// Change it here and it updates everywhere, including the SEO schema.
// ---------------------------------------------------------------------------

export const business = {
  name: 'MBM Drywall',
  legalName: 'MBM Drywall',
  owner: 'Diego Montes',
  tagline: 'Drywall Done Right the First Time',
  yearsExperience: 12,
  foundedYear: 2013,

  phone: '(760) 429-6182',
  phoneRaw: '+17604296182',
  phoneDigits: '7604296182',
  email: 'diego@mbmdrywall.com',

  // Service-area business: no storefront address is published.
  city: 'Escondido',
  region: 'CA',
  regionName: 'California',
  postalCode: '92025',
  country: 'US',
  areaLabel: 'North County, San Diego, CA',
  latitude: 33.1192,
  longitude: -117.0864,

  url: 'https://www.mbmdrywall.com',
  googleReviewsUrl: 'https://share.google/1r650wXknLvMz50VL',

  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61553087060665',
    instagram: 'https://www.instagram.com/mbm_drywall/',
  },

  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], open: '07:00', close: '17:00' },
    { days: ['Saturday'], open: '08:00', close: '14:00' },
  ],
  hoursDisplay: [
    { label: 'Monday – Friday', value: '7:00 AM – 5:00 PM' },
    { label: 'Saturday', value: '8:00 AM – 2:00 PM' },
    { label: 'Sunday', value: 'Closed' },
  ],

  // Trust markers. Verify each with Diego before launch — see README.
  trust: [
    { stat: '12+', label: 'Years in the field' },
    { stat: '500+', label: 'Rooms finished' },
    { stat: '100%', label: 'Family owned & operated' },
    { stat: '24hr', label: 'Typical quote turnaround' },
  ],
};

// ---------------------------------------------------------------------------
// SERVICES
// ---------------------------------------------------------------------------

export const services = [
  {
    slug: 'drywall-installation',
    name: 'Drywall Installation',
    short: 'Seamless Finishes',
    nav: 'Drywall Installation',
    icon: 'board',
    excerpt:
      'Precision hanging for new builds, additions and full remodels — square corners, tight seams and screw patterns that hold flat for decades.',
    metaTitle: 'Drywall Installation in San Diego County | MBM Drywall',
    metaDescription:
      'Drywall installation and hanging in Escondido and North County San Diego. New construction, remodels, additions and garages. Free estimates.',
    h1: 'Drywall Installation in North County San Diego',
    intro:
      'Hanging drywall looks simple until you have to live with the results. Gaps that are too wide eat joint compound and telegraph through paint. Screws set too deep tear the paper and lose their grip. Butt joints landing in the wrong place turn into a bulge you notice every time the afternoon light hits the wall.',
    body: [
      {
        h2: 'What a proper drywall installation actually involves',
        p: [
          'We start by checking the framing. Bowed studs, proud plates and out-of-plane joists get shimmed or planed before a single sheet goes up, because no amount of mud fixes a wall that was crooked to begin with.',
          'Sheets get laid out to minimize butt joints and land seams away from door and window corners, where movement causes cracks. We hang ceilings first, then walls, so the wall sheets support the ceiling edges. Screws are set to a consistent dimple depth with a drywall gun — never overdriven.',
        ],
      },
      {
        h2: 'The right board for the right room',
        p: [
          'Standard 1/2" board handles most living space. Ceilings get 5/8" or sag-resistant board so they stay flat between joists. Bathrooms, laundry rooms and anywhere behind tile get moisture-resistant or cement board. Garages sharing a wall with living space get 5/8" Type X for the fire assembly your inspector is going to check.',
          'We also handle 1/4" flexible board for curved walls and archways, and double-layer assemblies where a sound rating is specified.',
        ],
      },
      {
        h2: 'Built to pass inspection',
        p: [
          'On permitted work we hang to the fastener schedule the plans call for and leave the job ready for the nail inspection — no scrambling to add screws after the inspector flags it.',
        ],
      },
    ],
    bullets: [
      'New construction, ADUs and room additions',
      'Whole-home and single-room remodels',
      'Ceilings, including 5/8" and sag-resistant board',
      'Moisture-resistant board for baths and laundry',
      '5/8" Type X fire-rated garage and party walls',
      'Curved walls, archways and soffits',
      'Sound-rated double-layer assemblies',
      'Debris hauled out — we leave the site broom-clean',
    ],
    faqs: [
      {
        q: 'How long does drywall installation take?',
        a: 'A single room is usually hung in a day. An average 2,000 sq ft home takes two to three days to hang, then another three to five days for taping, coating and sanding since each coat has to dry. We give you a day-by-day schedule with your estimate.',
      },
      {
        q: 'Do you supply the drywall or do I?',
        a: 'Either works. Most homeowners have us supply and stock the material so there is one point of accountability, but if you have already bought board we are happy to hang it.',
      },
      {
        q: 'What thickness of drywall do I need?',
        a: 'Half-inch is standard for interior walls. Ceilings should be 5/8" or sag-resistant to stay flat. Garages that share a wall with living space typically require 5/8" Type X fire-rated board by code.',
      },
    ],
  },
  {
    slug: 'drywall-finishing-taping',
    name: 'Drywall Finishing & Taping',
    short: 'Detail-Oriented',
    nav: 'Finishing & Taping',
    icon: 'trowel',
    excerpt:
      'Tape, coat and sand to a true Level 4 or Level 5 finish — the difference between a wall that looks fine and a wall that looks flawless under raking light.',
    metaTitle: 'Drywall Taping & Finishing San Diego | MBM Drywall',
    metaDescription:
      'Drywall taping, mudding and finishing in North County San Diego. Level 4 and Level 5 smooth finishes with dust kept under control. Free estimates.',
    h1: 'Drywall Taping & Finishing',
    intro:
      'Finishing is where a drywall job is won or lost. Anyone can stick tape on a seam. Making 40 feet of wall read as one flat plane under a west-facing window at 5pm takes a feel for the mud that only comes from years of doing it.',
    body: [
      {
        h2: 'Understanding finish levels',
        p: [
          'The industry defines six finish levels, and quoting the wrong one is how homeowners end up disappointed. Level 4 is the standard for most walls — tape coat plus two coats over joints and screws, sanded smooth, ready for flat paint or texture.',
          'Level 5 adds a thin skim coat across the entire surface. You want it anywhere you have large windows, gloss or semi-gloss paint, or critical lighting like a hallway with wall sconces, because those conditions expose every joint that Level 4 leaves slightly proud.',
        ],
      },
      {
        h2: 'Texture matching that actually matches',
        p: [
          'Repair work lives or dies on texture matching. We spray and knock down orange peel, splatter and knockdown textures, and hand-apply skip trowel and Santa Fe finishes. On patches we test the pattern on a scrap board and hold it up against the existing wall before we ever touch the real surface.',
        ],
      },
      {
        h2: 'Dust control is part of the job',
        p: [
          'We sand with vacuum-assisted sanders and hang plastic containment on occupied homes. You should not be finding drywall dust on your baseboards three weeks after we leave.',
        ],
      },
    ],
    bullets: [
      'Level 4 finish for standard walls and ceilings',
      'Level 5 skim coat for critical lighting and gloss paint',
      'Tape, bed, block and skim — three-coat minimum',
      'Orange peel, knockdown and splatter texture spraying',
      'Skip trowel, Santa Fe and hand-applied textures',
      'Texture matching on patches and repairs',
      'Vacuum-assisted sanding and dust containment',
      'Corner bead, bullnose and archway detailing',
    ],
    faqs: [
      {
        q: 'What is the difference between Level 4 and Level 5 drywall finish?',
        a: 'Level 4 finishes the joints, corners and screw heads and sands them smooth — right for most walls getting flat paint or texture. Level 5 adds a skim coat over the entire surface so the whole wall has uniform porosity. Choose Level 5 for glossy paint, large windows, or any wall lit from a sharp angle.',
      },
      {
        q: 'Can you match my existing wall texture?',
        a: 'Yes. Orange peel, knockdown, skip trowel and Santa Fe are all textures we match regularly. We test the pattern on a sample board and compare it to your wall in the same lighting before applying it to the repair.',
      },
      {
        q: 'How much dust does drywall finishing create?',
        a: 'Less than you are picturing, if it is done right. We use vacuum-assisted sanding and seal off work areas with plastic on occupied homes, which catches the vast majority of the dust at the source.',
      },
    ],
  },
  {
    slug: 'metal-stud-framing',
    name: 'Metal Stud Framing',
    short: 'Structural Integrity',
    nav: 'Metal Stud Framing',
    icon: 'frame',
    excerpt:
      'Straight, plumb, dead-square light-gauge steel framing for commercial build-outs, soffits, chases and interior partitions.',
    metaTitle: 'Metal Stud Framing Contractor San Diego | MBM Drywall',
    metaDescription:
      'Light-gauge metal stud framing for commercial build-outs and remodels across North County San Diego. Partitions, soffits and chases. Free estimates.',
    h1: 'Metal Stud Framing in San Diego County',
    intro:
      'Steel does not warp, shrink, twist or feed termites. For commercial tenant improvements it is usually required outright, and on residential remodels it is often the smarter choice for soffits, chases and any wall that has to be perfectly straight.',
    body: [
      {
        h2: 'Where metal framing earns its keep',
        p: [
          'Commercial tenant improvements and office build-outs are almost always framed in steel, both for fire performance and because a 20-foot demising wall stays straight in a way lumber does not.',
          'On the residential side we use it for dropped ceilings, plumbing chases, curved feature walls, fireplace surrounds and any soffit where a bowed stud would show up as a wavy line across the room.',
        ],
      },
      {
        h2: 'Details that separate good framing from bad',
        p: [
          'Track gets laid to a laser line, not a chalk snap over a wavy slab. Studs are spaced true at 16" or 24" on center with the open side facing consistently so drywall screws always bite the same way. Openings get properly built headers and jamb studs rather than a stud shoved in sideways.',
          'Where a partition meets the underside of a structural deck we use slip track so building movement does not crack the drywall six months after you move in.',
        ],
      },
      {
        h2: 'Coordinated with the other trades',
        p: [
          'Punch-outs for electrical and plumbing get grommeted so conduit does not chafe on raw steel edges. We frame with the mechanical layout in hand so the plumber is not cutting up our work the week after.',
        ],
      },
    ],
    bullets: [
      'Commercial tenant improvements and office build-outs',
      'Interior partitions and demising walls',
      'Dropped ceilings, soffits and bulkheads',
      'Plumbing chases and mechanical enclosures',
      'Curved walls and radius feature framing',
      'Fire-rated and sound-rated wall assemblies',
      'Slip track at structural deck connections',
      'Laser-set layout on every run',
    ],
    faqs: [
      {
        q: 'Is metal stud framing better than wood?',
        a: 'For interior non-load-bearing walls, usually yes. Steel stays straight, will not rot or attract termites, is non-combustible, and comes in consistent dimensions. Wood still makes sense for load-bearing walls and where you need heavy blocking for cabinets or wall-mounted fixtures.',
      },
      {
        q: 'Do you frame commercial tenant improvements?',
        a: 'Yes — office suites, retail spaces, medical build-outs and warehouse offices throughout San Diego County. We work from your plans and coordinate with the other trades on schedule.',
      },
      {
        q: 'Can you hang heavy items on metal stud walls?',
        a: 'Absolutely, as long as we know where they are going. We install wood or steel backing in the wall during framing for TVs, cabinets, grab bars and shelving. Tell us the locations before we close up the wall and it costs almost nothing.',
      },
    ],
  },
  {
    slug: 'insulation',
    name: 'Insulation',
    short: 'Efficient Solutions',
    nav: 'Insulation',
    icon: 'insulation',
    excerpt:
      'Thermal and acoustic insulation installed to hit the R-value your plans call for — and to make the house quieter while it lowers the power bill.',
    metaTitle: 'Insulation Installation North County SD | MBM Drywall',
    metaDescription:
      'Batt and sound insulation in North County San Diego. Walls, ceilings, garages and interior sound control installed to Title 24 R-values.',
    h1: 'Insulation Installation in North County San Diego',
    intro:
      'Insulation is the cheapest comfort you will ever buy, and it is the one thing that becomes expensive to fix once the drywall is on. We install it properly before we close the walls — because we are the ones closing them.',
    body: [
      {
        h2: 'Thermal insulation that actually performs',
        p: [
          'An R-15 batt compressed into a 3.5" cavity or stuffed behind a wire does not deliver R-15. Gaps, compression and voids are what make the difference between the rating on the bag and the performance in your wall.',
          'We cut batts to fit each bay, split them around wiring and plumbing rather than crushing them, and fill the narrow spaces around windows and doors that installers routinely skip. California Title 24 sets the required values for new work in this climate zone, and we install to hit them.',
        ],
      },
      {
        h2: 'Sound insulation between rooms',
        p: [
          'Acoustic batts in interior walls are one of the highest-value upgrades in a remodel and almost nobody asks for them. Bedrooms sharing a wall with a living room, home offices, media rooms, laundry rooms and bathrooms all benefit noticeably.',
          'If quiet is a priority we can pair sound batts with resilient channel or a double layer of drywall for a meaningfully higher STC rating.',
        ],
      },
      {
        h2: 'Garages, ADUs and conversions',
        p: [
          'Garage conversions and ADUs are where insulation gets overlooked most often and matters most, because those spaces usually have more exterior wall per square foot than the rest of the house.',
        ],
      },
    ],
    bullets: [
      'Fiberglass and mineral wool batt installation',
      'Exterior wall, ceiling and floor insulation',
      'Title 24 compliant R-values for new construction',
      'Acoustic batts for interior sound control',
      'Garage, ADU and room addition insulation',
      'Sound assemblies with resilient channel',
      'Vapor barriers where required',
      'Installed and inspected before drywall goes up',
    ],
    faqs: [
      {
        q: 'What R-value do I need in San Diego?',
        a: 'For most of San Diego County, exterior 2x4 walls typically call for R-13 to R-15 and 2x6 walls R-19 to R-21, with ceilings considerably higher. The exact requirement comes from California Title 24 and depends on your climate zone and assembly. We confirm it against your plans before ordering.',
      },
      {
        q: 'Does insulation between interior rooms help with noise?',
        a: 'Yes, noticeably. Acoustic batts in an interior wall cut the airborne sound that passes between rooms. It is inexpensive while the wall is open and effectively impossible once the drywall is up, which is why we recommend deciding on it before we hang.',
      },
      {
        q: 'Do you insulate garage conversions and ADUs?',
        a: 'Regularly. Converted garages and ADUs usually have a high ratio of exterior wall to floor area, so they are among the spaces where good insulation makes the biggest difference in comfort and energy cost.',
      },
    ],
  },
  {
    slug: 'drywall-repair',
    name: 'Drywall Repair & Patching',
    short: 'Fast Fixes',
    nav: 'Drywall Repair',
    icon: 'patch',
    excerpt:
      'Water damage, cracks, holes and popped screws repaired and textured so the patch disappears instead of announcing itself.',
    metaTitle: 'Drywall Repair Near Me | Escondido, CA | MBM Drywall',
    metaDescription:
      'Fast drywall repair across North County San Diego. Water damage, holes, cracks and texture matching. Small jobs welcome. Free estimates.',
    h1: 'Drywall Repair in North County San Diego',
    intro:
      'A bad patch is worse than the hole. You see it every time you walk past — a slightly different sheen, a halo of texture that does not quite line up. Getting a repair to genuinely disappear is a finishing problem, not a patching problem.',
    body: [
      {
        h2: 'Water damage repair',
        p: [
          'Water-damaged drywall has to come out back to sound material and dry framing. Patching over a stain traps moisture and gives you mold instead of a repair. We cut back to the studs, confirm the cavity is dry, replace any ruined insulation, then hang, finish and texture.',
          'If the leak itself is still active, get a plumber or roofer in first. We will happily coordinate with them on timing.',
        ],
      },
      {
        h2: 'Cracks, holes and popped screws',
        p: [
          'Stress cracks above doorways and at wall-ceiling junctions usually come from framing movement, so we address them with mesh or paper tape and a proper three-coat finish rather than caulk, which will simply crack again.',
          'Nail and screw pops get re-fastened next to the failed fastener, not just filled. Filling them alone means they come back.',
        ],
      },
      {
        h2: 'Making the patch invisible',
        p: [
          'We feather compound well past the patch edge so there is no ridge, then match the surrounding texture on a test board before spraying the wall. On a repaint the patch should be genuinely impossible to locate.',
        ],
      },
    ],
    bullets: [
      'Water and leak damage repair',
      'Ceiling repair and re-texturing',
      'Holes from doorknobs, furniture and accidents',
      'Stress cracks at corners and doorways',
      'Nail and screw pop correction',
      'Access-panel and plumbing-cutout patching',
      'Texture matching on every repair',
      'Small jobs welcome — no minimum runaround',
    ],
    faqs: [
      {
        q: 'How much does drywall repair cost?',
        a: 'It depends on the size, the texture and how much of the surrounding wall has to be blended. Small patches are typically a half-day visit; larger water-damage repairs are quoted after we see it. We give you a firm number before any work starts — no hourly surprises.',
      },
      {
        q: 'Can you match my ceiling texture?',
        a: 'In nearly every case, yes. Knockdown, orange peel, splatter and hand textures are all matchable. Very old or unusual hand textures occasionally look best if we re-texture the full ceiling plane, and we will tell you honestly if that is the situation.',
      },
      {
        q: 'Do you take small drywall repair jobs?',
        a: 'Yes. Plenty of drywall companies will not return a call for a single patch. We will — small jobs are how a lot of our best long-term customers found us.',
      },
    ],
  },
  {
    slug: 'popcorn-ceiling-removal',
    name: 'Popcorn Ceiling Removal',
    short: 'Modern Ceilings',
    nav: 'Popcorn Ceiling Removal',
    icon: 'ceiling',
    excerpt:
      'Scrape, skim and refinish dated acoustic ceilings to a clean smooth or lightly textured surface — with the mess contained.',
    metaTitle: 'Popcorn Ceiling Removal San Diego | MBM Drywall',
    metaDescription:
      'Popcorn and acoustic ceiling removal across North County San Diego. Scraped, skimmed smooth and refinished with full containment. Free estimates.',
    h1: 'Popcorn Ceiling Removal in North County San Diego',
    intro:
      'Removing a popcorn ceiling is the single fastest way to make a 1970s or 80s house feel current. It is also messy, tedious work that homeowners almost universally regret starting themselves.',
    body: [
      {
        h2: 'Containment first',
        p: [
          'Before any scraping starts we mask floors and walls, seal doorways and cover anything staying in the room. The scraped material comes off wet and heavy, and it goes into bags rather than into your carpet.',
        ],
      },
      {
        h2: 'Scrape, then actually refinish',
        p: [
          'Scraping is only the first half. What is underneath is unfinished ceiling board with taped joints that were never meant to be seen, so it needs skim coating to become a flat, paint-ready surface.',
          'Most customers go smooth. A very light knockdown or orange peel is a good option if the original framing is uneven, since a small amount of texture forgives what a mirror-smooth ceiling would put on display.',
        ],
      },
      {
        h2: 'A note on ceilings from before 1980',
        p: [
          'Acoustic ceiling texture applied before the early 1980s can contain asbestos. If your home is from that era, have the material tested by a certified lab before anyone disturbs it. Testing is inexpensive. If it comes back positive, the removal is a licensed abatement job and we will point you to a qualified abatement contractor — we will not scrape it.',
        ],
      },
    ],
    bullets: [
      'Full floor, wall and doorway containment',
      'Wet-scrape removal to limit airborne dust',
      'Skim coating to a smooth, paint-ready ceiling',
      'Light knockdown or orange peel as an alternative',
      'Repair of joints and damage exposed by scraping',
      'Debris bagged and hauled off site',
      'Single rooms or whole homes',
      'Pre-1980 homes: we advise testing before we touch it',
    ],
    faqs: [
      {
        q: 'How long does popcorn ceiling removal take?',
        a: 'A single average bedroom is usually a one-day scrape plus two or three more days of skim coats and sanding, since each coat has to dry. A whole house runs about a week to ten days depending on square footage.',
      },
      {
        q: 'Is popcorn ceiling removal messy?',
        a: 'It is inherently messy work, which is exactly why containment matters. With floors and doorways properly sealed and wet-scraping instead of dry, the mess stays in the room being worked on.',
      },
      {
        q: 'What if my popcorn ceiling contains asbestos?',
        a: 'If your home was built before roughly 1980, have the texture lab-tested before it is disturbed. If the test is positive, removal legally requires a licensed asbestos abatement contractor — we do not perform abatement, but we can refer you to someone who does and finish the ceiling afterward.',
      },
    ],
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

// The four headline services shown on the homepage grid, matching the
// original site's "Featured Services" section.
export const featuredSlugs = [
  'drywall-installation',
  'drywall-finishing-taping',
  'metal-stud-framing',
  'insulation',
];

// ---------------------------------------------------------------------------
// SERVICE AREA — one landing page per city
// ---------------------------------------------------------------------------

export const cities = [
  {
    slug: 'escondido',
    name: 'Escondido',
    county: 'San Diego County',
    zips: ['92025', '92026', '92027', '92029'],
    blurb:
      'Home base. Escondido is where MBM Drywall started and where a large share of our work still is — from mid-century homes off Grand Avenue to new construction out toward Hidden Meadows.',
    localNote:
      'A lot of Escondido housing stock is 1960s–80s, which means popcorn ceilings, hand textures that need careful matching, and older framing that has moved. We plan for that instead of being surprised by it.',
    neighborhoods: ['Downtown Escondido', 'Hidden Meadows', 'Felicita', 'Rincon del Diablo', 'Old Escondido', 'Harmony Grove'],
  },
  {
    slug: 'san-marcos',
    name: 'San Marcos',
    county: 'San Diego County',
    zips: ['92069', '92078', '92096'],
    blurb:
      'San Marcos runs from established neighborhoods near the old town center to newer master-planned tracts in San Elijo Hills, and we work across all of it.',
    localNote:
      'Newer San Marcos construction is heavy on tall great-room walls and open plans, where long unbroken drywall runs make finish quality obvious. Those are the walls that earn a Level 5.',
    neighborhoods: ['San Elijo Hills', 'Lake San Marcos', 'Richmar', 'Discovery Hills', 'Twin Oaks Valley'],
  },
  {
    slug: 'vista',
    name: 'Vista',
    county: 'San Diego County',
    zips: ['92081', '92083', '92084'],
    blurb:
      'Vista mixes older ranch homes, a busy remodel market and a real industrial and light-commercial base — so we do everything here from single patches to full metal stud build-outs.',
    localNote:
      'Vista has one of the more active commercial corridors in North County. Tenant improvements in the business park areas are a regular part of our schedule.',
    neighborhoods: ['Shadowridge', 'Vista Business Park', 'Downtown Vista', 'Buena Vista', 'Foothill'],
  },
  {
    slug: 'carlsbad',
    name: 'Carlsbad',
    county: 'San Diego County',
    zips: ['92008', '92009', '92010', '92011'],
    blurb:
      'Carlsbad customers tend to expect a high standard of finish, and coastal homes bring their own considerations. Both suit how we work.',
    localNote:
      'Near the coast, moisture-resistant board in baths and laundry rooms is not optional, and salt air is unforgiving of corner bead that was not installed properly. We spec accordingly.',
    neighborhoods: ['La Costa', 'Bressi Ranch', 'Aviara', 'Olde Carlsbad', 'Calavera Hills', 'Carlsbad Village'],
  },
  {
    slug: 'oceanside',
    name: 'Oceanside',
    county: 'San Diego County',
    zips: ['92054', '92056', '92057', '92058'],
    blurb:
      'Oceanside has one of the most active remodel markets in North County, and we work throughout the city from South O to the Rancho del Oro corridor.',
    localNote:
      'Oceanside has a lot of homes from the 60s and 70s coming up for renovation right now — popcorn ceiling removal and full re-texture jobs are common here.',
    neighborhoods: ['South Oceanside', 'Rancho del Oro', 'Fire Mountain', 'Ocean Hills', 'Downtown Oceanside'],
  },
  {
    slug: 'poway',
    name: 'Poway',
    county: 'San Diego County',
    zips: ['92064', '92074'],
    blurb: 'Poway homes tend to be larger with generous ceiling heights, which puts extra weight on framing accuracy and finish quality.',
    localNote:
      'Vaulted ceilings and two-story entries are common in Poway. Those are the surfaces where light rakes across the plane and a Level 5 finish earns its cost.',
    neighborhoods: ['Green Valley', 'Old Poway', 'Garden Road', 'Bridlewood', 'Stoneridge'],
  },
  {
    slug: 'rancho-bernardo',
    name: 'Rancho Bernardo',
    county: 'San Diego County',
    zips: ['92127', '92128'],
    blurb:
      'Rancho Bernardo and the 4S Ranch area combine long-established neighborhoods with newer development, and we handle both remodels and new work throughout.',
    localNote:
      'Older RB homes frequently have acoustic ceilings and dated wall textures. Newer 4S Ranch construction is more often about additions, ADUs and finish upgrades.',
    neighborhoods: ['4S Ranch', 'Westwood', 'Bernardo Heights', 'Oaks North', 'Del Norte'],
  },
  {
    slug: 'encinitas',
    name: 'Encinitas',
    county: 'San Diego County',
    zips: ['92007', '92023', '92024'],
    blurb:
      'Encinitas remodels lean design-forward — smooth walls, clean reveals, square corners. That is finish work, and finish work is what we are known for.',
    localNote:
      'Smooth Level 5 walls are far more common in Encinitas than the county average, along with details like bullnose corners and flush baseboard reveals.',
    neighborhoods: ['Leucadia', 'Cardiff-by-the-Sea', 'Olivenhain', 'Village Park', 'Downtown Encinitas'],
  },
  {
    slug: 'ramona',
    name: 'Ramona',
    county: 'San Diego County',
    zips: ['92065'],
    blurb:
      'Ramona means larger lots, custom homes, ADUs and outbuildings — plus plenty of owner-builder projects that need a reliable drywall crew.',
    localNote:
      'We work regularly on Ramona ADUs, garage conversions and detached shops. Rural properties often need extra coordination on material delivery, and we plan the stocking around it.',
    neighborhoods: ['San Diego Country Estates', 'Downtown Ramona', 'Mt. Woodson', 'Highland Valley'],
  },
  {
    slug: 'valley-center',
    name: 'Valley Center',
    county: 'San Diego County',
    zips: ['92082'],
    blurb: 'Valley Center custom homes, additions and agricultural outbuildings are well within our regular service radius.',
    localNote:
      'Long driveways and rural access are normal here. We handle material staging so board is not sitting in the weather waiting on a crew.',
    neighborhoods: ['Woods Valley', 'Cole Grade', 'Lilac', 'Hellhole Canyon'],
  },
  {
    slug: 'fallbrook',
    name: 'Fallbrook',
    county: 'San Diego County',
    zips: ['92028'],
    blurb:
      'Fallbrook has a strong custom-home and remodel market, and we cover it as part of our regular North County service area.',
    localNote:
      'Older Fallbrook homes often carry heavy hand textures that take real skill to match on a repair. That is exactly the kind of work we prefer.',
    neighborhoods: ['Downtown Fallbrook', 'Gird Valley', 'Morro Hills', 'Winterwarm'],
  },
  {
    slug: 'san-diego',
    name: 'San Diego',
    county: 'San Diego County',
    zips: ['92101', '92109', '92117', '92126', '92131'],
    blurb:
      'While North County is our core, we take residential and commercial work throughout the City of San Diego as our schedule allows.',
    localNote:
      'For projects inside the city we handle both residential remodels and commercial tenant improvements. Reach out with the address and scope and we will confirm availability.',
    neighborhoods: ['Mira Mesa', 'Scripps Ranch', 'Clairemont', 'Kearny Mesa', 'North Park', 'Point Loma'],
  },
];

export const cityBySlug = Object.fromEntries(cities.map((c) => [c.slug, c]));

// ---------------------------------------------------------------------------
// PROJECTS — real photos from MBM job sites
// ---------------------------------------------------------------------------

export const projects = [
  {
    id: 'fireplace-feature-wall',
    image: 'metal-stud-framing-fireplace-wall.jpg',
    title: 'Metal Stud Feature Wall Over Stone Fireplace',
    category: 'Metal Stud Framing',
    tags: ['framing', 'remodel'],
    location: 'North County San Diego',
    description:
      'Light-gauge steel framing built out over a dated floor-to-ceiling stone fireplace, with niches framed for a television and display shelving. Furring the wall forward let us bring the whole plane flat and square without demolishing the original masonry.',
    alt: 'Metal stud framing installed over a stone fireplace wall to create a flat feature wall with built-in niches',
  },
  {
    id: 'whole-home-rough-in',
    image: 'wood-framing-remodel-rough-in.jpg',
    title: 'Whole-Home Remodel, Ready to Hang',
    category: 'Drywall Installation',
    tags: ['installation', 'remodel'],
    location: 'North County San Diego',
    description:
      'A full interior remodel taken back to the studs, with electrical and plumbing rough-in complete and inspected. Walking the framing before board arrives is when we catch the bowed studs and missing backing that would otherwise show up in the finished wall.',
    alt: 'Interior of a home remodel taken back to wood studs with electrical and plumbing rough-in complete, ready for drywall',
  },
  {
    id: 'ceiling-installation',
    image: 'drywall-ceiling-installation.jpg',
    title: 'Board on Site, Ready to Hang',
    category: 'Drywall Installation',
    tags: ['installation', 'ceilings'],
    location: 'North County San Diego',
    description:
      'Sheet stocked in place ahead of the hang, in a room with floor-to-ceiling glazing and recessed lighting overhead. Stocking board into the room it belongs in — rather than a single pile by the door — is what keeps a crew moving on day one.',
    alt: 'Sheet of drywall stocked and ready to hang in a room with large black-framed windows',
  },
  {
    id: 'new-construction-exterior',
    image: 'new-construction-exterior-north-county.jpg',
    title: 'New Construction, Interior Package',
    category: 'New Construction',
    tags: ['installation', 'new-construction'],
    location: 'North County San Diego',
    description:
      'Single-story new build where MBM handled the complete interior package — insulation, hanging, taping and finish — coordinated around the exterior trades to keep the overall schedule intact.',
    alt: 'Single-story new construction home in North County San Diego with fresh stucco and windows installed',
  },
  {
    id: 'finished-kitchen',
    image: 'finished-kitchen-smooth-walls.jpg',
    title: 'Smooth-Finish Kitchen and Great Room',
    category: 'Finishing',
    tags: ['finishing', 'remodel'],
    location: 'North County San Diego',
    description:
      'Level 5 smooth finish throughout an open kitchen and great room. With recessed lighting washing down the walls and a stone slab backsplash running to the ceiling, there is nowhere for a proud joint to hide.',
    alt: 'Finished modern kitchen with smooth Level 5 drywall walls, stone island and recessed lighting',
  },
];

// ---------------------------------------------------------------------------
// PROCESS
// ---------------------------------------------------------------------------

export const process = [
  {
    step: '01',
    title: 'Tell us about the job',
    body: 'Call, text or send photos through the form. Photos of the space get us to an accurate number far faster than a description can.',
  },
  {
    step: '02',
    title: 'Free on-site estimate',
    body: 'Diego walks the job himself, takes measurements, and talks through finish level, texture and schedule. You get a written quote — no ballpark that changes later.',
  },
  {
    step: '03',
    title: 'We schedule and stock',
    body: 'You get a start date and a realistic day-by-day plan. Material is delivered and stocked so the crew is productive from hour one.',
  },
  {
    step: '04',
    title: 'The work gets done clean',
    body: 'Floors covered, work areas contained, vacuum-assisted sanding. We show up when we say we will and we clean up every single day.',
  },
  {
    step: '05',
    title: 'Walk it together',
    body: 'We walk the finished job with you under the lighting conditions that matter. Anything you flag gets corrected before we call it done.',
  },
];

// ---------------------------------------------------------------------------
// GENERAL FAQs (homepage + FAQPage schema)
// ---------------------------------------------------------------------------

export const faqs = [
  {
    q: 'What areas does MBM Drywall serve?',
    a: 'We serve North County San Diego and the surrounding region, including Escondido, San Marcos, Vista, Carlsbad, Oceanside, Poway, Rancho Bernardo, Encinitas, Ramona, Valley Center and Fallbrook, plus the City of San Diego. If you are not sure whether you are in range, call — the answer is usually yes.',
  },
  {
    q: 'Do you give free estimates?',
    a: 'Yes. Estimates are free, and Diego walks the job himself rather than sending a salesperson. Most quotes go out within 24 hours of the walkthrough.',
  },
  {
    q: 'Do you handle both residential and commercial work?',
    a: 'Both. Residential remodels, additions, ADUs and new construction on one side; commercial tenant improvements, office build-outs and metal stud partitions on the other.',
  },
  {
    q: 'How much does drywall work cost in San Diego?',
    a: 'Cost depends on square footage, finish level, texture, ceiling height and access. A small repair is a very different job from a Level 5 finish on a two-story entry. Rather than quote a misleading per-foot average, we look at the actual space and give you a firm written number.',
  },
  {
    q: 'How long will my drywall project take?',
    a: 'A single-room hang and finish is typically three to five working days, because each coat of compound has to dry before the next one goes on. A full home runs one to three weeks depending on size. You get a day-by-day schedule with your estimate.',
  },
  {
    q: 'Do you clean up after the job?',
    a: 'Every day, not just at the end. Floors get covered, work areas get contained, sanding is vacuum-assisted, and debris leaves with us. Job-site cleanliness is one of the things customers mention most.',
  },
  {
    q: 'Can you match my existing texture?',
    a: 'Yes — orange peel, knockdown, splatter, skip trowel and Santa Fe are all textures we match regularly. We test the match on a sample board against your wall before touching the actual repair.',
  },
  {
    q: 'Do you take small jobs?',
    a: 'We do. A single patch, one ceiling, one closet — small jobs are welcome, and a lot of our long-term customers started with one.',
  },
];

// ---------------------------------------------------------------------------
// REVIEWS
//
// Google does not allow review text to be scraped, and inventing testimonials
// would be both dishonest and a manual-action risk. Paste real reviews from
// the Google Business Profile here and they render automatically; leave the
// array empty and the site shows a "read our reviews on Google" panel instead.
//
// Example entry:
//   { author: 'Jane R.', meta: 'Escondido · Google review', rating: 5,
//     text: 'Diego and his crew were on time every day...' },
//
// NOTE: do NOT add aggregateRating schema unless the star average and review
// count are real and visible on the page. See README.
// ---------------------------------------------------------------------------

export const reviews = [];

// ---------------------------------------------------------------------------
// NAVIGATION
// ---------------------------------------------------------------------------

export const primaryNav = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: services.map((s) => ({ label: s.nav, href: `/services/${s.slug}` })),
  },
  {
    label: 'Service Areas',
    href: '/service-areas',
    children: cities.slice(0, 8).map((c) => ({ label: c.name, href: `/drywall-contractor/${c.slug}` })),
  },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
