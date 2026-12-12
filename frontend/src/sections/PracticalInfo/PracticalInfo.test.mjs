import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const dir = new URL('.', import.meta.url);
const assetsDir = new URL('../../assets/practical/', dir);
const component = readFileSync(new URL('PracticalInfo.tsx', dir), 'utf8');
const styles = readFileSync(new URL('PracticalInfo.css', dir), 'utf8');

test('all ten practical-info photos are stored in src/assets/practical', () => {
  const expectedFiles = [
    'accomodation_1.jpg',
    'accomodation_2.jpg',
    'cake_1.jpg',
    'food_1.jpg',
    'gift_1.jpg',
    'gift_2.jpg',
    'preps_1.jpg',
    'preps_2.jpg',
    'transport.jpeg',
    'transport_2.jpeg',
  ];

  for (const file of expectedFiles) {
    assert.equal(
      existsSync(new URL(file, assetsDir)),
      true,
      `Expected src/assets/practical/${file} to exist`,
    );
  }
  assert.equal(existsSync(new URL('food_3.jpg', assetsDir)), false);
  assert.equal(existsSync(new URL('party_1.jpg', assetsDir)), false);
});

test('PracticalInfo renders a vertical list with optional side-embedded images per topic', () => {
  assert.match(component, /<ol[^>]*className="practical-info__list"/);
  assert.match(component, /assets\/practical\//);
  assert.match(component, /practical-info__media/);
  assert.match(styles, /\.practical-info__list\s*\{/);
  assert.doesNotMatch(styles, /repeat\(3,\s*minmax\(0,\s*1fr\)\)/);
});

test('side-embedded practical-info images are wrapped in Instax-style photo frames', () => {
  assert.match(component, /practical-info__instax/);
  assert.match(component, /practical-info__photo-window/);
  assert.match(styles, /--c-instax-paper/);
  assert.match(styles, /\.practical-info__photo-window::after/);
});

test('practical-info topics display a rotating trail-blue bicycle wheel animation instead of numbers', () => {
  assert.doesNotMatch(component, /practical-info__number/);
  assert.match(component, /practical-info__wheel/);
  assert.match(styles, /color:\s*var\(--c-trail-blue\)/);
  assert.match(styles, /@keyframes\s+practical-wheel-spin/);
  assert.match(styles, /animation:\s*practical-wheel-spin/);
});
