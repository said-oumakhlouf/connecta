export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  (process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : '');

/** The static export can be published without its backend: it is then a showcase only. */
export const HAS_API = API_BASE_URL.trim() !== '';

export const SOURCE_URL = 'https://github.com/said-oumakhlouf/connecta';
