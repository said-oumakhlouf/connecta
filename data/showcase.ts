import type { ApiProduct } from '@/lib/shop-api';
import { OFFERS } from './offers';
import { PRODUCTS } from './products';

/** Shown when the site is published without its API. It can be browsed, not ordered. */
export const SHOWCASE_PRODUCT: ApiProduct = {
  id: 1,
  name: PRODUCTS.ew75.name,
  slug: 'hoco-ew75',
  price: OFFERS.solo.price * 100,
  duoPrice: OFFERS.duo.price * 100,
  stock: 20,
  active: true,
};
