import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { PRODUCTS } from '../data/products';
import { HERO_PHOTO, getHeroSpecs } from '../lib/hero-display';

test('hero facts come from the product data, never from new claims', () => {
  const specs = getHeroSpecs();
  assert.equal(specs.length, 3);
  assert.ok(specs[0].includes(PRODUCTS.ew75.bluetoothVersion));
  assert.ok(specs[1].includes(PRODUCTS.ew75.musicTime));
  assert.ok(specs[2].includes(PRODUCTS.ew75.range));
  assert.doesNotMatch(specs.join(' '), /€|garantie|gratuit|réduction|bruit/i);
});

test('hero photo is a real local photo that exists', () => {
  assert.match(HERO_PHOTO.src, /^\/images\/[a-z0-9-]+\.webp$/);
  assert.match(HERO_PHOTO.alt, /photo réelle/i);
  assert.ok(existsSync(join(__dirname, '..', '..', 'public', HERO_PHOTO.src)));
});
