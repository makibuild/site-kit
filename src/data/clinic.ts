import type { ClinicSite } from '../lib/types';
import hero from '../assets/clinic/hero.jpg';
import aligners from '../assets/clinic/aligners.jpg';
import veneers from '../assets/clinic/veneers.jpg';
import lounge from '../assets/clinic/lounge.jpg';
import scanDiagram from '../assets/clinic/scan-diagram.svg?raw';

export const clinic: ClinicSite = {
  template: 'clinic',
  basePath: '/clinic',
  name: 'Clarity Dental Studio',
  description:
    'Clarity Dental Studio plans cosmetic, aligner and preventive dental care with digital 3D scans and publishes its starting fees.',
  schemaType: 'Dentist',
  priceRange: '₱1,000 to ₱110,000',
  themeColor: '#F6F7F8',
  mark: `<svg class="brand__mark" width="28" height="28" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#0C1A20"/><circle cx="32" cy="32" r="18" fill="none" stroke="#7FD4DC" stroke-width="4"/><path d="M32 14v36" stroke="#F6F7F8" stroke-width="3"/></svg>`,
  favicon: '/favicons/clinic.svg',
  shareImage: {
    path: '/og/clinic.jpg',
    alt: 'Clarity Dental Studio: precision dental care built around your schedule.',
  },
  nav: [
    { label: 'Treatments', path: '#treatments' },
    { label: 'Fees', path: '#fees' },
    { label: 'Studio', path: '#studio' },
    { label: 'Book', path: '#book' },
  ],
  address: {
    lines: ['Suite 402, Linea Tower', 'Bonifacio Global City', 'Taguig, Metro Manila'],
    street: 'Suite 402, Linea Tower',
    locality: 'Taguig',
    region: 'Metro Manila',
    postalCode: '1634',
    country: 'PH',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bonifacio+Global+City+Taguig',
  openingHours: [
    { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '10:00', closes: '19:00' },
  ],
  utcOffset: 480,
  contact: {
    phone: '(02) 8555 0190',
    email: 'hello@claritydental.example',
    messenger: 'claritydentalstudio',
  },
  lead: { subject: 'Booking request from the website' },
  footerLines: [
    ['Suite 402, Linea Tower', 'Bonifacio Global City', 'Taguig, Metro Manila'],
    ['Tuesday to Sunday', '10:00 AM to 7:00 PM', '(02) 8555 0190'],
  ],
  demo: {
    kind: 'clinic',
    examples: 'names, numbers and fees',
    footerNote: 'Example fees, protocols and hours are for demonstration only.',
  },

  page: {
    title: 'Clarity Dental Studio: aligners, veneers and 3D check-ups in BGC',
    description:
      'A modern dental studio in Bonifacio Global City with digital 3D scans, clear aligners, porcelain veneers and published starting fees.',
  },
  hero: {
    heading: 'Precision dental care built around your schedule.',
    lead: 'Digital 3D scans, clear aligners and calm preventive hygiene in Bonifacio Global City.',
    cta: 'Reserve a consultation',
    image: {
      src: hero,
      alt: 'Serene modern dental studio with alabaster plaster walls, sheer daylight curtains and a minimalist white treatment chair',
    },
  },
  treatments: {
    heading: 'Treatments planned with digital scans',
    intro:
      'Every procedure begins with optical scanning instead of messy putty impressions, so you preview your plan before starting.',
    items: [
      {
        id: 'aligners',
        tab: 'Clear aligners',
        heading: 'Discreet tooth movement mapped week by week',
        text: 'We scan your bite in five minutes and walk you through a digital simulation of how each tooth shifts. Check-ins happen every six to eight weeks, which suits busy work and travel calendars.',
        media: {
          type: 'photo',
          src: aligners,
          alt: 'Crystal-clear orthodontic aligners resting on a matte cool-grey limestone plinth',
        },
        specs: [
          { label: 'Typical duration', value: '6 to 14 months' },
          { label: 'Studio visits', value: 'Every 6 to 8 weeks' },
          { label: 'Starting fee', value: 'from ₱110,000' },
        ],
      },
      {
        id: 'veneers',
        tab: 'Porcelain veneers',
        heading: 'Natural translucency matched to your features',
        text: 'Thin ceramic veneers close small gaps, brighten deep stains and restore worn edges without an artificial opaque look. You wear a temporary mock-up first so you can approve the shape in natural light.',
        media: {
          type: 'photo',
          src: veneers,
          alt: 'Ceramic tooth shade samples aligned on cool stone beside a brushed steel tray',
        },
        specs: [
          { label: 'Typical duration', value: '2 to 3 visits' },
          { label: 'Preview step', value: 'Trial smile mock-up included' },
          { label: 'Starting fee', value: 'from ₱18,000 per tooth' },
        ],
      },
      {
        id: 'scan',
        tab: 'Full 3D check-up',
        heading: 'Baseline diagnostics you can see on screen',
        text: 'New patients receive a full optical scan, low-dose digital radiographs when clinically needed and a clear screen walkthrough so you understand every recommendation with zero sales pressure.',
        media: {
          type: 'diagram',
          svg: scanDiagram,
          alt: 'Diagram of a three-step digital dental scan workflow',
        },
        specs: [
          { label: 'Typical duration', value: '50 minutes' },
          { label: 'Deliverable', value: 'Written plan with exact fees' },
          { label: 'Starting fee', value: '₱1,500' },
        ],
      },
    ],
  },
  fees: {
    heading: 'Transparent clinic fees',
    intro:
      'All figures are starting fees in Philippine pesos. Your clinician provides a written quote before any procedure begins.',
    terms: [
      { label: 'Payment methods', value: 'Cards, bank transfer, GCash and Maya.' },
      {
        label: 'Instalment plans',
        value: 'Zero-interest credit card instalments on orthodontic and restorative plans.',
      },
      { label: 'HMO coverage', value: 'Share your HMO details before booking so we can confirm coverage.' },
    ],
    groups: [
      {
        title: 'Diagnostics and preventive care',
        items: [
          {
            name: 'Comprehensive exam and 3D scan',
            detail: 'Optical arch scan, gum charting and written treatment roadmap.',
            price: '₱1,500',
          },
          {
            name: 'Guided biofilm hygiene',
            detail: 'Warm-water airflow cleaning, ultrasonic scaling and polish.',
            price: '₱2,400',
          },
          {
            name: 'Composite restorations',
            detail: 'Layered shade-matched resin fillings, quoted per surface.',
            price: '₱1,800',
            from: true,
          },
          {
            name: 'Custom night guard',
            detail: '3D-printed protective splint for teeth grinding and jaw tension.',
            price: '₱6,500',
          },
        ],
      },
      {
        title: 'Orthodontics and aesthetic care',
        items: [
          {
            name: 'Clear aligner assessment',
            detail: 'Digital scan and orthodontic suitability review.',
            price: '₱1,000',
          },
          {
            name: 'Clear aligners, full arch',
            detail: 'Custom sequential trays, monitoring visits and final retainers.',
            price: '₱110,000',
            from: true,
          },
          {
            name: 'Porcelain veneers',
            detail: 'Custom-milled ceramic veneers crafted with a partner lab.',
            price: '₱18,000',
            from: true,
          },
          {
            name: 'In-studio whitening',
            detail: 'Sensitivity-buffered brightening in a single 60-minute session.',
            price: '₱14,000',
          },
        ],
      },
    ],
  },
  studio: {
    heading: 'Two clinicians, quiet private suites',
    intro:
      'We book one patient per clinician at a time, so appointments start on the minute and rooms stay calm and unhurried.',
    clinicians: [
      { name: 'Dr. Camille Soriano', role: 'Aesthetic and restorative dentistry, Tuesday to Saturday' },
      { name: 'Dr. Rafael Lim', role: 'Digital orthodontics and clear aligners, Wednesday to Sunday' },
    ],
    protocol:
      'Each treatment suite uses hospital-grade Class B autoclave sterilisation, HEPA air filtration and low-radiation digital sensors.',
    image: {
      src: lounge,
      alt: 'Clarity Dental Studio waiting lounge with cool alabaster walls and filtered architectural daylight',
    },
  },
  visit: {
    heading: 'Visit us in Bonifacio Global City',
    hoursLine: 'Tuesday to Sunday, 10:00 AM to 7:00 PM',
    hours: [
      { label: 'Tuesday to Sunday', value: '10:00 AM to 7:00 PM' },
      { label: 'Monday', value: 'Closed' },
    ],
    note: 'Basement pay parking is available in the building. The studio is a five-minute walk from the High Street shops.',
  },
  builder: {
    heading: 'Plan your booking message',
    intro:
      'Choose what you need and when you prefer to visit. We prepare the message for you so booking takes seconds.',
    message: 'Hi Clarity Dental Studio, I would like to request {visit} on {day} {time}.',
    fields: [
      {
        type: 'select',
        name: 'visit',
        label: 'Treatment or consult',
        options: [
          { label: 'Comprehensive exam and 3D scan', value: 'a comprehensive exam and 3D scan' },
          { label: 'Guided biofilm hygiene', value: 'guided biofilm hygiene' },
          { label: 'Clear aligner consultation', value: 'a clear aligner consultation' },
          { label: 'Porcelain veneers consultation', value: 'a porcelain veneers consultation' },
          { label: 'In-studio whitening', value: 'in-studio whitening' },
        ],
      },
      {
        type: 'choice',
        name: 'day',
        label: 'Preferred day',
        columns: 6,
        options: [
          { label: 'Tue', value: 'Tuesday' },
          { label: 'Wed', value: 'Wednesday' },
          { label: 'Thu', value: 'Thursday' },
          { label: 'Fri', value: 'Friday' },
          { label: 'Sat', value: 'Saturday', selected: true },
          { label: 'Sun', value: 'Sunday' },
        ],
      },
      {
        type: 'choice',
        name: 'time',
        label: 'Time window',
        columns: 3,
        options: [
          { label: 'Morning', value: 'morning (10 AM to 12 PM)' },
          { label: 'Afternoon', value: 'afternoon (1 PM to 4 PM)', selected: true },
          { label: 'Evening', value: 'early evening (4 PM to 7 PM)' },
        ],
      },
    ],
    submitLabel: 'Send booking request',
    successText: 'Thank you. We have your request and will confirm a time within the day.',
  },
};
