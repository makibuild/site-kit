import type { ClinicEditorialSite, ClinicSite, EventsSite, InnSite, NavItem, Site, SiteCommon } from './types';
import { href } from './format';

type Json = Record<string, unknown>;

function business(site: SiteCommon, origin: URL): Json {
  const url = new URL(href(site), origin).href;
  return {
    '@context': 'https://schema.org',
    '@type': site.schemaType,
    '@id': `${url}#business`,
    name: site.name,
    description: site.description,
    url,
    image: new URL(site.shareImage.path, origin).href,
    priceRange: site.priceRange,
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.mapsUrl,
    openingHoursSpecification: site.openingHours.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.days,
      opens: hours.opens,
      closes: hours.closes,
    })),
  };
}

function clinic(site: ClinicSite, origin: URL): Json {
  return {
    ...business(site, origin),
    employee: site.studio.clinicians.map((person) => ({
      '@type': 'Person',
      name: person.name,
      jobTitle: person.role,
    })),
  };
}

function clinicEditorial(site: ClinicEditorialSite, origin: URL): Json {
  return {
    ...business(site, origin),
    employee: site.practicePage.team.clinicians.map((person) => ({
      '@type': 'Person',
      name: person.name,
      jobTitle: person.role,
    })),
  };
}

function inn(site: InnSite, origin: URL): Json {
  return {
    ...business(site, origin),
    checkinTime: site.checkin,
    checkoutTime: site.checkout,
    numberOfRooms: site.rooms.length,
    amenityFeature: site.roomsPage.inclusions.items.map((item) => ({
      '@type': 'LocationFeatureSpecification',
      name: item.title,
      value: true,
    })),
  };
}

function events(site: EventsSite, origin: URL): Json {
  return {
    ...business(site, origin),
    maximumAttendeeCapacity: site.maxCapacity,
  };
}

export function businessSchema(site: Site, origin: URL): Json {
  if (site.template === 'clinic') return clinic(site, origin);
  if (site.template === 'clinic-editorial') return clinicEditorial(site, origin);
  if (site.template === 'inn') return inn(site, origin);
  return events(site, origin);
}

export function breadcrumbSchema(site: SiteCommon, current: NavItem, origin: URL): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: site.name, item: new URL(href(site), origin).href },
      { '@type': 'ListItem', position: 2, name: current.label, item: new URL(href(site, current.path), origin).href },
    ],
  };
}
