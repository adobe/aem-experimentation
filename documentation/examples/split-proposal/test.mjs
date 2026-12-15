import assert from 'node:assert/strict';
import { compare, proposeSplit } from './proposeSplit.mjs';

// The shape documented for `window.hlx.experiment` in the README.
const config = {
  id: 'hero-test',
  variantNames: ['control', 'challenger-1', 'challenger-2'],
  variants: {
    control: { percentageSplit: '0.3334' },
    'challenger-1': { percentageSplit: '0.3333' },
    'challenger-2': { percentageSplit: '0.3333' },
  },
};
const counts = (c1, c2) => ({
  control: { views: 10000, conversions: 1000 },
  'challenger-1': { views: 10000, conversions: c1 },
  'challenger-2': { views: 10000, conversions: c2 },
});

assert.equal(compare({ views: 20, conversions: 2 }, { views: 20, conversions: 5 }), null);
assert.equal(compare({ views: 1000, conversions: 3 }, { views: 1000, conversions: 500 }), null);
assert.throws(() => compare({ views: 10, conversions: 11 }, { views: 10, conversions: 1 }));

const unclear = proposeSplit(config, counts(1050, 980));
assert.deepEqual(unclear.decisions.map((d) => d.verdict), ['inconclusive', 'inconclusive']);
assert.equal(unclear.changed, false);
assert.deepEqual(unclear.split, unclear.current);

const loser = proposeSplit(config, counts(1020, 500));
assert.deepEqual(loser.decisions.map((d) => d.verdict), ['inconclusive', 'worse']);
assert.deepEqual(loser.split, { control: 44, 'challenger-1': 33, 'challenger-2': 23 });
assert.deepEqual(loser.metadata, { 'Experiment Split': '33, 23' });

const both = proposeSplit(config, counts(1700, 500));
assert.deepEqual(both.split, { control: 34, 'challenger-1': 43, 'challenger-2': 23 });

const winner = proposeSplit(config, counts(1700, 1010));
assert.deepEqual(winner.split, { control: 24, 'challenger-1': 43, 'challenger-2': 33 });

const floor = proposeSplit(config, counts(1020, 500), { maxShift: 50, minShare: 5 });
assert.equal(floor.split['challenger-2'], 5);
Object.values(winner.split).forEach((v) => assert.ok(Number.isInteger(v) && v >= 5));
assert.equal(Object.values(winner.split).reduce((a, b) => a + b), 100);

assert.throws(() => proposeSplit(config, { control: counts(1, 1).control }), /No counts/);
assert.throws(() => proposeSplit({ variantNames: ['control'], variants: {} }, {}), /challenger/);
console.log('All checks passed');
