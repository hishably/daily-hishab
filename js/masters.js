// Daily Hishab — Masters & Categories (build 37): everything that can be ADDED to the book, in one place.
// An account, a credit card, a deposit, an FDR, a DPS, an insurance policy, a person, a business, an organization, a loan,
// an investment, a share or a bond, a project, a category, a sub-category, a currency, a staff member — each is one line of MASTERS below.
// The page draws a tile for each (how many there are, "+" to add one, a tap to see them); "Add new…" lists them all to
// search. Nothing here is a second way of keeping anything: a tile opens the same form and the same pages as before.
// The Categories page (budgets, sub-categories, edit, delete) is opened from the category tiles here; it has no line of its own in the menus.
//
// TO ADD A NEW KIND OF THING to the app: write its form, then add ONE entry to MASTERS —
//   { id, grp (the heading it goes under), name ("Add <name>"), many (the tile's title), sub (a line about it), ic, c (colour),
//     rows(): [{ a: the action a tap calls, id, coll, t: title, d: line under it, r: figure at the right, off: dimmed }],
//     add(): open its form,   and, where it is not a list of its own:  count(): how many · open(): what a tap on the tile opens,
//     admin: true = only an Admin sees it }
// — and it is on the page, in "Add new…" and counted, with nothing else to change.
import { S, get, list, getD } from './store.js';
import * as A from './actions.js';
import { pages, acts, inputs, h, sheet, render, choose, menu, ic, showPage } from './ui.js';
import { accCur, symOf, owed, insLife, SAVING_OPEN, schedule, SEC_KINDS, secKind, secUnits } from './ledger.js';
import { num, r2, money, units, today, niceDate, cashRank } from './util.js';
import { openEntry, accountForm, personForm, projectForm, investmentForm, categoryForm, policyForm, securityForm, catOpts } from './form.js';

const ACC_KIND = { cash: 'Cash', bank: 'Bank', mfs: 'Mobile banking', wallet: 'Wallet' };
const by = f => (a, b) => String(f(a) || '').localeCompare(String(f(b) || ''));
const name = (c, id) => (get(c, id) || {}).name || '';
// a deposit, an FDR or a DPS, as rows: the open ones first
const savRows = c => () => { const D = getD(); return list(c).sort((a, b) => (D[c][a.id].status !== 'Active') - (D[c][b.id].status !== 'Active') || a.name.localeCompare(b.name)).map(d => { const s = D[c][d.id], sc = c === 'dps' ? schedule(d, s.n, today()) : null;
  return { a: 'saving', coll: c, id: d.id, t: d.name, d: [d.bank, sc && num(d.inst) ? money(d.inst) + (sc.per ? ' / ' + sc.per : '') : '', sc && sc.next && s.status === 'Active' ? 'next ' + niceDate(sc.next) : '', d.maturity && !sc ? 'matures ' + niceDate(d.maturity) : '', s.status === 'Active' ? '' : s.status].filter(Boolean).join(' · '), r: money(s.principal), off: s.status !== 'Active' }; }); };
const pplRows = kind => () => { const D = getD(); return list('ppl').filter(p => (p.type === 'Business' || p.type === 'Organization' ? p.type : 'Individual') === kind).sort(by(p => p.name)).map(p => { const o = owed(D.ppl[p.id]);
  return { a: 'party', id: p.id, t: p.name, d: [p.contact, o.net > 0 ? 'owes you' : o.net < 0 ? 'you owe' : ''].filter(Boolean).join(' · '), r: o.net ? money(Math.abs(o.net)) : '', cls: o.net > 0 ? 'pos' : o.net < 0 ? 'neg' : '' }; }); };
const catCount = (type, sub) => list('cat').filter(c => c.type === type && !!c.parent === !!sub).length;
const goCats = type => { acts.catTab({ dataset: { t: type } }); showPage('categories'); };
// a sub-category belongs to a category: which kind first, then the category, then its name
const addSub = () => menu('A sub-category of …', [['An expense category', 'expense'], ['An income category', 'income']].map(x => [x[0], () => choose({ title: 'Sub-category under …', ph: 'Search categories', items: () => catOpts(x[1]),
  add: { label: '+ Add Category', fn: (text, done) => categoryForm(x[1], '', text, done) }, onPick: id => categoryForm(x[1], id, '') })]));

export const MASTERS = [
  { id: 'acc', grp: 'Money', name: 'Account', many: 'Accounts', sub: 'Cash, bank, mobile banking, wallet', ic: 'bank', c: '#059669', add: () => accountForm(),
    rows: () => { const D = getD(); return list('acc').filter(a => a.type !== 'cc').sort((x, y) => (x.st === 'Inactive') - (y.st === 'Inactive') || cashRank(x) - cashRank(y) || x.name.localeCompare(y.name)).map(a => ({ a: 'acc', id: a.id, t: a.name, d: (ACC_KIND[a.type] || a.type) + ((a.cur || 'BDT') !== 'BDT' ? ' · ' + a.cur : '') + (a.st === 'Inactive' ? ' · hidden' : ''), r: units(D.acc[a.id] || 0, symOf(S.B, accCur(S.B, a.id)).trim()), off: a.st === 'Inactive' })); } },
  { id: 'cc', grp: 'Money', name: 'Credit card', many: 'Credit cards', sub: 'Limit, statement day, due day', ic: 'card', c: '#7C3AED', add: () => accountForm(null, null, 'cc'),
    rows: () => { const D = getD(); return list('acc').filter(a => a.type === 'cc').sort(by(a => a.name)).map(a => ({ a: 'card', id: a.id, t: a.name, d: 'Credit card' + (a.st === 'Inactive' ? ' · hidden' : ''), r: money(Math.max(0, -(D.acc[a.id] || 0))), cls: (D.acc[a.id] || 0) < 0 ? 'neg' : '', off: a.st === 'Inactive' })); } },

  { id: 'dep', grp: 'Savings & insurance', name: 'Deposit', many: 'Deposits', sub: 'Savings you can add to', ic: 'safe', c: '#2563EB', add: () => openEntry({ type: SAVING_OPEN.dep }), rows: savRows('dep') },
  { id: 'fdr', grp: 'Savings & insurance', name: 'FDR', many: 'FDR', sub: 'Fixed deposit, for a term', ic: 'lock', c: '#0891B2', add: () => openEntry({ type: SAVING_OPEN.fdr }), rows: savRows('fdr') },
  { id: 'dps', grp: 'Savings & insurance', name: 'DPS', many: 'DPS', sub: 'Monthly, weekly — any period', ic: 'cal', c: '#7C3AED', add: () => openEntry({ type: SAVING_OPEN.dps }), rows: savRows('dps') },
  { id: 'ins', grp: 'Savings & insurance', name: 'Insurance policy', many: 'Insurance', sub: 'Life, health, motor …', ic: 'shield', c: '#0E7490', add: () => policyForm(''),
    rows: () => { const D = getD(); return list('ins').sort((a, b) => (D.ins[a.id].status !== 'Active') - (D.ins[b.id].status !== 'Active') || a.name.localeCompare(b.name)).map(p => { const o = D.ins[p.id], sc = schedule(p, o.n, today());
      return { a: 'policy', id: p.id, t: p.name, d: [p.company, insLife(p) ? 'savings' : 'protection', o.status === 'Active' ? (sc.next && num(p.prem) ? 'next ' + niceDate(sc.next) : '') : 'ended'].filter(Boolean).join(' · '), r: money(o.paid), off: o.status !== 'Active' }; }); } },

  { id: 'person', grp: 'People & loans', name: 'Person', many: 'Persons', sub: 'Someone you deal with', ic: 'user', c: '#4F46E5', add: () => personForm('', null, '', 'Individual'), rows: pplRows('Individual') },
  { id: 'business', grp: 'People & loans', name: 'Business', many: 'Businesses', sub: 'A shop, a supplier, a client', ic: 'bag', c: '#D97706', add: () => personForm('', null, '', 'Business'), rows: pplRows('Business') },
  { id: 'org', grp: 'People & loans', name: 'Organization', many: 'Organizations', sub: 'A school, an office, a society', ic: 'users', c: '#0D9488', add: () => personForm('', null, '', 'Organization'), rows: pplRows('Organization') },
  { id: 'loan', grp: 'People & loans', name: 'Loan', many: 'Loans', sub: 'Given or taken, repaid in parts', ic: 'loan', c: '#D97706',
    add: () => menu('A new loan', [['Loan Given — I lent money', () => openEntry({ type: 'loan_given' })], ['Loan Received — I borrowed money', () => openEntry({ type: 'loan_received' })]]),
    rows: () => { const D = getD(); return list('loan').sort((a, b) => (D.loan[a.id].status !== 'Active') - (D.loan[b.id].status !== 'Active') || (a.date < b.date ? 1 : -1)).map(l => { const s = D.loan[l.id], left = r2(num(l.amount) - s.paid);
      return { a: 'loan', id: l.id, t: l.name, d: [name('ppl', l.person), l.type === 'given' ? 'you gave' : 'you took', s.status === 'Active' ? '' : s.status].filter(Boolean).join(' · '), r: money(s.status === 'Active' ? left : 0), cls: l.type === 'given' ? 'pos' : 'neg', off: s.status !== 'Active' }; }); } },

  { id: 'inv', grp: 'Investments & projects', name: 'Investment', many: 'Investments', sub: 'Capital put in, profit, taken out', ic: 'trend', c: '#2563EB', add: () => investmentForm(''),
    rows: () => { const D = getD(); return list('inv').sort((a, b) => (a.st === 'Closed') - (b.st === 'Closed') || a.name.localeCompare(b.name)).map(v => ({ a: 'editInv', id: v.id, t: v.name, d: v.st === 'Closed' ? 'closed' : 'capital', r: money(D.inv[v.id].cap), off: v.st === 'Closed' })); } },
  { id: 'sec', grp: 'Investments & projects', name: 'Share / bond', many: 'Shares & bonds', sub: 'IPO, shares, funds, govt bonds', ic: 'candle', c: '#0D9488', add: () => securityForm(''),
    rows: () => { const D = getD(); return list('sec').sort((a, b) => (D.sec[a.id].status !== 'Active') - (D.sec[b.id].status !== 'Active') || a.name.localeCompare(b.name)).map(p => { const o = D.sec[p.id];
      return { a: 'security', id: p.id, t: p.name, d: [(SEC_KINDS.find(k => k[0] === secKind(p)) || [])[1], secUnits(p) && o.units > 1e-9 ? o.units + ' units' : '', o.status === 'Active' ? '' : o.status.toLowerCase()].filter(Boolean).join(' · '), r: money(o.value), off: o.status !== 'Active' }; }); } },
  { id: 'prj', grp: 'Investments & projects', name: 'Project', many: 'Projects', sub: 'Its income and costs kept apart', ic: 'folder', c: '#D97706', add: () => projectForm(''),
    rows: () => list('prj').sort((a, b) => (a.st === 'Completed') - (b.st === 'Completed') || a.name.localeCompare(b.name)).map(j => ({ a: 'prj', id: j.id, t: j.name, d: [j.type, j.st === 'Completed' ? 'completed' : ''].filter(Boolean).join(' · '), r: '', off: j.st === 'Completed' })) },

  { id: 'xcat', grp: 'Categories', name: 'Expense category', many: 'Expense categories', sub: 'With budgets — Food, rent …', ic: 'out', c: '#E11D48', add: () => categoryForm('expense', '', ''), count: () => catCount('expense', false), open: () => goCats('expense') },
  { id: 'icat', grp: 'Categories', name: 'Income category', many: 'Income categories', sub: 'Salary, sales, freelance …', ic: 'in', c: '#059669', add: () => categoryForm('income', '', ''), count: () => catCount('income', false), open: () => goCats('income') },
  { id: 'sub', grp: 'Categories', name: 'Sub-category', many: 'Sub-categories', sub: 'Lunch under Food …', ic: 'tag', c: '#0D9488', add: addSub, count: () => catCount('expense', true) + catCount('income', true), open: () => goCats('expense') },

  { id: 'cur', grp: 'The book', admin: true, name: 'Currency', many: 'Currencies', sub: 'For foreign wallets and income', ic: 'globe', c: '#0891B2', add: () => acts.curAdd(), count: () => (S.B.set.currencies && Array.isArray(S.B.set.currencies.v) ? S.B.set.currencies.v.length : 0), open: () => showPage('settings') },
  { id: 'usr', grp: 'The book', admin: true, name: 'Staff member', many: 'Staff', sub: 'Someone else who uses this book', ic: 'users', c: '#475569', add: () => acts.addUser(), count: () => list('usr').length, open: () => showPage('settings') }];

const seen = () => MASTERS.filter(m => !m.admin || A.isAdmin());
const find = id => MASTERS.find(m => m.id === id);
const countOf = m => (m.count ? m.count() : m.rows().length);
const mico = (m, size) => '<span class="mi" style="--c:' + m.c + '">' + ic(m.ic, size || 20) + '</span>';
const rowHtml = (m, x) => '<button class="row' + (x.off ? ' rev' : '') + '" data-a="' + x.a + '" data-id="' + h(x.id) + '"' + (x.coll ? ' data-coll="' + x.coll + '"' : '') + '>' + mico(m, 18) + '<div class="m"><div class="t">' + h(x.t) + '</div>' + (x.d ? '<div class="d">' + h(x.d) + '</div>' : '') + '</div>' + (x.r ? '<div class="a ' + (x.cls || '') + '">' + x.r + '</div>' : '') + '</button>';

pages.masters = { title: 'Masters & Categories', render() {
  const all = seen(), grps = []; all.forEach(m => { if (grps.indexOf(m.grp) < 0) grps.push(m.grp); });
  const tile = m => { const n = countOf(m);
    return '<div class="mt" style="--c:' + m.c + '"><button class="mb" data-a="mOpen" data-id="' + m.id + '">' + mico(m) + '<span class="m"><b>' + h(m.many) + '</b><small>' + h(m.sub) + '</small></span><span class="mn' + (n ? '' : ' z') + '">' + n + '</span></button>' +
      '<button class="mp" data-a="mAdd" data-id="' + m.id + '" aria-label="Add ' + h(m.name) + '" title="Add ' + h(m.name) + '">' + ic('plus', 18, 2.4) + '</button></div>'; };
  return '<div class="mhead"><div><b>Add anything new to your book</b><small>Tap + on a tile to add one, or the tile to see what you have.</small></div><button class="btn p" data-a="mNew">' + ic('plus', 16, 2.6) + 'Add new…</button></div>' +
    grps.map(g => '<div class="sec">' + h(g) + '</div><div class="mg">' + all.filter(m => m.grp === g).map(tile).join('') + '</div>').join('');
} };
// "+" on a tile, and "Add new…" (every kind, to search)
acts.mAdd = el => { const m = find(el.dataset.id); if (m) m.add(); };
acts.mNew = () => choose({ title: 'Add new …', ph: 'Search: account, DPS, insurance, category …', search: true, items: seen().map(m => ({ id: m.id, label: m.name, sub: m.sub, ico: mico(m, 18) })), onPick: id => { const m = find(id); if (m) m.add(); } });
// a tap on a tile: what there is of that kind (a tap on one opens it, as its own page does), with "+ Add" at the top
let mQ = '';
acts.mOpen = el => { const m = find(el.dataset.id); if (!m) return; if (m.open) { m.open(); return; } mQ = '';
  sheet(m.many, '', { head: '<button class="btn s p noprint" data-a="mAdd" data-id="' + m.id + '">' + ic('plus', 14, 2.6) + 'Add</button>', render: () => { const rows = m.rows(), q = mQ.trim().toLowerCase(), hit = rows.filter(x => !q || (x.t + ' ' + (x.d || '')).toLowerCase().indexOf(q) >= 0);
    return (rows.length > 7 ? '<div class="bar"><input class="in" type="search" style="flex:1" placeholder="Search ' + h(m.many.toLowerCase()) + '" value="' + h(mQ) + '" data-i="mQ" autocomplete="off" aria-label="Search"></div>' : '') +
      '<div class="rows" id="mRows">' + (hit.map(x => rowHtml(m, x)).join('') || '<div class="empty">' + (rows.length ? 'Nothing matches “' + h(mQ.trim()) + '”' : 'None yet. Tap “Add” to add the first ' + h(m.name.toLowerCase()) + '.') + '</div>') + '</div>'; } });
};
// the search box of that list: the rows are filtered where they are, so the box keeps the typing
inputs.mQ = el => { mQ = el.value; const q = mQ.trim().toLowerCase(), box = el.closest('.sh-b'); if (!box) return;
  box.querySelectorAll('#mRows > .row').forEach(r => { r.hidden = !!q && r.textContent.toLowerCase().indexOf(q) < 0; }); };
