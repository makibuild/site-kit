import type { EventsSite, Space } from '../lib/types';
import hero from '../assets/events/hero.jpg';
import banquet from '../assets/events/banquet.jpg';
import courtyardPlan from '../assets/events/courtyard-plan.svg';
import conservatoryPlan from '../assets/events/conservatory-plan.svg';

const spaces: Space[] = [
  {
    id: 'pavilion',
    name: 'The Main Glass Pavilion',
    shortName: 'Pavilion',
    weekday: 115000,
    weekend: 145000,
    capacity: 'up to 220 banquet',
    ratesNote: 'Up to 220 banquet, preparation suite included',
    optionNote: 'up to 220',
    panel: {
      image: {
        src: banquet,
        alt: 'The Main Glass Pavilion dressed with long ivory banquet tables and warm pendant light',
      },
      text: 'Our flagship climate-controlled hall framed in matte charcoal steel and floor-to-ceiling glass. High timber trusses support custom floral rigging and warm architectural dimming without distracting pillars.',
      specs: [
        { label: 'Floor area', value: '410 m² (7.2 m clear ceiling)' },
        { label: 'Banquet / Theater / Cocktail', value: '220 / 280 / 320 guests' },
        { label: 'Preparation suite', value: 'Private suite with ensuite lounge included' },
      ],
    },
  },
  {
    id: 'courtyard',
    name: 'The Courtyard Lawn',
    shortName: 'Courtyard',
    weekday: 75000,
    weekend: 95000,
    capacity: 'up to 150 seated',
    ratesNote: 'Up to 150 seated ceremony or 220 cocktail',
    optionNote: 'up to 150',
    panel: {
      image: {
        src: courtyardPlan,
        alt: 'Layout plan of The Courtyard Lawn showing ceremony stage, central aisle and perimeter greenery',
      },
      text: 'Honed limestone pathways framing level manicured turf directly outside the Glass Pavilion doors. Designed for late-afternoon garden ceremonies, sunset welcome drinks and open-air cocktail hours.',
      specs: [
        { label: 'Outdoor area', value: '620 m² stone and lawn' },
        { label: 'Ceremony / Cocktail', value: '150 / 220 guests' },
        { label: 'Weather contingency', value: 'Seamless indoor transition into pavilion' },
      ],
    },
  },
  {
    id: 'conservatory',
    name: 'The Conservatory Room',
    shortName: 'Conservatory',
    weekday: 48000,
    weekend: 62000,
    capacity: 'up to 48 private dining',
    ratesNote: 'Up to 48 plated private dining or 40 boardroom',
    optionNote: 'up to 48',
    panel: {
      image: {
        src: conservatoryPlan,
        alt: 'Plan of The Conservatory Room showing a long honed walnut table and garden glass facade',
      },
      text: 'An intimate sunlit wing overlooking the northern pines. Tailored for executive leadership retreats, intimate plated family dinners and private product presentations.',
      specs: [
        { label: 'Floor area', value: '135 m² climate-controlled' },
        { label: 'Plated dining / Boardroom', value: '48 / 40 guests' },
        { label: 'Built-in AV', value: 'Concealed 4K display and acoustic panels' },
      ],
    },
  },
  {
    id: 'estate',
    name: 'Full Estate Exclusive',
    shortName: 'Full Estate',
    weekday: 185000,
    weekend: 230000,
    capacity: 'all three spaces',
    ratesNote: 'Pavilion, Courtyard Lawn and Conservatory combined',
    optionNote: 'all three spaces',
  },
];

export const events: EventsSite = {
  template: 'events',
  basePath: '/events',
  name: 'Silang Pavilion',
  description:
    'Silang Pavilion is a private highland estate in Silang, Cavite with a glass pavilion, courtyard lawn and conservatory for weddings, summits and dinners of 40 to 220 guests.',
  schemaType: 'EventVenue',
  priceRange: '₱48,000 to ₱230,000 venue hire',
  themeColor: '#15181C',
  mark: `<svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#15181C"/><rect x="12" y="18" width="40" height="28" fill="none" stroke="#D9C39E" stroke-width="2.8"/><line x1="25" y1="18" x2="25" y2="46" stroke="#D9C39E" stroke-width="2"/><line x1="39" y1="18" x2="39" y2="46" stroke="#D9C39E" stroke-width="2"/><line x1="8" y1="18" x2="56" y2="18" stroke="#F7F5F0" stroke-width="3"/></svg>`,
  favicon: '/favicons/events.svg',
  shareImage: {
    path: '/og/events.jpg',
    alt: 'Silang Pavilion: a glass pavilion for gatherings that linger.',
  },
  nav: [
    { label: 'Home', path: '/' },
    { label: 'Spaces', path: '/spaces' },
    { label: 'Packages', path: '/packages' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Inquire', path: '/inquire' },
  ],
  address: {
    lines: ['Ridgeview Estate Road, Barangay Biga', 'Silang, Cavite 4118'],
    street: 'Ridgeview Estate Road, Barangay Biga',
    locality: 'Silang',
    region: 'Cavite',
    postalCode: '4118',
    country: 'PH',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Silang+Cavite',
  openingHours: [
    { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '09:00', closes: '17:00' },
  ],
  utcOffset: 480,
  contact: {
    email: 'events@silangpavilion.example',
    messenger: 'silangpavilion',
  },
  lead: { subject: 'Venue inquiry from the website' },
  footerLines: [['Ridgeview Estate Road', 'Silang, Cavite 4118', 'Ocular visits: Tuesday to Sunday']],
  demo: {
    kind: 'venue',
    examples: 'spaces, capacities and rates',
    footerNote: 'Example spaces, capacities and rates are for demonstration only.',
  },
  maxCapacity: 320,
  spaces,

  home: {
    page: {
      title: 'Silang Pavilion: a glass events pavilion in Silang, Cavite',
      description:
        'A private highland estate in Silang, Cavite for weddings, executive summits and candlelit dinners for 40 to 220 guests. Venue hire rates are published online.',
    },
    hero: {
      heading: 'An architectural glass pavilion for gatherings that linger.',
      lead: 'Private highland estate in Silang, Cavite hosting weddings, executive summits and candlelit dinners for 40 to 220 guests.',
      cta: 'Schedule an ocular visit',
      image: {
        src: hero,
        alt: 'Glass and charcoal steel events pavilion glowing warmly at dusk amidst manicured highland gardens',
      },
    },
    feature: {
      heading: 'One event per day across three connected spaces',
      paragraphs: [
        'When you reserve Silang Pavilion, your celebration or summit holds exclusive access to the estate. Guests move easily from sunset cocktails on the Courtyard Lawn into the climate-controlled Glass Pavilion without sharing parking or corridors with another group.',
        'Clear venue hire fees, full floor plans and technical specifications are published online so couples and event directors can plan with precision.',
      ],
      link: 'Inspect spaces, capacities and floor plans',
      image: {
        src: banquet,
        alt: 'Candlelit ivory banquet tables inside the glass pavilion at dusk with understated white floral runners',
      },
    },
    occasions: [
      {
        title: 'Weddings and receptions',
        text: 'Garden ceremony lawn, private bridal preparation suite and high-ceiling glass banquet hall for up to 220 seated guests.',
      },
      {
        title: 'Corporate summits and offsites',
        text: 'Quiet acoustic glazing, dual fibre lines, dedicated catering load-in and breakout seating in the Conservatory Room.',
      },
      {
        title: 'Private milestone dinners',
        text: 'Intimate long-table anniversaries, family gatherings and brand launches hosted in the 48-seat Conservatory overlooking the ridge.',
      },
    ],
    cta: {
      heading: 'Transparent venue hire with clear technical inclusions',
      text: 'Review weekday and weekend estate rates, setup hours and standby power details before booking a site walkthrough.',
      button: 'View venue packages',
    },
  },

  spacesPage: {
    page: {
      title: 'Spaces at Silang Pavilion: capacities, floor plans and specifications',
      description:
        'Capacities, floor areas and floor plans for the Main Glass Pavilion, Courtyard Lawn and Conservatory Room at Silang Pavilion.',
    },
    heading: 'Three distinct settings across one quiet ridge',
    intro:
      'Select a space below to review seating capacities, dimensions and architectural layout before planning your guest list.',
    cta: 'See venue hire rates',
    infrastructure: {
      heading: 'Built for smooth production behind the scenes',
      intro: 'Practical estate infrastructure designed with caterers, stylists and technical directors in mind.',
      items: [
        {
          title: 'Full standby power',
          text: 'Silent 250 kVA automatic generator backing air conditioning, kitchen power and stage lighting.',
        },
        {
          title: 'Dedicated service drive',
          text: 'Level rear load-in bay with covered catering prep kitchen completely separated from guest arrival.',
        },
        {
          title: 'Parking for 95 vehicles',
          text: 'Paved, well-lit estate parking with uniformed marshals stationed from ingress through last departure.',
        },
      ],
    },
  },

  packagesPage: {
    page: {
      title: 'Venue hire rates at Silang Pavilion, with an estimator',
      description:
        'Weekday and weekend venue hire rates in Philippine pesos for each space at Silang Pavilion, plus an estimator for five-hour and full-day events.',
    },
    heading: 'Clear venue hire rates',
    intro:
      'Every booking includes four hours of vendor ingress, two hours of egress, full air conditioning, standby power and parking marshals.',
    table: {
      heading: 'Standard five-hour event hire',
      intro:
        'Venue-only rates in Philippine pesos. You may bring our accredited caterers or an approved outside caterer with a flat kitchen fee.',
      weekdayLabel: 'Mon to Thu',
      weekendLabel: 'Fri to Sun',
    },
    estimator: {
      heading: 'Estimate your venue hire',
      intro: 'Configure your preferred space, day of the week and event duration for an instant baseline figure.',
      blocks: [
        { id: 'standard', label: '5 hours (standard)', extra: 0, text: '5-hour event block plus 4-hour setup' },
        { id: 'extended', label: '8 hours (full day)', extra: 28000, text: '8-hour event block plus 4-hour setup' },
      ],
      suffix: 'Includes standby generator and valet marshals.',
      cta: 'Check date availability',
    },
  },

  galleryPage: {
    page: {
      title: 'Gallery: Silang Pavilion at dusk and in plan',
      description: 'Photographs and floor plans of the glass pavilion, courtyard lawn and conservatory at Silang Pavilion.',
    },
    heading: 'The estate at dusk and in plan',
    intro: 'Select any photograph or floor plan to open the full-screen viewer.',
    items: [
      {
        image: { src: hero, alt: 'Silang Pavilion glowing at dusk surrounded by manicured highland gardens' },
        caption: 'The Main Glass Pavilion illuminated at twilight.',
        detail: 'The Main Glass Pavilion illuminated at twilight from the western garden terrace.',
        wide: true,
      },
      {
        image: { src: banquet, alt: 'Candlelit ivory reception tables inside the glass pavilion' },
        caption: 'Evening banquet styling inside the glass hall.',
        detail: 'Long banquet tables dressed in ivory linen and tapered candles for an evening reception.',
      },
      {
        image: { src: courtyardPlan, alt: 'Floor plan of The Courtyard Lawn for 150 seated ceremony guests' },
        caption: 'Floor plan of The Courtyard Lawn.',
        detail: 'The Courtyard Lawn ceremony and cocktail layout with direct pavilion access.',
      },
      {
        image: {
          src: conservatoryPlan,
          alt: 'Layout of The Conservatory Room for private dining and executive summits',
        },
        caption: 'Floor plan of The Conservatory Room.',
        detail: 'The Conservatory Room arranged for 48 plated guests or a 40-seat executive summit.',
        wide: true,
      },
    ],
  },

  inquirePage: {
    page: {
      title: 'Inquire at Silang Pavilion: check your date and book a walkthrough',
      description:
        'Check date availability at Silang Pavilion and book a private ocular visit. Viewing hours and directions to the estate in Silang, Cavite.',
    },
    heading: 'Check your date and book a walkthrough',
    intro:
      'Private ocular visits are held by appointment so our venue manager can walk you through the spaces without rushing.',
    infoHeading: 'Estate location and viewing hours',
    hours: [
      { label: 'Ocular visits', value: 'Tuesday to Sunday, 9:00 AM to 5:00 PM' },
      { label: 'Monday', value: 'Closed for estate maintenance' },
      { label: 'Drive from Makati', value: 'Approximately 75 minutes via CALAX' },
    ],
    note: 'Event coordinators, caterers and lighting directors are welcome to join your walkthrough. Please share your target date so we can prepare a written availability sheet.',
    builder: {
      heading: 'Prepare your event inquiry',
      intro: 'Select your event details below to generate a complete inquiry ready for our bookings desk.',
      message:
        'Good day Silang Pavilion, we would like to inquire about venue availability for {occasion} for {guests} in {space}, targeting {timing}, and schedule a private ocular visit.',
      fields: [
        {
          type: 'select',
          name: 'occasion',
          label: 'Event occasion',
          options: [
            { label: 'Wedding ceremony and reception', value: 'a wedding ceremony and reception' },
            { label: 'Corporate summit or executive offsite', value: 'a corporate summit or executive offsite' },
            { label: 'Private milestone dinner', value: 'a private milestone dinner' },
            { label: 'Brand launch or gala', value: 'a brand launch or gala' },
          ],
        },
        {
          type: 'choice',
          name: 'guests',
          label: 'Estimated guest count',
          columns: 3,
          options: [
            { label: '40 to 60', value: '40 to 60 guests' },
            { label: '120 to 180', value: '120 to 180 guests', selected: true },
            { label: '180 to 220', value: '180 to 220 guests' },
          ],
        },
        {
          type: 'choice',
          name: 'space',
          label: 'Preferred setting',
          columns: 3,
          options: [
            { label: 'Pavilion', value: 'the Main Glass Pavilion', selected: true },
            { label: 'Conservatory', value: 'the Conservatory Room' },
            { label: 'Full Estate', value: 'the Full Estate Exclusive' },
          ],
        },
        {
          type: 'select',
          name: 'timing',
          label: 'Target window',
          options: [
            { label: 'A weekend in Q2 2027', value: 'a weekend in Q2 2027' },
            { label: 'A weekday in Q2 2027', value: 'a weekday in Q2 2027' },
            { label: 'A weekend in Q3 2027', value: 'a weekend in Q3 2027' },
            { label: 'Late 2027', value: 'late 2027' },
          ],
        },
      ],
      submitLabel: 'Send inquiry',
      successText: 'Thank you. Our bookings desk has your inquiry and will reply with an availability sheet.',
    },
  },
};
