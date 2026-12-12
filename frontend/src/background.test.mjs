import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const sourceDir = new URL('.', import.meta.url);
const indexHtml = readFileSync(new URL('../index.html', sourceDir), 'utf8');
const globalStyles = readFileSync(new URL('index.css', sourceDir), 'utf8');
const app = readFileSync(new URL('App.tsx', sourceDir), 'utf8');
const floralComponent = readFileSync(
  new URL('components/FloralBackground/FloralBackground.tsx', sourceDir),
  'utf8',
);
const floralStyles = readFileSync(
  new URL('components/FloralBackground/FloralBackground.css', sourceDir),
  'utf8',
);

function rule(selector) {
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = globalStyles.match(new RegExp(`${escapedSelector}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `Expected a CSS rule for ${selector}`);
  return match[1];
}

test('page uses a light vintage blush-pink background with high-contrast dark plum ink', () => {
  const bodyRule = rule('body');
  assert.match(bodyRule, /background:\s*var\(--c-bg-pink\)/);
  assert.match(bodyRule, /color:\s*var\(--c-ink\)/);
  assert.doesNotMatch(globalStyles, /body::after/);
});

test('typography pairs Lemon Tuesday titles with Shadows Into Light Two body copy', () => {
  const rootRule = rule(':root');
  assert.match(rootRule, /--f-display:[^;]*Lemon Tuesday/);
  assert.match(rootRule, /--f-body:[^;]*Shadows Into Light Two/);
  assert.match(globalStyles, /@font-face\s*\{[^}]*Lemon Tuesday/);
  assert.match(indexHtml, /family=Shadows\+Into\+Light\+Two/);
});

test('sections and frames stay open on the pink background without white card boxes', () => {
  assert.match(rule('.section'), /background:\s*transparent/);
  assert.match(rule('.section--tinted'), /background:\s*transparent/);
  assert.match(rule('.print-frame'), /background:\s*transparent/);
});

test('the app renders the custom unmirrored stepucha_tree.png on both sides', () => {
  assert.equal(
    existsSync(new URL('assets/stepucha_tree.png', sourceDir)),
    true,
    'Expected src/assets/stepucha_tree.png to exist',
  );
  assert.match(app, /<FloralBackground\s*\/>/);
  assert.match(floralComponent, /stepucha_tree\.png/);
  assert.match(floralComponent, /floral-background__trunk/);
  assert.match(floralComponent, /floral-background__ivy/);
  assert.doesNotMatch(floralStyles, /scaleX\(-1\)/);
  assert.doesNotMatch(floralStyles, /display:\s*none/);
});

test('all button variants share the unified vintage pink palette without green or red mixes', () => {
  const primaryAndDark = rule('.btn--primary,\n.btn--dark');
  const ghost = rule('.btn--ghost');
  assert.match(primaryAndDark, /background:\s*var\(--c-vintage-pink-dark\)/);
  assert.doesNotMatch(primaryAndDark, /--c-grass-green|--c-burgundy/);
  assert.match(ghost, /background:\s*var\(--c-vintage-pink-soft\)/);
  assert.match(ghost, /border-color:\s*var\(--c-vintage-pink\)/);
});
