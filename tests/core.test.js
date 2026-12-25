const test = require('node:test');
const assert = require('node:assert');
const Core = require('../core.js');

test('GSTIN format and check digit', () => {
  assert.ok(Core.validGstin('27AAPFU0939F1ZV'));
  assert.ok(!Core.validGstin('27AAPFU0939F1ZA'));
  assert.ok(!Core.validGstin('hello'));
});
test('totals, discount and round off', () => {
  const t = Core.totals([{ q: 2, r: 100, g: 18, disc: 10 }, { q: 1, r: 99.99, g: 5 }]);
  assert.strictEqual(t.sub, 279.99);
  assert.strictEqual(t.tax, 37.4);
  assert.strictEqual(t.total, 317);
  assert.strictEqual(Math.round((t.first + t.second) * 100) / 100, t.tax);
});
test('negative and junk numbers count as zero', () => assert.strictEqual(Core.totals([{ q: -1, r: 'x', g: 18 }]).total, 0));
test('amount in words', () => {
  assert.strictEqual(Core.words(0), 'Zero');
  assert.strictEqual(Core.words(12345678), 'One Crore Twenty Three Lakh Forty Five Thousand Six Hundred Seventy Eight');
  assert.strictEqual(Core.words(1500000000), 'One Hundred Fifty Crore');
});
test('CSV cells cannot start a formula', () => assert.ok(Core.csv([{ d: '=1+1', h: '', q: 1, r: 1, g: 0 }]).includes(`"'=1+1"`)));
