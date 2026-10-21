import { PRODUCTS } from '../data/products';

const ew75 = PRODUCTS.ew75;

/** Real photo of the product (earbuds in their open charging case), used by the home hero. */
export const HERO_PHOTO = {
  src: '/images/hoco-ew75-photo-1200.webp',
  alt: 'Photo réelle des écouteurs Hoco EW75 dans leur boîtier de recharge ouvert',
  width: 1200,
  height: 876,
} as const;

/** Short facts shown under the hero price. Taken from the product data (printed on the EW75 packaging). */
export function getHeroSpecs(): string[] {
  return [`Bluetooth ${ew75.bluetoothVersion}`, `Jusqu’à ${ew75.musicTime} d’écoute`, `Portée ${ew75.range}`];
}
