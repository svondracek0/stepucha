import assert from 'node:assert/strict';
import test from 'node:test';
import { wedding } from './wedding.ts';

test('wedding content includes the five practical information topics without duplicating RSVP', () => {
  assert.deepEqual(
    wedding.practicalInfo.items.map(({ title }) => title),
    ['Doprava na obřad', 'Jídlo a občerstvení', 'Ubytování', 'Svatební dary', 'Páteční přípravy'],
  );
});

test('wedding content uses the 2027 dates and RSVP deadline', () => {
  assert.equal(wedding.dateLabel, '4.–5. 6. 2027');
  assert.equal(wedding.dateISO, '2027-06-05T13:00:00+02:00');
  assert.equal(wedding.rsvp.deadlineLabel, '31. března 2027');
});

test('practical information has a navigation link', () => {
  assert.ok(wedding.nav.some(({ id }) => id === 'practical-info'));
});

test('practical information topics map to matching image filenames', () => {
  const byTitle = Object.fromEntries(
    wedding.practicalInfo.items.map((item) => [
      item.title,
      (item.images ?? []).map((img) => img.file),
    ]),
  );

  assert.deepEqual(byTitle, {
    'Doprava na obřad': ['transport.jpeg', 'transport_2.jpeg'],
    'Jídlo a občerstvení': ['food_1.jpg', 'cake_1.jpg'],
    Ubytování: ['accomodation_1.jpg', 'accomodation_2.jpg'],
    'Svatební dary': ['gift_1.jpg', 'gift_2.jpg'],
    'Páteční přípravy': ['preps_1.jpg', 'preps_2.jpg'],
  });
});

test('wedding content no longer includes the floating stay-tuned badge', () => {
  assert.equal('stayTuned' in wedding, false);
});
