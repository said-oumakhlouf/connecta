import { Chakra_Petch, Manrope, Sora } from 'next/font/google';

/** Brand typography of the home hero (same faces as the CONNECTA V2 identity). */
export const heroDisplay = Sora({ subsets: ['latin'], display: 'swap', variable: '--font-hero-display' });
export const heroBody = Manrope({ subsets: ['latin'], display: 'swap', variable: '--font-hero-body' });
export const heroLabel = Chakra_Petch({
  subsets: ['latin'],
  weight: ['500', '600'],
  display: 'swap',
  variable: '--font-hero-label',
});
