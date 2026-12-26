// BUILD 34 — the order of the Shopping List: dragged by the user, and by category by itself.
import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore, list, get, patch } from '../docs/js/store.js';
import * as A from '../docs/js/actions.js';
import { setToday } from '../docs/js/util.js';

setToday('2026-12-23'); await openStore(); A.createBook('Test');
const ok = r => { assert.ok(r && r.ok, r && r.error); return r; };
const cat = name => list('cat').find(c => c.name === name && c.type === 'expense' && !c.parent).id;
const Food = cat('Food'), Transport = cat('Transport'), Shopping = cat('Shopping');
const add = (name, c) => { const it = ok(A.shopAdd(name, '')).item; if (c) ok(A.shopUpdate(it.id, { cat: c })); return it.id; };
const names = () => A.shopList().map(i => i.name).join(' ');
const id = name => list('shop').find(i => i.name === name && i.st !== 'P').id;
const writes = fn => { const before = {}; list('shop').forEach(i => { before[i.id] = i.u; }); fn(); return list('shop').filter(i => before[i.id] !== i.u).map(i => i.name).sort().join(' '); };

test('a new item goes to the end; dragging puts one item where it is dropped and writes only that item', () => {
  ['A', 'B', 'C', 'D'].forEach(n => add(n));
  assert.equal(names(), 'A B C D');
  assert.equal(writes(() => ok(A.shopMove(id('D'), id('B')))), 'D', 'only the dragged item is written'); assert.equal(names(), 'A D B C');
  ok(A.shopMove(id('A'), '')); assert.equal(names(), 'D B C A', 'beforeId "" = to the end');
  ok(A.shopMove(id('C'), id('D'))); assert.equal(names(), 'C D B A', 'to the very top');
  assert.equal(ok(A.shopMove(id('D'), id('B'))).moved, false, 'dropped where it was: nothing is written'); assert.equal(names(), 'C D B A');
  assert.equal(ok(A.shopMove(id('A'), '')).moved, false); assert.equal(ok(A.shopMove(id('B'), id('B'))).moved, false);
  assert.ok(A.shopMove('nope', '').error);
  add('E'); assert.equal(names(), 'C D B A E', 'the next new item still goes to the end');
});

test('with no room left between two neighbours the list is numbered again, in the same order', () => {
  for (let n = 0; n < 60; n++) ok(A.shopMove(id(n % 2 ? 'A' : 'B'), id('D')));        // 60 drops into the same gap, just above D
  assert.equal(names(), 'C B A D E');
  const s = A.shopList().map(i => i.sort); assert.ok(s.every((x, n) => !n || x > s[n - 1]), 'the numbers still rise: ' + s.join(','));
  // two devices gave two items the same number: a drop between them still lands between them
  patch('shop', id('A'), { sort: 5 }); patch('shop', id('B'), { sort: 5 }); const first = A.shopList().find(i => i.sort === 5).name, second = first === 'A' ? 'B' : 'A';
  ok(A.shopMove(id('E'), id(second))); const L = A.shopList().map(i => i.name); assert.equal(L.indexOf('E'), L.indexOf(first) + 1); assert.equal(L.indexOf(second), L.indexOf('E') + 1);
});

test('by category, by itself: an unticked item that gets a category goes under the last item of that category', () => {
  list('shop').forEach(i => ok(A.shopDelete(i.id)));
  add('Rice', Food); add('Soap'); add('Bus', Transport); add('Shirt');
  assert.equal(names(), 'Rice Soap Bus Shirt', 'the first item of a category stays where it is');
  add('Oil', Food); assert.equal(names(), 'Rice Oil Soap Bus Shirt', 'a new Food item goes under Rice');
  add('Rickshaw', Transport); assert.equal(names(), 'Rice Oil Soap Bus Rickshaw Shirt');
  add('Milk', Food); assert.equal(names(), 'Rice Oil Milk Soap Bus Rickshaw Shirt');
  add('Pen'); assert.equal(names(), 'Rice Oil Milk Soap Bus Rickshaw Shirt Pen', 'no category: the end');
  // already beside its category: it stays
  ok(A.shopMove(id('Soap'), id('Rice'))); ok(A.shopUpdate(id('Soap'), { cat: Food })); assert.equal(names(), 'Soap Rice Oil Milk Bus Rickshaw Shirt Pen');
  // a sub-category chosen for an item with no category gives it the category — and the place
  const tea = ok(A.addCategory({ name: 'Tea', type: 'expense', parent: Food })).id; add('Lipton'); ok(A.shopUpdate(id('Lipton'), { sub: tea }));
  assert.equal(get('shop', id('Lipton')).cat, Food); assert.equal(names(), 'Soap Rice Oil Milk Lipton Bus Rickshaw Shirt Pen');
});

test('a TICKED item never moves by itself (at the shop the row being priced stays under the finger)', () => {
  ok(A.shopUpdate(id('Pen'), { checked: true })); ok(A.shopUpdate(id('Pen'), { price: 20, cat: Food }));
  assert.equal(names(), 'Soap Rice Oil Milk Lipton Bus Rickshaw Shirt Pen');
  ok(A.shopUpdate(id('Shirt'), { checked: true, cat: Shopping })); assert.equal(names(), 'Soap Rice Oil Milk Lipton Bus Rickshaw Shirt Pen');
  ok(A.shopMove(id('Pen'), id('Bus'))); assert.equal(names(), 'Soap Rice Oil Milk Lipton Pen Bus Rickshaw Shirt', 'but it can always be dragged');
});

test('Sort by category: categories in the order they first appear, their items in the order they have, no category last', () => {
  list('shop').forEach(i => ok(A.shopDelete(i.id)));
  ['Bus', 'Pen', 'Rice', 'Shirt', 'Taxi', 'Cup', 'Oil'].forEach(n => add(n));
  const set = (n, c) => patch('shop', id(n), { cat: c });                       // as a ticked item gets it: without moving
  set('Bus', Transport); set('Rice', Food); set('Shirt', Shopping); set('Taxi', Transport); set('Oil', Food);
  assert.equal(names(), 'Bus Pen Rice Shirt Taxi Cup Oil'); assert.equal(A.shopCatOrder().sorted, false);
  assert.ok(ok(A.shopSortByCat()).moved > 0); assert.equal(names(), 'Bus Taxi Rice Oil Shirt Pen Cup'); assert.equal(A.shopCatOrder().sorted, true);
  assert.equal(ok(A.shopSortByCat()).moved, 0, 'already in order: nothing is written');
  ok(A.shopMove(id('Cup'), id('Bus'))); assert.equal(names(), 'Cup Bus Taxi Rice Oil Shirt Pen', 'dragging stays free after a sort'); assert.equal(A.shopCatOrder().sorted, false);
});

test('what was bought keeps its place in its purchase, and is never moved or counted', () => {
  list('shop').filter(i => i.st !== 'P').forEach(i => ok(A.shopDelete(i.id)));
  const Cash = list('acc').find(a => a.name === 'Cash').id;
  ok(A.addEntry({ type: 'opening_balance', date: '2026-12-01', amount: 5000, acc: Cash }));
  const a = add('First'), b = add('Second'), c = add('Third');
  ok(A.shopMove(c, a));                                                              // Third First Second
  [a, b, c].forEach((x, n) => ok(A.shopUpdate(x, { checked: true, price: 100 + n, cat: Food })));
  const bid = ok(A.shopCheckout({ itemIds: [a, b, c], type: 'paid', date: '2026-12-23', acc: Cash }, true)).batchId;
  assert.deepEqual(A.shopBatchView(bid).items.map(i => i.name), ['Third', 'First', 'Second'], 'the purchase lists them in the order of the list');
  assert.equal(A.shopList().length, 0); assert.ok(A.shopMove(a, '').error, 'a bought item cannot be moved');
  const x = add('New one'); ok(A.shopMove(x, a)); assert.equal(names(), 'New one', 'a bought item is not a place to drop before');
});
