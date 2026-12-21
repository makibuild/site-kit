import type { ImageMetadata } from 'astro';

export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface OpeningHours {
  days: Day[];
  opens: string;
  closes: string;
}

export interface Picture {
  src: ImageMetadata;
  alt: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface TextBlock {
  title: string;
  text: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface Option {
  label: string;
  value: string;
  selected?: boolean;
}

export interface SelectField {
  type: 'select';
  name: string;
  label: string;
  options: Option[];
}

export interface ChoiceField {
  type: 'choice';
  name: string;
  label: string;
  columns: 2 | 3 | 4 | 6;
  options: Option[];
}

export type BuilderField = SelectField | ChoiceField;

export interface Builder {
  heading: string;
  intro: string;
  /** Sentence with {field name} placeholders, filled in as the visitor chooses. */
  message: string;
  fields: BuilderField[];
  submitLabel: string;
  successText: string;
}

export interface Demo {
  /** What the business is, used in "It is not a real ...". */
  kind: string;
  /** What is made up, used in "... and the ... are examples." */
  examples: string;
  /** Second line of the footer note. */
  footerNote: string;
}

export interface SiteCommon {
  template: 'clinic' | 'clinic-editorial' | 'inn' | 'events';
  /** URL folder the site is served from. Use '' when the site lives at the domain root. */
  basePath: string;
  name: string;
  description: string;
  schemaType: 'Dentist' | 'LodgingBusiness' | 'EventVenue';
  priceRange: string;
  themeColor: string;
  /** Inline SVG for the header mark. */
  mark: string;
  favicon: string;
  shareImage: { path: string; alt: string };
  nav: NavItem[];
  address: {
    lines: string[];
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
  };
  mapsUrl: string;
  openingHours: OpeningHours[];
  /** Minutes ahead of UTC. The Philippines is 480. */
  utcOffset: number;
  contact: {
    phone?: string;
    email?: string;
    /** Facebook page username, as in m.me/<username>. */
    messenger?: string;
  };
  lead: {
    /** URL that accepts a JSON POST, such as a Formspree or Web3Forms endpoint. Leave out to use email. */
    endpoint?: string;
    subject: string;
  };
  footerLines: string[][];
  /** Set to false on a real site to remove the demo bar, footer note and dialog. */
  demo: Demo | false;
}

export interface PageMeta {
  title: string;
  description: string;
}

export type TreatmentMedia =
  | { type: 'photo'; src: ImageMetadata; alt: string }
  | { type: 'diagram'; svg: string; alt: string };

export interface FeeItem {
  name: string;
  detail: string;
  price: string;
  from?: boolean;
}

export interface FeeGroup {
  title: string;
  items: FeeItem[];
}

export interface ClinicSite extends SiteCommon {
  template: 'clinic';
  page: PageMeta;
  hero: { heading: string; lead: string; cta: string; image: Picture };
  treatments: {
    heading: string;
    intro: string;
    items: { id: string; tab: string; heading: string; text: string; media: TreatmentMedia; specs: Spec[] }[];
  };
  fees: {
    heading: string;
    intro: string;
    terms: Spec[];
    groups: FeeGroup[];
  };
  studio: {
    heading: string;
    intro: string;
    clinicians: { name: string; role: string }[];
    protocol: string;
    image: Picture;
  };
  visit: {
    heading: string;
    hoursLine: string;
    hours: Spec[];
    note: string;
  };
  builder: Builder;
}

export interface ClinicEditorialSite extends SiteCommon {
  template: 'clinic-editorial';
  home: {
    page: PageMeta;
    hero: { heading: string; lead: string; cta: string; image: Picture };
    intro: { heading: string; paragraphs: string[]; link: string; image: Picture; caption: string };
    disciplines: {
      heading: string;
      intro: string;
      items: { id: string; title: string; desc: string; meta: string }[];
    };
    feesCallout: { heading: string; paragraphs: string[]; cta: string; image: Picture; caption: string };
  };
  treatmentsPage: {
    page: PageMeta;
    heading: string;
    intro: string;
    filters: { key: string; label: string }[];
    items: {
      id: string;
      category: string;
      heading: string;
      text: string;
      media: TreatmentMedia;
      specs: Spec[];
      cta: { label: string; serviceKey: string };
    }[];
    callout: { heading: string; text: string; button: string };
  };
  practicePage: {
    page: PageMeta;
    heading: string;
    intro: string;
    team: {
      heading: string;
      intro: string;
      clinicians: { name: string; role: string; bio: string; specs: Spec[] }[];
    };
    standards: { heading: string; image: Picture; caption: string; items: TextBlock[] };
    callout: { heading: string; text: string; button: string };
  };
  feesPage: {
    page: PageMeta;
    heading: string;
    intro: string;
    guide: { heading: string; intro: string; terms: Spec[]; groups: FeeGroup[] };
    firstVisit: { heading: string; intro: string; steps: { label: string; title: string; text: string }[] };
    visit: { heading: string; hoursLine: string; hours: Spec[]; note: string };
    serviceMap: Record<string, string>;
    builder: Builder;
  };
}

export interface Room {
  id: string;
  name: string;
  sleeps: number;
  weekday: number;
  weekend: number;
  image: Picture;
  summary: string;
  description: string;
  ratesNote: string;
  specs: Spec[];
}

export interface GalleryItem {
  image: Picture;
  caption: string;
  detail: string;
  wide?: boolean;
}

export interface InnSite extends SiteCommon {
  template: 'inn';
  checkin: string;
  checkout: string;
  rooms: Room[];
  home: {
    page: PageMeta;
    hero: { heading: string; lead: string; cta: string; image: Picture };
    intro: { heading: string; paragraphs: string[]; link: string; image: Picture };
    rooms: { heading: string; intro: string; link: string };
    cta: { heading: string; text: string; button: string };
  };
  roomsPage: {
    page: PageMeta;
    heading: string;
    intro: string;
    cta: string;
    inclusions: { heading: string; intro: string; items: TextBlock[] };
  };
  galleryPage: { page: PageMeta; heading: string; intro: string; items: GalleryItem[] };
  ratesPage: {
    page: PageMeta;
    heading: string;
    intro: string;
    table: { heading: string; intro: string; weekdayLabel: string; weekendLabel: string };
    policies: TextBlock[];
    estimator: { heading: string; intro: string; nights: number[]; defaultNights: number; suffix: string; cta: string };
  };
  contactPage: {
    page: PageMeta;
    heading: string;
    intro: string;
    infoHeading: string;
    hours: Spec[];
    note: string;
    builder: Builder;
    map: { svg: string; label: string; hint: string; pinName: string; pinNote: string };
  };
}

export interface Space {
  id: string;
  name: string;
  shortName: string;
  weekday: number;
  weekend: number;
  capacity: string;
  ratesNote: string;
  optionNote: string;
  /** Spaces without a panel only appear in the rates table and estimator. */
  panel?: { image: Picture; text: string; specs: Spec[] };
}

export interface EventsSite extends SiteCommon {
  template: 'events';
  maxCapacity: number;
  spaces: Space[];
  home: {
    page: PageMeta;
    hero: { heading: string; lead: string; cta: string; image: Picture };
    feature: { heading: string; paragraphs: string[]; link: string; image: Picture };
    occasions: TextBlock[];
    cta: { heading: string; text: string; button: string };
  };
  spacesPage: {
    page: PageMeta;
    heading: string;
    intro: string;
    cta: string;
    infrastructure: { heading: string; intro: string; items: TextBlock[] };
  };
  packagesPage: {
    page: PageMeta;
    heading: string;
    intro: string;
    table: { heading: string; intro: string; weekdayLabel: string; weekendLabel: string };
    estimator: {
      heading: string;
      intro: string;
      blocks: { id: string; label: string; extra: number; text: string }[];
      suffix: string;
      cta: string;
    };
  };
  galleryPage: { page: PageMeta; heading: string; intro: string; items: GalleryItem[] };
  inquirePage: {
    page: PageMeta;
    heading: string;
    intro: string;
    infoHeading: string;
    hours: Spec[];
    note: string;
    builder: Builder;
  };
}

export type Site = ClinicSite | ClinicEditorialSite | InnSite | EventsSite;
