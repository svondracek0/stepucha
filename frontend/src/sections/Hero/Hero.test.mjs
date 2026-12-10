import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const heroDir = new URL('.', import.meta.url);
const mainAssetUrl = new URL('../../assets/main.jpeg', heroDir);
const heroComponent = readFileSync(new URL('Hero.tsx', heroDir), 'utf8');
const heroStyles = readFileSync(new URL('Hero.css', heroDir), 'utf8');
const headerStyles = readFileSync(
  new URL('../../components/SiteHeader/SiteHeader.css', heroDir),
  'utf8',
);

test('main.jpeg lives in src/assets so builds do not wipe it and Hero renders it as the main picture', () => {
  assert.equal(existsSync(mainAssetUrl), true, 'Expected src/assets/main.jpeg to exist');
  assert.match(heroComponent, /assets\/main\.jpeg/);
  assert.doesNotMatch(heroComponent, /sign-logo\.webp/);
  assert.match(heroComponent, /<h1[^>]*id="hero-heading"/);
  assert.match(heroComponent, /wedding\.couple\.first/);
});

test('hero photo is prominent while the header favicon mark is scaled down to lesser importance', () => {
  assert.match(heroStyles, /\.hero__photo\s*\{/);
  const logoImgRule = headerStyles.match(/\.site-header__logo-img\s*\{([^}]*)\}/);
  assert.ok(logoImgRule, 'Expected .site-header__logo-img rule');
  const widthMatch = logoImgRule[1].match(/width:\s*(\d+)px/);
  assert.ok(widthMatch, 'Expected pixel width on .site-header__logo-img');
  assert.ok(
    Number(widthMatch[1]) <= 30,
    `Expected header favicon mark width <= 30px, got ${widthMatch[1]}px`,
  );
});
