// BUILD 36 — CASH FIRST: wherever accounts are listed, Cash comes first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore, list, S, getD, patch } from '../docs/js/store.js';
import * as A from '../docs/js/actions.js';
import { setToday, cashRank } from '../docs/js/util.js';
import { dataSheets } from '../docs/js/export.js';

setToday('2026-12-26'); await openStore(); A.createBook('Test');
const ok = r => { assert.ok(r && r.ok, r && r.error); return r; };
const names = () => list('acc').map(a => a.name);
const reverse = () => { const o = S.B.acc, n = {}; Object.keys(o).reverse().forEach(k => { n[k] = o[k]; }); S.B.acc = n; };

test('a new book lists Cash first; so does a book that holds its accounts in another order', () => {
  assert.deepEqual(names(), ['Cash', 'bKash', 'Nagad', 'Payoneer', 'Wise']);
  reverse(); assert.deepEqual(Object.values(S.B.acc).map(a => a.name), ['Wise', 'Payoneer', 'Nagad', 'bKash', 'Cash'], 'the book itself: Cash last');
  assert.deepEqual(names(), ['Cash', 'Wise', 'Payoneer', 'Nagad', 'bKash'], 'listed: Cash first, the others in the order they have');
});

test('the account named "Cash", then the other accounts of kind Cash, then the rest', () => {
  ok(A.addAccount({ name: 'Bank Asia', type: 'bank', cur: 'BDT' })); ok(A.addAccount({ name: 'Home safe', type: 'cash', cur: 'BDT' })); ok(A.addAccount({ name: 'A card', type: 'cc', cur: 'BDT' }));
  assert.deepEqual(names(), ['Cash', 'Home safe', 'Wise', 'Payoneer', 'Nagad', 'bKash', 'Bank Asia', 'A card']);
  assert.deepEqual([{ type: 'cash', name: ' cash ' }, { type: 'cash', name: 'Till' }, { type: 'bank', name: 'Cash' }, { type: 'mfs', name: 'bKash' }, null].map(cashRank), [0, 1, 2, 2, 2], 'a bank account that is only NAMED Cash is not a Cash account');
  const cash = list('acc')[0]; patch('acc', cash.id, { name: 'Pocket' }); assert.deepEqual(names().slice(0, 2), ['Pocket', 'Home safe'], 'with none named Cash: the Cash accounts in the order they have');
  patch('acc', cash.id, { name: 'Cash' }); assert.equal(list('ppl').length, 0); assert.ok(list('cat').length > 5, 'the other lists are as they were');
});

test('the Excel file: the Accounts tab starts with Cash, cards last', () => {
  const sheet = dataSheets(S.B, getD(), { today: '2026-12-26', from: '2026-12-01', to: '2026-12-31', period: 'December 2026', by: 'Tester', book: '' }).sheets.find(s => s.name === 'Accounts'), col = sheet.rows.slice(1).map(r => (r[0] && r[0].v !== undefined ? r[0].v : r[0])).filter(x => typeof x === 'string');
  assert.deepEqual(col.slice(0, 2), ['Cash', 'Home safe'], col.join(' · ')); assert.ok(col.indexOf('A card') > col.indexOf('bKash'), 'cards after the other accounts'); assert.ok(col.indexOf('Bank Asia') < col.indexOf('bKash'), 'the rest by name');
});
