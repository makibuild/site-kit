import type { InnSite, Room } from '../lib/types';
import { peso } from '../lib/format';
import hero from '../assets/inn/hero.jpg';
import terrace from '../assets/inn/terrace.svg';
import seaRoom from '../assets/inn/sea-room.svg';
import gardenRoom from '../assets/inn/garden-room.svg';
import familyLoft from '../assets/inn/family-loft.svg';
import map from '../assets/inn/map.svg?raw';

const rooms: Room[] = [
  {
    id: 'sea',
    name: 'Sea view room',
    sleeps: 2,
    weekday: 3200,
    weekend: 3800,
    image: {
      src: seaRoom,
      alt: 'Floor plan of the Sea view room, with a queen bed, a rain shower and an east balcony facing the sea',
    },
    summary: 'Queen bed, private balcony facing east and an unobstructed view of sunrise over the water. Sleeps 2.',
    description:
      'Positioned on the upper deck for steady coastal breeze and clear sunrise light. Features a quiet inverter split air conditioner, rain shower and wide sliding glass doors to a private sitting balcony.',
    ratesNote: 'Queen bed, private sea balcony, sleeps 2',
    specs: [
      { label: 'Capacity', value: '2 adults' },
      { label: 'Bed setup', value: '1 queen bed' },
    ],
  },
  {
    id: 'garden',
    name: 'Garden room',
    sleeps: 2,
    weekday: 2400,
    weekend: 2900,
    image: {
      src: gardenRoom,
      alt: 'Floor plan of the Garden room, with two single beds and a ground-floor patio',
    },
    summary: 'Two single beds, shaded ground-floor patio and direct access to the quiet garden walkway. Sleeps 2.',
    description:
      'Step straight from your private patio into the shaded garden courtyard. Ideal for friends travelling together or guests who prefer ground-floor access with no stairs.',
    ratesNote: 'Two single beds, ground-floor patio, sleeps 2',
    specs: [
      { label: 'Capacity', value: '2 adults' },
      { label: 'Bed setup', value: '2 single beds' },
    ],
  },
  {
    id: 'loft',
    name: 'Family loft',
    sleeps: 5,
    weekday: 4800,
    weekend: 5600,
    image: {
      src: familyLoft,
      alt: 'Floor plan of the Family loft, with a queen bed and kitchenette downstairs and three single beds on the mezzanine',
    },
    summary: 'Two floors, compact kitchenette and a separate sleeping mezzanine for longer family weekends. Sleeps 5.',
    description:
      'Two spacious levels with a downstairs queen bed, upstairs mezzanine sleeping deck, compact refrigerator, induction kettle and dining nook for slow evenings in.',
    ratesNote: 'Two floors, kitchenette, sleeps 5',
    specs: [
      { label: 'Capacity', value: 'Up to 5 guests' },
      { label: 'Bed setup', value: '1 queen bed and 3 loft singles' },
    ],
  },
];

export const inn: InnSite = {
  template: 'inn',
  basePath: '/inn',
  name: 'Casa Amihan',
  description:
    'Casa Amihan is an eight-room coastal inn in San Juan, Batangas, two minutes from the beach, with breakfast included and nightly rates published online.',
  schemaType: 'LodgingBusiness',
  priceRange: '₱2,400 to ₱5,600 per night',
  themeColor: '#F9FAF8',
  mark: `<svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#122936"/><path d="M12 42c6-4 12-4 20 0s14 4 20 0" fill="none" stroke="#93D2DC" stroke-width="3.6" stroke-linecap="round"/><circle cx="32" cy="24" r="9" fill="none" stroke="#F9FAF8" stroke-width="3"/></svg>`,
  favicon: '/favicons/inn.svg',
  shareImage: {
    path: '/og/inn.jpg',
    alt: 'Casa Amihan: a quiet inn two minutes from the beach.',
  },
  nav: [
    { label: 'Home', path: '/' },
    { label: 'Rooms', path: '/rooms' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Rates', path: '/rates' },
    { label: 'Contact', path: '/contact' },
  ],
  address: {
    lines: ['Lighthouse Road, Laiya Coast', 'San Juan, Batangas 4226'],
    street: 'Lighthouse Road, Laiya Coast',
    locality: 'San Juan',
    region: 'Batangas',
    postalCode: '4226',
    country: 'PH',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Laiya+San+Juan+Batangas',
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '07:00',
      closes: '22:00',
    },
  ],
  utcOffset: 480,
  contact: {
    email: 'hello@casaamihan.example',
    messenger: 'casaamihan',
  },
  lead: { subject: 'Stay inquiry from the website' },
  footerLines: [['Lighthouse Road, Laiya Coast', 'San Juan, Batangas', 'Front desk: 7:00 AM to 10:00 PM']],
  demo: {
    kind: 'inn',
    examples: 'rooms, rates and details',
    footerNote: 'Example rooms, rates and policies are for demonstration only.',
  },
  checkin: '14:00',
  checkout: '11:00',
  rooms,

  home: {
    page: {
      title: 'Casa Amihan: a quiet inn two minutes from the beach in San Juan, Batangas',
      description:
        'Eight sunlit rooms beside the old lighthouse in San Juan, Batangas. Breakfast on the sea terrace, free parking and nightly rates published online.',
    },
    hero: {
      heading: 'A quiet inn two minutes from the beach.',
      lead: 'Eight sunlit rooms beside the old lighthouse in San Juan, Batangas, with breakfast served on the sea terrace and free guest parking.',
      cta: 'Check dates',
      image: {
        src: hero,
        alt: 'Sunlit limestone terrace at Casa Amihan overlooking a calm teal sea with minimalist teak loungers',
      },
    },
    intro: {
      heading: 'Unhurried coastal mornings built around rest',
      paragraphs: [
        'Casa Amihan keeps things deliberately small. With only eight rooms across two low-rise wings, the courtyard stays quiet, breakfast is cooked fresh to order and the shoreline is a short walk down a shaded sandy path.',
        'Every room lists its exact weekday and weekend rate online, so families and couples can plan a trip without waiting for a quote.',
      ],
      link: 'See seasonal rates and stay estimator',
      image: {
        src: terrace,
        alt: 'Drawing of Casa Amihan seen from the shore, with the old lighthouse beside it',
      },
    },
    rooms: {
      heading: 'Three room types for couples and families',
      intro:
        'Every stay includes plated breakfast for two, reliable fibre Wi-Fi, crisp cotton linens and free parking inside the compound.',
      link: 'Compare all room layouts and amenities',
    },
    cta: {
      heading: 'Ready to plan your dates by the water',
      text: 'Our front desk answers daily from 7:00 AM to 10:00 PM with live room availability and simple bank transfer confirmation.',
      button: 'Inquire for your stay',
    },
  },

  roomsPage: {
    page: {
      title: 'Rooms at Casa Amihan: sea view, garden and family loft',
      description:
        'Compare the Sea view room, Garden room and Family loft at Casa Amihan, with capacity, bed setup and nightly rates for each.',
    },
    heading: 'Eight rooms designed for quiet stays',
    intro:
      'Choose an east-facing balcony overlooking the sea, a shaded ground-floor garden room or a two-level loft built for families.',
    cta: 'Request this room',
    inclusions: {
      heading: 'Included with every night',
      intro: 'No resort amenity surcharges or hidden fees at checkout.',
      items: [
        {
          title: 'Fresh terrace breakfast',
          text: 'Plated Filipino or continental breakfast for two served from 7:00 AM to 10:00 AM overlooking the water.',
        },
        {
          title: 'Beach towels and rinse station',
          text: 'Clean woven beach towels at the front desk plus an outdoor freshwater shower beside the garden gate.',
        },
        {
          title: 'Fibre Wi-Fi and gated parking',
          text: 'Dedicated fibre connection in every room and complimentary overnight parking within our walled courtyard.',
        },
      ],
    },
  },

  galleryPage: {
    page: {
      title: 'Gallery: the terrace, the shore and room plans at Casa Amihan',
      description: 'The sea terrace, the inn from the shore and floor plans of every room at Casa Amihan in San Juan, Batangas.',
    },
    heading: 'Around the inn and shoreline',
    intro: 'Select any picture to inspect it at full size. Use the arrow keys or buttons to move through the set.',
    items: [
      {
        image: { src: hero, alt: 'Morning light across the limestone sea terrace at Casa Amihan' },
        caption: 'Sunrise deck overlooking the Laiya coast.',
        detail: 'Sunrise deck overlooking the Laiya coast, two minutes from the shoreline.',
        wide: true,
      },
      {
        image: { src: seaRoom, alt: 'Floor plan of the Sea view room and its east balcony' },
        caption: 'Sea view room floor plan.',
        detail: 'Sea view room, 34 square metres, with a queen bed and a private east balcony.',
      },
      {
        image: { src: terrace, alt: 'Drawing of Casa Amihan seen from the shore, beside the old lighthouse' },
        caption: 'The inn from the shore.',
        detail: 'Casa Amihan seen from the shore, a short walk from the old lighthouse.',
      },
      {
        image: { src: gardenRoom, alt: 'Floor plan of the Garden room and its patio' },
        caption: 'Garden room floor plan.',
        detail: 'Garden room, 30 square metres, with two single beds and a ground-floor patio.',
      },
      {
        image: { src: familyLoft, alt: 'Floor plan of both levels of the Family loft' },
        caption: 'Family loft floor plan.',
        detail: 'Family loft, 58 square metres over two levels, with a kitchenette and room for five.',
      },
    ],
  },

  ratesPage: {
    page: {
      title: 'Rates at Casa Amihan: nightly prices and stay estimator',
      description:
        'Weekday and weekend room rates in Philippine pesos for Casa Amihan, with a stay estimator. Breakfast for two is included.',
    },
    heading: 'Clear nightly rates',
    intro:
      'Breakfast for two is included with every booking, children under six stay free and all taxes are already in the published price.',
    table: {
      heading: 'Nightly room schedule',
      intro: 'Rates are listed per room, per night in Philippine pesos.',
      weekdayLabel: 'Sun to Thu',
      weekendLabel: 'Fri and Sat',
    },
    policies: [
      {
        title: 'Check-in and check-out',
        text: 'Check-in starts at 2:00 PM and check-out is by 11:00 AM. Early bag drop at the front desk is free if you arrive for a morning swim.',
      },
      {
        title: 'Extra guests and children',
        text: 'Children under six stay free when sharing existing bedding. Extra floor mattresses with breakfast are ₱750 per night in the Family loft.',
      },
    ],
    estimator: {
      heading: 'Estimate your stay',
      intro: 'Pick your room and trip length below to see your total before messaging the front desk.',
      nights: [1, 2, 3, 4],
      defaultNights: 2,
      suffix: 'Breakfast for two is included.',
      cta: 'Check availability',
    },
  },

  contactPage: {
    page: {
      title: 'Contact Casa Amihan: check dates, front desk hours and directions',
      description:
        'Ask Casa Amihan about room availability, see front desk hours and get directions to Lighthouse Road in San Juan, Batangas.',
    },
    heading: 'Book a room or ask about dates',
    intro:
      'Send us your preferred room and dates. Our front desk replies within the day with confirmed availability and deposit details.',
    infoHeading: 'Front desk and directions',
    hours: [
      { label: 'Front desk', value: 'Every day, 7:00 AM to 10:00 PM' },
      { label: 'Check-in', value: 'From 2:00 PM' },
      { label: 'Check-out', value: 'By 11:00 AM' },
    ],
    note: 'About two and a half hours south of Metro Manila via STAR Tollway and Lipa. Look for the white stone wall two hundred metres past the old coastal lighthouse.',
    builder: {
      heading: 'Prepare your booking message',
      intro: 'Choose your room and group details below to build a clear message for our front desk.',
      message:
        'Hi Casa Amihan, could you check availability for the {room} for {guests}, staying {nights}, arriving {arrival}?',
      fields: [
        {
          type: 'select',
          name: 'room',
          label: 'Room preference',
          options: rooms.map((room) => ({
            label: `${room.name} (${peso(room.weekday)} / ${peso(room.weekend)})`,
            value: room.name,
          })),
        },
        {
          type: 'choice',
          name: 'nights',
          label: 'Stay length',
          columns: 3,
          options: [
            { label: '1 night', value: '1 night' },
            { label: '2 nights', value: '2 nights', selected: true },
            { label: '3 nights', value: '3 nights' },
          ],
        },
        {
          type: 'choice',
          name: 'guests',
          label: 'Guests',
          columns: 3,
          options: [
            { label: '2 guests', value: '2 guests', selected: true },
            { label: '3 to 4', value: '3 to 4 guests' },
            { label: '5 guests', value: '5 guests' },
          ],
        },
        {
          type: 'select',
          name: 'arrival',
          label: 'Target arrival',
          options: [
            { label: 'Next weekend', value: 'next weekend' },
            { label: 'Midweek this month', value: 'midweek this month' },
            { label: 'A weekend next month', value: 'a weekend next month' },
            { label: 'During the holidays', value: 'during the holidays' },
          ],
        },
      ],
      submitLabel: 'Send inquiry',
      successText: 'Thank you. The front desk has your inquiry and will reply within the day.',
    },
    map: {
      svg: map,
      label: 'Coastal map around Lighthouse Road in Laiya, San Juan. Use arrow keys to pan.',
      hint: 'Drag the coastal map or use arrow keys to view the road from the old lighthouse.',
      pinName: 'Casa Amihan',
      pinNote: 'Two minutes to the beach',
    },
  },
};
