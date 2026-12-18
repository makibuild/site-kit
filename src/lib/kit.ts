export const kit = {
  name: 'makibuild site kit',
  studio: 'makibuild',
  studioUrl: 'https://makibuild.com',
  repoUrl: 'https://github.com/makibuild/site-kit',
};

/**
 * Analytics stays off until one of these is set in the environment at build time.
 * PUBLIC_PLAUSIBLE_DOMAIN: the domain registered in Plausible.
 * PUBLIC_GA_ID: a Google Analytics 4 measurement ID.
 */
export const analytics = {
  plausibleDomain: import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN as string | undefined,
  gaId: import.meta.env.PUBLIC_GA_ID as string | undefined,
};
