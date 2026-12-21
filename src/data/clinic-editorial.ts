import type { ClinicEditorialSite } from '../lib/types';
import hero from '../assets/clinic-editorial/hero.jpg';
import lounge from '../assets/clinic-editorial/lounge.jpg';
import suiteDetail from '../assets/clinic-editorial/suite-detail.jpg';
import aligners from '../assets/clinic-editorial/aligners.jpg';
import veneers from '../assets/clinic-editorial/veneers.jpg';
import scanDiagram from '../assets/clinic-editorial/scan-diagram.svg?raw';

export const clinicEditorial: ClinicEditorialSite = {
  template: 'clinic-editorial',
  basePath: '/clinic-editorial',
  name: 'Linden Dental',
  description:
    'Linden Dental is an editorial four-page dental practice in Salcedo Village with clinical guides, specialist profiles, published starting fees and appointment planning.',
  schemaType: 'Dentist',
  priceRange: '₱600 to ₱115,000',
  themeColor: '#FAFAF7',
  mark: `<svg class="brand__mark" width="28" height="28" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#244C3C"/><rect x="13" y="13" width="38" height="38" fill="none" stroke="#FAFAF7" stroke-width="2.2"/><path d="M24 21v22h17" fill="none" stroke="#FAFAF7" stroke-width="2.6" stroke-linecap="square"/></svg>`,
  favicon: '/favicons/clinic-editorial.svg',
  shareImage: {
    path: '/og/clinic-editorial.jpg',
    alt: 'Linden Dental: calm dentistry shaped by quiet precision.',
  },
  nav: [
    { label: 'Home', path: '/' },
    { label: 'Treatments', path: '/treatments' },
    { label: 'Practice', path: '/practice' },
    { label: 'Fees & Visit', path: '/fees' },
  ],
  address: {
    lines: ['Unit 3B, Veranda Residences', 'Tordesillas corner Leviste Street', 'Salcedo Village, Makati'],
    street: 'Unit 3B, Veranda Residences, Tordesillas corner Leviste Street',
    locality: 'Makati',
    region: 'Metro Manila',
    postalCode: '1227',
    country: 'PH',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tordesillas+Street+Salcedo+Village+Makati',
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
  ],
  utcOffset: 480,
  contact: {
    phone: '(02) 8555 0240',
    email: 'hello@lindendental.example',
    messenger: 'lindendentalmakati',
  },
  lead: { subject: 'Consultation request from the website' },
  footerLines: [
    ['Unit 3B, Veranda Residences', 'Tordesillas corner Leviste Street', 'Salcedo Village, Makati'],
    ['Monday to Saturday', '9:00 AM to 6:00 PM', '(02) 8555 0240'],
  ],
  demo: {
    kind: 'clinic',
    examples: 'names, fees and details',
    footerNote: 'Example fees, clinicians and schedules are for demonstration only.',
  },

  home: {
    page: {
      title: 'Linden Dental: calm, conservative dentistry in Salcedo Village',
      description:
        'Preventive diagnostics, conservative restorations, clear aligners and porcelain aesthetics in Salcedo Village, Makati, with published starting fees.',
    },
    hero: {
      heading: 'Calm dentistry shaped by quiet precision.',
      lead: 'Preventive diagnostics, conservative restorations and clear aligners in Salcedo Village, Makati, with unhurried single-patient appointments.',
      cta: 'Reserve a consultation',
      image: {
        src: hero,
        alt: 'Quiet architectural dental treatment suite with pale fluted oak cabinetry, sunlit plaster walls and leafy courtyard windows',
      },
    },
    intro: {
      heading: 'One quiet suite at a time in Salcedo Village',
      paragraphs: [
        'Linden Dental is organised around unhurried clinical care. Three specialists work across private sunlit suites so appointments start on schedule, conversations never feel rushed and diagnostic images are reviewed together on screen.',
        'Every procedure begins with a full optical scan and a written treatment plan with clear fees, giving you time to decide before anything starts.',
      ],
      link: 'Meet the clinicians and explore the studio',
      image: {
        src: lounge,
        alt: 'Minimalist dental studio waiting lounge with warm limewash walls, pale oak bench and fresh eucalyptus in a ceramic vessel',
      },
      caption: 'Our reception lounge on Tordesillas Street, designed for quiet arrivals before each appointment.',
    },
    disciplines: {
      heading: 'Four clinical disciplines under one roof',
      intro: 'Conservative care focused on long-term oral health, natural function and subtle aesthetics.',
      items: [
        {
          id: 'preventive',
          title: 'Preventive diagnostics',
          desc: 'Optical 3D arch scans, low-dose imaging, periodontal charting and warm-water biofilm hygiene.',
          meta: 'from ₱1,600',
        },
        {
          id: 'restorative',
          title: 'Restorative dentistry',
          desc: 'Biomimetic composite restorations, ceramic inlays, crowns and protective night guards.',
          meta: 'from ₱2,000',
        },
        {
          id: 'orthodontics',
          title: 'Clear aligners',
          desc: 'Digitally mapped sequential trays monitored every six to eight weeks by an orthodontist.',
          meta: 'from ₱115,000',
        },
        {
          id: 'aesthetics',
          title: 'Porcelain aesthetics',
          desc: 'Layered ceramic veneers with trial smile mock-ups and sensitivity-buffered whitening.',
          meta: 'from ₱19,000',
        },
      ],
    },
    feesCallout: {
      heading: 'Published starting fees and a clear first visit',
      paragraphs: [
        'We publish our starting fee schedule online so new patients know what to expect before booking. Your initial 60-minute consultation includes optical scanning, gum assessment and a written care plan with zero obligation to begin treatment on the same day.',
        'Cards, bank transfer, GCash, Maya, major HMO cards and zero-interest credit card instalments are accepted across restorative and orthodontic care.',
      ],
      cta: 'View fees and plan your visit',
      image: {
        src: suiteDetail,
        alt: 'Architectural doorway into a private dental treatment suite framed in pale fluted oak and sunlit limestone',
      },
      caption: 'Private suites equipped with Class B autoclave sterilisation and HEPA air filtration.',
    },
  },

  treatmentsPage: {
    page: {
      title: 'Treatments: Linden Dental',
      description:
        'Preventive diagnostics, restorative dentistry, clear aligners and porcelain aesthetics at Linden Dental in Salcedo Village.',
    },
    heading: 'Clinical disciplines and treatment guides',
    intro:
      'Every plan begins with conservative diagnostics so healthy tooth structure is preserved and each visit follows a predictable timeline.',
    filters: [
      { key: 'all', label: 'All disciplines' },
      { key: 'preventive', label: 'Preventive' },
      { key: 'restorative', label: 'Restorative' },
      { key: 'orthodontics', label: 'Orthodontics' },
      { key: 'aesthetics', label: 'Aesthetics' },
    ],
    items: [
      {
        id: 'preventive',
        category: 'preventive',
        heading: 'Preventive diagnostics and biofilm hygiene',
        text: 'Routine care forms the foundation of everything we do. New patients receive a full optical scan, periodontal assessment and warm-water airflow cleaning designed to remove stains and biofilm gently without scraping sensitive enamel.',
        media: {
          type: 'diagram',
          svg: scanDiagram,
          alt: 'Architectural three-step diagnostic workflow: optical 3D scan, gum and bite charting, and written care plan',
        },
        specs: [
          { label: 'Typical appointment', value: '50 to 60 minutes' },
          { label: 'Recommended cadence', value: 'Every 6 months' },
          { label: 'Starting fee', value: '₱1,600 exam / ₱2,600 hygiene' },
        ],
        cta: { label: 'Reserve a diagnostic exam', serviceKey: 'diagnostics' },
      },
      {
        id: 'restorative',
        category: 'restorative',
        heading: 'Conservative restorative dentistry',
        text: 'When teeth are worn, fractured or affected by decay, we favour minimally invasive restorations that preserve natural enamel. Layered shade-matched composites, precision ceramic inlays and protective 3D-printed night guards restore comfortable bite balance.',
        media: {
          type: 'photo',
          src: lounge,
          alt: 'Calm sunlit architectural lounge at Linden Dental with natural stone and warm oak finishes',
        },
        specs: [
          { label: 'Typical duration', value: '1 to 2 studio visits' },
          { label: 'Materials', value: 'Layered composite and pressed ceramic' },
          { label: 'Starting fee', value: 'from ₱2,000 per surface' },
        ],
        cta: { label: 'Request a restorative consultation', serviceKey: 'restorative' },
      },
      {
        id: 'orthodontics',
        category: 'orthodontics',
        heading: 'Clear aligner orthodontics',
        text: 'Our orthodontist maps each stage of tooth movement from a five-minute optical scan, showing you a digital projection before trays are ordered. Check-ins take place every six to eight weeks to fit busy work and travel schedules.',
        media: {
          type: 'photo',
          src: aligners,
          alt: 'Crystal-clear orthodontic aligners arranged on a honed pale travertine plinth in morning light',
        },
        specs: [
          { label: 'Typical duration', value: '6 to 15 months' },
          { label: 'Monitoring visits', value: 'Every 6 to 8 weeks' },
          { label: 'Starting fee', value: 'from ₱115,000 full arch' },
        ],
        cta: { label: 'Book a clear aligner assessment', serviceKey: 'aligners' },
      },
      {
        id: 'aesthetics',
        category: 'aesthetics',
        heading: 'Porcelain veneers and subtle whitening',
        text: 'Custom ceramic veneers close small spacing, repair chipped edges and refine proportion while keeping natural enamel translucency. You preview a temporary trial mock-up in natural daylight before any final ceramic work is milled.',
        media: {
          type: 'photo',
          src: veneers,
          alt: 'Porcelain dental shade guides and brushed stainless mirror arranged on honed stone and oak',
        },
        specs: [
          { label: 'Typical duration', value: '2 to 3 studio visits' },
          { label: 'Preview step', value: 'Trial smile mock-up included' },
          { label: 'Starting fee', value: 'from ₱19,000 per tooth' },
        ],
        cta: { label: 'Request an aesthetic consultation', serviceKey: 'veneers' },
      },
    ],
    callout: {
      heading: 'Unsure which appointment to book first?',
      text: 'Start with a comprehensive exam and 3D scan. Your clinician will review findings with you on screen and outline exact options and fees.',
      button: 'Plan your visit',
    },
  },

  practicePage: {
    page: {
      title: 'The Practice: Linden Dental',
      description:
        'Meet the three specialist clinicians and review the sterilisation and imaging standards at Linden Dental in Salcedo Village.',
    },
    heading: 'Three clinicians and a quiet studio in Makati',
    intro:
      'We keep our roster deliberately small so patients see the same dentist across every follow-up, supported by consistent diagnostic records.',
    team: {
      heading: 'Our clinical team',
      intro:
        'Each appointment is booked exclusively for one patient per clinician, leaving space for clear explanations and calm pacing.',
      clinicians: [
        {
          name: 'Dr. Elena Marasigan',
          role: 'Prosthodontics and restorative care',
          bio: 'Dr. Marasigan focuses on biomimetic restorations, ceramic veneers and full-mouth bite rehabilitation. Her approach prioritises preserving natural enamel while matching subtle colour and surface texture.',
          specs: [
            { label: 'Training', value: 'DMD, University of the Philippines Manila; Prosthodontics residency' },
            { label: 'Clinic days', value: 'Monday, Tuesday, Thursday and Friday' },
          ],
        },
        {
          name: 'Dr. Gabriel Ocampo',
          role: 'Orthodontics and clear aligners',
          bio: 'Dr. Ocampo plans adult and teen alignment cases using optical 3D staging and digital bite analysis. He structures check-ins to minimise chair time for working professionals and frequent travellers.',
          specs: [
            { label: 'Training', value: 'DMD, MS Orthodontics; digital aligner fellowship' },
            { label: 'Clinic days', value: 'Tuesday, Wednesday, Friday and Saturday' },
          ],
        },
        {
          name: 'Dr. Sofia Villanueva',
          role: 'Preventive care and periodontics',
          bio: 'Dr. Villanueva leads new-patient diagnostic consultations, gum health management and gentle guided biofilm hygiene. Patients who feel anxious about dental visits often begin their care with her.',
          specs: [
            { label: 'Training', value: 'DMD, Periodontics and preventive care training' },
            { label: 'Clinic days', value: 'Monday, Wednesday, Thursday and Saturday' },
          ],
        },
      ],
    },
    standards: {
      heading: 'Clinical standards behind the calm',
      image: {
        src: suiteDetail,
        alt: 'Private dental treatment suite doorway framed in pale fluted oak and sunlit limestone',
      },
      caption: 'Three sound-insulated suites designed with natural daylight and calm acoustic finishes.',
      items: [
        {
          title: 'Class B autoclave sterilisation',
          text: 'Every handpiece and instrument undergoes vacuum steam sterilisation in sealed, batch-tracked pouches opened chairside.',
        },
        {
          title: 'Optical 3D imaging over putty impressions',
          text: 'Digital intraoral scanners capture precise bite models in minutes while low-dose digital sensors keep radiation minimal.',
        },
        {
          title: 'Single-patient suite scheduling',
          text: 'We never double-book chairs. Rooms undergo full surface disinfection and HEPA air cycling between patients.',
        },
        {
          title: 'Written consent before every step',
          text: 'You receive documented diagnostic photos, plain-language options and exact peso totals before approving any procedure.',
        },
      ],
    },
    callout: {
      heading: 'Ready to visit Salcedo Village?',
      text: 'Review our published starting fees and draft a visit request with your preferred day and time window.',
      button: 'View fees and reserve',
    },
  },

  feesPage: {
    page: {
      title: 'Fees and Visit: Linden Dental',
      description:
        'Published starting fees in Philippine pesos, first-visit overview and appointment planner for Linden Dental in Salcedo Village.',
    },
    heading: 'Fees, first visits and reservations',
    intro:
      'All starting fees are published in Philippine pesos. Your clinician prepares a written quote before any procedure begins.',
    guide: {
      heading: 'Published fee guide',
      intro: 'Figures below reflect standard starting rates. Complex cases are itemised clearly after diagnostic imaging.',
      terms: [
        { label: 'Payment methods', value: 'Credit and debit cards, bank transfer, GCash and Maya.' },
        {
          label: 'Instalment plans',
          value: 'Zero-interest credit card instalments on orthodontic and restorative plans.',
        },
        {
          label: 'HMO verification',
          value: 'Share your HMO card details when requesting a visit so we can check coverage ahead of time.',
        },
      ],
      groups: [
        {
          title: 'Diagnostics and hygiene',
          items: [
            {
              name: 'Comprehensive exam and 3D scan',
              detail: 'Optical arch scan, gum charting and written treatment roadmap.',
              price: '₱1,600',
            },
            {
              name: 'Guided biofilm hygiene',
              detail: 'Warm-water airflow cleaning, ultrasonic scaling and polish.',
              price: '₱2,600',
            },
            {
              name: 'Digital periapical radiograph',
              detail: 'Low-dose targeted imaging taken only when clinically indicated.',
              price: '₱600',
            },
          ],
        },
        {
          title: 'Restorative and protection',
          items: [
            {
              name: 'Composite restorations',
              detail: 'Layered shade-matched resin fillings, quoted per tooth surface.',
              price: '₱2,000',
              from: true,
            },
            {
              name: 'Pressed ceramic crown or inlay',
              detail: 'Lab-crafted ceramic restoration matched to adjacent teeth.',
              price: '₱24,000',
              from: true,
            },
            {
              name: 'Custom 3D-printed night guard',
              detail: 'Precision splint to protect enamel from clenching and grinding.',
              price: '₱7,000',
            },
          ],
        },
        {
          title: 'Orthodontics and aesthetics',
          items: [
            {
              name: 'Clear aligner assessment',
              detail: 'Optical bite scan and specialist orthodontic suitability review.',
              price: '₱1,200',
            },
            {
              name: 'Clear aligners, full arch',
              detail: 'Sequential trays, specialist check-ins and final retainers.',
              price: '₱115,000',
              from: true,
            },
            {
              name: 'Porcelain veneers',
              detail: 'Custom ceramic veneers with trial smile mock-up, per tooth.',
              price: '₱19,000',
              from: true,
            },
            {
              name: 'In-studio whitening',
              detail: 'Sensitivity-buffered brightening completed in one 60-minute session.',
              price: '₱14,500',
            },
          ],
        },
      ],
    },
    firstVisit: {
      heading: 'What happens during your first visit',
      intro: 'Allow 60 calm minutes for your initial consultation so nothing is rushed.',
      steps: [
        {
          label: 'Step 1',
          title: 'Conversation and optical scan',
          text: 'We begin by listening to your goals and any sensitivities, then capture a five-minute optical 3D scan of your teeth and bite.',
        },
        {
          label: 'Step 2',
          title: 'Screen walkthrough with your clinician',
          text: 'Your dentist reviews your scans beside you in plain language, pointing out what is healthy and what warrants attention.',
        },
        {
          label: 'Step 3',
          title: 'Written plan and transparent quote',
          text: 'You leave with a sequenced plan, visit timelines and exact fees in writing, with no pressure to commit on the spot.',
        },
      ],
    },
    visit: {
      heading: 'Visit us in Salcedo Village',
      hoursLine: 'Monday to Saturday, 9:00 AM to 6:00 PM',
      hours: [
        { label: 'Monday to Saturday', value: '9:00 AM to 6:00 PM' },
        { label: 'Sunday', value: 'Closed' },
      ],
      note: 'Validated building basement parking is accessible along Tordesillas Street. A two-minute walk from Jaime Velasquez Park.',
    },
    serviceMap: {
      diagnostics: 'a comprehensive exam and 3D scan',
      restorative: 'a restorative dentistry consultation',
      aligners: 'a clear aligner assessment',
      veneers: 'a porcelain veneers consultation',
      hygiene: 'guided biofilm hygiene',
    },
    builder: {
      heading: 'Prepare your booking note',
      intro: 'Select what you need and when you prefer to come in. We compose a concise note you can send right away.',
      message: 'Hi Linden Dental, I would like to request {visit} on {day} {time}.',
      fields: [
        {
          type: 'select',
          name: 'visit',
          label: 'Appointment focus',
          options: [
            { label: 'Comprehensive exam and 3D scan', value: 'a comprehensive exam and 3D scan' },
            { label: 'Guided biofilm hygiene', value: 'guided biofilm hygiene' },
            { label: 'Restorative dentistry consultation', value: 'a restorative dentistry consultation' },
            { label: 'Clear aligner assessment', value: 'a clear aligner assessment' },
            { label: 'Porcelain veneers consultation', value: 'a porcelain veneers consultation' },
          ],
        },
        {
          type: 'choice',
          name: 'day',
          label: 'Preferred day',
          columns: 6,
          options: [
            { label: 'Mon', value: 'Monday' },
            { label: 'Tue', value: 'Tuesday' },
            { label: 'Wed', value: 'Wednesday' },
            { label: 'Thu', value: 'Thursday', selected: true },
            { label: 'Fri', value: 'Friday' },
            { label: 'Sat', value: 'Saturday' },
          ],
        },
        {
          type: 'choice',
          name: 'time',
          label: 'Preferred time',
          columns: 3,
          options: [
            { label: 'Morning', value: 'morning (9 AM to 12 PM)', selected: true },
            { label: 'Early afternoon', value: 'early afternoon (1 PM to 3 PM)' },
            { label: 'Late afternoon', value: 'late afternoon (3 PM to 6 PM)' },
          ],
        },
      ],
      submitLabel: 'Send booking request',
      successText: 'Thank you. We have your request and will confirm a time within the day.',
    },
  },
};
