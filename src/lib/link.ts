/** Prefixes a site path with the folder the site is hosted in. */
export const link = (path: string): string => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
