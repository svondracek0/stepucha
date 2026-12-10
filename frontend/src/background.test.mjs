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

test('typography uses Louisville-inspired handwritten script fonts for headings and body', () => {
  const rootRule = rule(':root');
  assert.match(rootRule, /--f-display:[^;]*Louisville Script[^;]*Courgette/);
  assert.match(rootRule, /--f-body:[^;]*Louisville Script[^;]*Kalam/);
  assert.match(indexHtml, /family=Courgette/);
  assert.match(indexHtml, /family=Kalam/);
});

test('sections and frames stay open on the pink background without white card boxes', () => {
  assert.match(rule('.section'), /background:\s*transparent/);
  assert.match(rule('.section--tinted'), /background:\s*transparent/);
  assert.match(rule('.print-frame'), /background:\s*transparent/);
});

test('the app renders realistic photographic side tree trunks stamped with the unmirrored favicon sign', () => {
  assert.equal(
    existsSync(new URL('assets/tree-left.webp', sourceDir)),
    true,
    'Expected src/assets/tree-left.webp to exist',
  );
  assert.equal(
    existsSync(new URL('assets/tree-right.webp', sourceDir)),
    true,
    'Expected src/assets/tree-right.webp to exist',
  );
  assert.match(app, /<FloralBackground\s*\/>/);
  assert.match(floralComponent, /tree-left\.webp/);
  assert.match(floralComponent, /tree-right\.webp/);
  assert.match(floralComponent, /floral-background__trunk/);
  assert.match(floralComponent, /sign-logo\.webp/);
  assert.match(floralComponent, /floral-background__sign/);
  assert.match(floralComponent, /floral-background__ivy/);
  assert.doesNotMatch(floralStyles, /scaleX\(-1\)/);
  assert.doesNotMatch(floralStyles, /display:\s*none/);
});
