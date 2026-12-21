# makibuild site kit

Four websites for small businesses, built with Astro and TypeScript. Each one reads its words, prices and photos from a single typed file, so a new business is a new data file and the templates stay untouched.

**Live demo: [kit.makibuild.com](https://kit.makibuild.com)**

Made by [makibuild](https://makibuild.com), a web studio in the Philippines. The four businesses in the demos are made up.

## The templates

| Template | Demo business | Pages | What it shows |
| --- | --- | --- | --- |
| `clinic` | Clarity Dental Studio | One page | Treatments in tabs, a grouped editorial fee ledger, clinicians, a line that says whether the clinic is open right now, and a booking request |
| `clinic-editorial` | Linden Dental | Home, Treatments, Practice, Fees & Visit | Filterable clinical disciplines, specialist profiles and sterilisation standards, a published fee ledger, first-visit steps, and cross-page booking pre-selection |
| `inn` | Casa Amihan | Home, Rooms, Gallery, Rates, Contact | Room rates, a stay estimator, a gallery with a full-screen viewer, and a map guests can drag |
| `events` | Silang Pavilion | Home, Spaces, Packages, Gallery, Inquire | Spaces with capacities and floor plans, a venue hire estimator, and an inquiry builder |

## What is inside

- **Typed content.** `src/data/clinic.ts`, `clinic-editorial.ts`, `inn.ts` and `events.ts` each describe one business. The shapes live in `src/lib/types.ts`. A missing or misspelled field fails `npm run check`.
- **Search basics.** Every page has a title, description, canonical link and share image. There is a sitemap, a `robots.txt`, and schema.org JSON-LD: `Dentist`, `LodgingBusiness` or `EventVenue` on every page, plus `BreadcrumbList` on inner pages.
- **Lead form.** Visitors pick options and the message writes itself. After a name and a mobile number or email, it posts JSON to the endpoint you set. With no endpoint it opens the visitor's email app with the message filled in. A Messenger link and a phone link sit beside it.
- **Analytics, off until you turn it on.** Set one environment variable for Plausible or Google Analytics 4. Without it, no tracking script is loaded. A sent lead is recorded as a `Lead` event in Plausible and `generate_lead` in Google Analytics.
- **Images and fonts.** Photos are resized and served as WebP at several widths. Fonts are self-hosted and preloaded.
- **Little JavaScript.** Each page ships only the script it uses: tabs, estimator, lightbox, map or lead form. There is no framework runtime.
- **Lighthouse CI.** GitHub Actions type-checks, builds and runs Lighthouse on all 16 pages for every push and pull request.

## Lighthouse scores

Measured with Lighthouse 13.9 against the live demo at kit.makibuild.com on 18 December 2026, with the default mobile emulation and throttling. Largest Contentful Paint was between 0.9 and 1.5 seconds on every page, and nothing shifted while loading.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 |
| `/clinic/` | 100 | 100 | 100 | 100 |
| `/clinic-editorial/` | 100 | 100 | 100 | 100 |
| `/clinic-editorial/treatments/` | 100 | 100 | 100 | 100 |
| `/clinic-editorial/practice/` | 100 | 100 | 100 | 100 |
| `/clinic-editorial/fees/` | 100 | 100 | 100 | 100 |
| `/inn/` | 100 | 100 | 100 | 100 |
| `/inn/rooms/` | 100 | 100 | 100 | 100 |
| `/inn/gallery/` | 100 | 100 | 100 | 100 |
| `/inn/rates/` | 100 | 100 | 100 | 100 |
| `/inn/contact/` | 100 | 100 | 100 | 100 |
| `/events/` | 100 | 100 | 100 | 100 |
| `/events/spaces/` | 100 | 100 | 100 | 100 |
| `/events/packages/` | 100 | 100 | 100 | 100 |
| `/events/gallery/` | 100 | 100 | 100 | 100 |
| `/events/inquire/` | 100 | 100 | 100 | 100 |

Scores vary a little between runs. `npm run lighthouse` runs the same checks against the local build, and the build fails in CI if any page drops below 90 for performance or 95 for the other three. The limits are in `lighthouserc.json`.

## Run it

You need Node 22 or newer.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server at `localhost:4321` |
| `npm run check` | Type-checks the data files, components and scripts |
| `npm run build` | Builds the static site into `dist` |
| `npm run preview` | Serves the built site locally |
| `npm run lighthouse` | Runs Lighthouse CI against `dist` and checks the scores |

## Use a template for a real business

1. Pick the template and open its data file in `src/data`.
2. Replace the demo business with the real one: name, address, hours, prices, copy and photos. Photos go in `src/assets/<template>`.
3. Set `demo: false`. This removes the demo bar, the footer note and the "nothing was sent" dialog, and the form starts sending for real.
4. Set `basePath: ''` so the site is served from the domain root, and move the template's pages from `src/pages/<template>` up to `src/pages`, removing one `../` from the imports at the top of each page. Delete the pages, data files and assets of the templates you are not using, along with the kit's own start page.
5. Set the site address, then build.

```sh
SITE_URL=https://www.example.com npm run build
```

### Where leads go

Set `lead.endpoint` in the data file to any URL that accepts a JSON `POST`, such as a Formspree or Web3Forms form, or your own function. The body looks like this:

```json
{
  "name": "Ana Reyes",
  "contact": "0917 555 0100",
  "message": "Hi Casa Amihan, could you check availability for the Sea view room for 2 guests, staying 2 nights, arriving next weekend?",
  "subject": "Stay inquiry from the website",
  "page": "https://www.example.com/contact/"
}
```

Leave `lead.endpoint` out and the form opens the visitor's email app, addressed to `contact.email`. The form has a hidden honeypot field that quietly drops most automated submissions.

### Analytics

| Variable | Turns on |
| --- | --- |
| `PUBLIC_PLAUSIBLE_DOMAIN` | Plausible, for the domain you registered there |
| `PUBLIC_GA_ID` | Google Analytics 4, with your measurement ID |
| `SITE_URL` | Not analytics, but needed: the address used in canonical links, the sitemap and structured data |

## Project layout

```
src/
  data/         One typed file per business
  lib/          Types, formatting helpers, JSON-LD builders, font preloads
  layouts/      Base (head, SEO, analytics), SiteLayout (header, footer), KitLayout
  components/   MessageBuilder, Gallery, RatesTable, Tabs, Choices, Specs, Pic
  scripts/      Small browser scripts, one per behaviour
  styles/       One stylesheet per template, plus the shared form styles
  pages/        Routes: the start page and the four demo sites
  assets/       Photos and drawings, processed at build time
public/         Favicons and share images
```

## Licence

The code is released under the [MIT licence](LICENSE). The demo business names, copy and pictures are there to show the templates working. The photos were generated with AI and show no real place or person. Replace them with your own before you publish a site.
