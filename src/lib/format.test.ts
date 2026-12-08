import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCurrency } from './format.ts';

test('formats money as whole Uganda shillings', () => {
  assert.equal(formatCurrency(50_000), 'UGX 50,000');
  assert.equal(formatCurrency('1250.75'), 'UGX 1,251');
});
