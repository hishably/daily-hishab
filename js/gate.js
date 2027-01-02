// Daily Hishab — what stands before the Dashboard: welcome, first set-up, the PIN, joining as staff, plan screens.
// route() looks at the device and shows the one screen that is needed — or the app itself.
import { list, get, hasBook, local, flush, wipe, setting } from './store.js';
import { setMain, niceDate } from './util.js';
import * as A from './actions.js';
import * as Acc from './account.js';
import * as sync from './sync.js';
import * as ads from './ads.js';
import * as Billing from './billing.js';
import { $, h, showPage, initHistory, closeAll, paintMe, avatar, pages, toast, view } from './ui.js';
import { keyForm, openImport } from './settings.js';
import { lang } from './i18n.js';

const CFG = () => globalThis.DH_CONFIG || {}, num0 = x => +x || 0;
const gate = () => $('#gate');
const LOGO = '<img class="logo" src="icons/icon-192.png" alt=""><div class="name">Daily Hishab</div>';
const links = () => '<div class="glinks"><a href="' + h(CFG().PRIVACY_URL || 'privacy.html') + '" target="_blank" rel="noopener">Privacy Policy</a><a href="about.html" target="_blank" rel="noopener">About</a></div>';
let started = false, busy = false;
function show(html) { $('#splash').hidden = true; $('#app').hidden = true; closeAll(); const g = gate(); g.hidden = false; g.className = 'gate'; g.innerHTML = LOGO + html + links(); const f = g.querySelector('[data-focus]'); if (f) f.focus(); }
function err(m) { const e = gate().querySelector('.gerr'); if (e) e.textContent = m || ''; }
function enterApp() {
  $('#splash').hidden = true; gate().hidden = true; gate().innerHTML = ''; $('#app').hidden = false;
  setMain(setting('mainCur')); paintMe(Acc.me()); if (pages.dashboard && pages.dashboard.leave) pages.dashboard.leave();      // balances start hidden every time the app is opened or unlocked
  if (!started) { started = true; initHistory(); }
  A.emiSync();
  // the basic categories: a book made before they were there gets the ones it lacks — once (actions.js: BASIC_CATS)
  if (A.basicCatsDue()) A.addBasicCategories(lang(), true);
  showPage('dashboard', null, true); ads.zone('dashboard');
  // after a Refresh (app.js loads the app again): back on the page that was open — it had been opened already, so its
  // gate is not asked again — and say how the refresh went
  let rf = null; try { rf = JSON.parse(sessionStorage.getItem('dh_refresh') || 'null'); sessionStorage.removeItem('dh_refresh'); } catch (e) { /* ignore */ }
  if (rf && Date.now() - num0(rf.at) < 60000) { if (rf.page && rf.page !== 'dashboard' && pages[rf.page]) showPage(rf.page, null, true); if (rf.msg) toast(String(rf.msg), !!rf.bad); }
  Acc.ensureStamp().catch(() => {}); Acc.checkStamp().then(() => ads.zone(view.page)).catch(() => {});
  // inside the Android app: Pro bought with Google Play on this phone's Play account comes back by itself (a reinstall, a new phone)
  Billing.autoRestore().then(got => { if (got) { toast('Pro is back — your Google Play purchase was found ✓'); ads.zone(view.page); if (view.page === 'settings') showPage('settings', null, true); } }).catch(() => {});
  if (sessionStorage.getItem('dh_after') === 'import') { sessionStorage.removeItem('dh_after'); openImport(); }
}
const pendingJoin = () => { try { return localStorage.getItem('dh_join') || ''; } catch (e) { return ''; } };
const clearJoin = () => { try { localStorage.removeItem('dh_join'); } catch (e) { /* ignore */ } };

export async function route(note) {
  if (busy) return; busy = true;
  try { await decide(note); } catch (e) { console.error(e); show('<div class="gcard"><h2>Something went wrong</h2><p>' + h(e.message || String(e)) + '</p><button class="btn p g" data-g="retry">Try again</button></div>'); } finally { busy = false; }
}
globalThis.dhRoute = route;
async function decide(note) {
  const conf = sync.configured(), acc = sync.account();
  if (!hasBook()) {
    if (conf && !acc) return welcome(note);
    if (conf && acc) {
      show('<div class="gcard"><p style="text-align:center">Opening your book…</p></div>');
      const join = pendingJoin();
      if (join) { try { await sync.joinBook(join); clearJoin(); } catch (e) { clearJoin(); return welcome(e.message, true); } }
      else { const r = await sync.syncNow(); if (r.error && !r.nobook) return welcome('Could not reach Google Drive: ' + r.error, true); }
      // nothing in Drive to open: before a NEW book is started, look for the old one — in the Drive trash, or in the
      // backups (build 39). `skipLost`: the person has chosen to start a new book all the same.
      if (!hasBook()) { if (!skipLost) { let lost = null; try { lost = await sync.findLost(); } catch (e) { lost = null; } if (lost && (lost.books.length || lost.backups.length)) return recover(lost); } return setup(); }
    } else return setup();
  }
  if (sync.state.status === 'revoked') return revoked();
  if (Acc.needsKey()) { try { await Billing.autoRestore(); } catch (e) { /* no Google Play here */ } if (Acc.needsKey()) return needKey(); }
  if (Acc.freeBlocked()) return useApp();
  { const ru = Acc.pinResetUser(); if (ru) return newPin(ru); }       // back from Google after "Forgot PIN?": choose the new PIN
  if (Acc.sessionUser()) return enterApp();
  if (!list('usr').length) return setup(true);                       // a restored / imported book with no users yet
  const a = sync.account();
  if (a) { const mine = list('usr').find(u => (u.email || '').toLowerCase() === a.email.toLowerCase() || (u.owner && u.sub === a.sub));
    if (!mine || mine.st !== 'Active') return notInvited(a.email);
    if (!mine.pin) return choosePin(mine); }
  return lock(note || Acc.lockReason());
}

// ---------------------------------------------------------------- screens
function welcome(note, bad) {
  const join = pendingJoin();
  show('<div class="gcard"><h2>' + (join ? 'You were invited to a book' : 'Your daily accounts, on your phone') + '</h2><p>' + (join ? 'Sign in with the Google account the owner invited.' : 'Income, expenses, dues, cards and tax — fast, and it works without internet. Your book is saved in <b>your own Google Drive</b>; nobody else can see it.') + '</p>' +
    '<button class="btn p g w" data-g="google">Continue with Google</button><div class="gerr" style="' + (bad ? '' : 'color:var(--t2)') + '">' + h(note || '') + '</div></div>');
}
function setup(usersOnly) {
  const a = sync.account(), conf = sync.configured(), lic = local('lic'), pro = !!(lic && lic.pro), freeOk = CFG().FREE_PLAN !== false && (!(CFG().ADS || {}).FREE_APP_ONLY || Acc.inApp());
  show('<div class="gcard"><h2>' + (usersOnly ? 'Choose your PIN' : 'Set up your book') + '</h2>' + (a ? '<p>Signed in as <b>' + h(a.email) + '</b></p>' : '') +
    (conf && a && !usersOnly ? (pro ? '<div class="note g">⭐ A Pro licence is active for this Google account.</div>' : freeOk && Acc.inApp() ? '' : '<div><div class="fl">License Key ' + (freeOk ? '(leave empty to start free, with ads)' : '') + '</div><input class="in" id="gKey" placeholder="DH-XXXX-XXXX-XXXX-XXXX" autocomplete="off">' + (CFG().UPGRADE_HELP && !Acc.inApp() ? '<div class="hint">' + h(CFG().UPGRADE_HELP) + '</div>' : '') + '</div>') : '') +
    '<div><div class="fl">Your name</div><input class="in" id="gName" value="' + h((a && a.name) || '') + '" autocomplete="name"' + (a && a.name ? '' : ' data-focus') + '></div>' +
    '<div><div class="fl">Choose a 5-digit PIN</div><input class="in pin" id="gPin" type="password" inputmode="numeric" maxlength="5" autocomplete="new-password"' + (a && a.name ? ' data-focus' : '') + '></div>' +
    '<div><div class="fl">PIN again</div><input class="in pin" id="gPin2" type="password" inputmode="numeric" maxlength="5" autocomplete="new-password"></div>' +
    (usersOnly ? '' : '<label class="chk"><input type="checkbox" id="gOld"> I used the old Daily Hishab — bring my data</label>') +
    '<button class="btn p g w" data-g="' + (usersOnly ? 'createUser' : 'create') + '">' + (usersOnly ? 'Save' : 'Create my book') + '</button><div class="gerr"></div>' + (a ? '<div class="glinks">' + (skipLost && !usersOnly ? '<button class="lnk" data-g="recLook">Look for my old book again</button>' : '') + '<button class="lnk" data-g="logout">Use another Google account</button></div>' : '') + '</div>');
}
function lock(note) {
  const a = sync.account(), c = Acc.candidates(), one = c.length === 1 ? c[0] : null, max = Math.max.apply(null, c.map(u => Acc.pinLen(u.role)).concat([5]));
  show('<div class="gcard">' + (one ? avatar(one, 'xl') : '') + '<h2 style="text-align:center">' + h(one ? one.name : 'Enter your PIN') + '</h2>' + (a ? '<p style="text-align:center">' + h(a.email) + '</p>' : '') +
    '<input class="in pin" id="gUnlock" type="password" inputmode="numeric" maxlength="' + max + '" autocomplete="off" data-focus aria-label="PIN"><div class="gerr">' + h(note || '') + '</div>' +
    '<div class="glinks">' + (Acc.canResetPin() ? '<button class="lnk" data-g="forgot">Forgot PIN?</button>' : '') + (a ? '<button class="lnk" data-g="logout">Logout</button>' : '') + '</div></div>');
}
// FORGOT PIN (build 39): say what will happen, go to Google, come back, choose a new PIN (account.js has the rules).
function forgot() { const a = sync.account() || {};
  show('<div class="gcard"><h2>Forgot your PIN?</h2><p>Choose a new one with your Google account. Google will ask you to confirm <b>' + h(a.email || '') + '</b>; then you type a new PIN here.</p><p>Your book, your entries and your staff stay exactly as they are.</p>' +
    '<button class="btn p g w" data-g="resetGoogle">Continue with Google</button><div class="gerr"></div><div class="glinks"><button class="lnk" data-g="retry">Back</button></div></div>'); }
function newPin(u) { const n = Acc.pinLen(u.role), a = sync.account() || {};
  show('<div class="gcard"><h2>Choose a new PIN</h2><div class="note g" style="margin:0">Google confirmed <b>' + h(a.email || '') + '</b>.</div><p>New ' + n + '-digit PIN for ' + h(u.name) + '.</p>' +
    '<input class="in pin" id="gPin" type="password" inputmode="numeric" maxlength="' + n + '" data-focus autocomplete="new-password" aria-label="New PIN"><div class="fl">PIN again</div><input class="in pin" id="gPin2" type="password" inputmode="numeric" maxlength="' + n + '" autocomplete="new-password" aria-label="New PIN again">' +
    '<button class="btn p g w" data-g="resetPin">Save new PIN</button><div class="gerr"></div><div class="glinks"><button class="lnk" data-g="resetCancel">Cancel</button></div></div>'); }
// THE BOOK IS NOT IN DRIVE (build 39): this account's book file is gone, but something of it is left — the file itself in
// the Drive trash, and/or backups (in their folder or in the trash). Offer them before a new, empty book is started.
let skipLost = false, lostNow = null;
const kb = f => { const n = num0(f.size); return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; };
const bkKind = f => ({ daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', manual: 'Manual', auto: 'Before a change' }[(f.appProperties || {}).kind] || 'Backup');
const p2 = n => String(n).padStart(2, '0');
const bkWhen = f => { const d = new Date(String(f.createdTime || f.modifiedTime || '')); return isNaN(d) ? '' : niceDate(d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate())) + ', ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); };
function recover(lost, all) {
  lostNow = lost; const a = sync.account() || {}, bk = lost.books[0], B = lost.backups, shown = all ? B : B.slice(0, 1);
  const row = (f, i) => '<div class="rec"><div class="m"><b>' + (i === 0 ? 'Latest backup' : h(bkKind(f)) + ' backup') + (f.trashed ? ' <span class="tag o">in trash</span>' : '') + '</b><small>' + h([i === 0 ? bkKind(f) : '', bkWhen(f), kb(f)].filter(Boolean).join(' · ')) + '</small></div><button class="btn ' + (i === 0 && !bk ? 'p ' : '') + 's" data-g="recBackup" data-id="' + h(f.id) + '"' + (f.trashed ? ' data-tr="1"' : '') + '>Restore</button></div>';
  show('<div class="gcard"><h2>Your book was deleted from Google Drive</h2><p>The book of <b>' + h(a.email || '') + '</b> is not in your Drive any more' + (bk ? ', but it is still in the <b>Drive trash</b>' : '') + (B.length ? (bk ? ', and ' : ', but ') + B.length + ' backup' + (B.length > 1 ? 's were' : ' was') + ' found' : '') + '. Bring it back:</p>' +
    (bk ? '<div class="rec"><div class="m"><b>The book itself <span class="tag o">in trash</span></b><small>' + h(['Every entry, as it was', bkWhen(bk) ? 'last changed ' + bkWhen(bk) : ''].filter(Boolean).join(' · ')) + '</small></div><button class="btn p s" data-g="recTrash" data-id="' + h(bk.id) + '">Restore</button></div>' : '') +
    shown.map(row).join('') + (!all && B.length > 1 ? '<button class="lnk" data-g="recAll" style="align-self:flex-start">Choose another backup (' + (B.length - 1) + ' more)</button>' : '') +
    '<div class="gerr"></div><div class="hint">' + (bk ? 'Google empties its trash after 30 days. ' : '') + 'A backup brings back the whole book as it was when the backup was made — entries, accounts, staff and PINs.</div>' +
    '<div class="glinks"><button class="lnk" data-g="recNew">Start a new, empty book instead</button><button class="lnk" data-g="logout">Use another Google account</button></div></div>');
}
function choosePin(u) { const n = Acc.pinLen(u.role);
  show('<div class="gcard"><h2>Welcome, ' + h(u.name) + '</h2><p>You were added as ' + (u.role === 'Admin' ? 'an Admin' : 'staff') + '. Choose your ' + n + '-digit PIN.</p><input class="in pin" id="gPin" type="password" inputmode="numeric" maxlength="' + n + '" data-focus autocomplete="new-password"><div class="fl">PIN again</div><input class="in pin" id="gPin2" type="password" inputmode="numeric" maxlength="' + n + '" autocomplete="new-password"><button class="btn p g w" data-g="staffPin" data-id="' + h(u.id) + '">Save</button><div class="gerr"></div></div>'); }
function notInvited(email) { show('<div class="gcard"><h2>No access</h2><p><b>' + h(email) + '</b> is not a user of this book, or the access was removed. Ask the owner to add this Google account under Settings → Users &amp; staff.</p><button class="btn g w" data-g="logout">Use another Google account</button></div>'); }
function revoked() { show('<div class="gcard"><h2>Access removed</h2><p>The owner removed your access to this book. Its copy is deleted from this device.</p><button class="btn p g w" data-g="logout">OK</button></div>'); }
function needKey() { const app = Acc.inApp(); show('<div class="gcard"><h2>' + (app ? 'Daily Hishab Pro' : 'License Key needed') + '</h2><p>' + (app ? 'Daily Hishab needs Pro to be used.' : 'Enter the License Key you received to use Daily Hishab.') + (CFG().UPGRADE_HELP && !app ? '<br><b>' + h(CFG().UPGRADE_HELP) + '</b>' : '') + '</p><button class="btn p g w" data-g="key">' + (app ? 'Upgrade to Pro' : 'Enter License Key') + '</button><div class="glinks"><button class="lnk" data-g="logout">Logout</button></div></div>'); }
function useApp() { show('<div class="gcard"><h2>Use the Daily Hishab Android app</h2><p>The Free plan works inside the Android app. Pro works everywhere — in any browser and on a PC. Pro is bought inside the app, with Google Play.</p>' + (CFG().PLAY_URL ? '<a class="btn p g w" href="' + h(CFG().PLAY_URL) + '" target="_blank" rel="noopener">Get it on Google Play</a>' : '') + '<button class="btn g w" data-g="key">Upgrade to Pro</button><div class="glinks"><button class="lnk" data-g="logout">Logout</button></div></div>'); }

// ---------------------------------------------------------------- what the screens do
const G = {
  retry: () => route(),
  google: () => sync.signIn().catch(e => err(e.message)),
  key: () => keyForm(() => route()),
  logout: async () => { await wipe(); clearJoin(); location.reload(); },
  forgot: () => forgot(),
  resetGoogle(btn) { if (typeof navigator !== 'undefined' && navigator.onLine === false) return err('You are offline. Connect to the internet to confirm your Google account.'); btn.disabled = true; err(''); sync.signIn({ pinReset: 1 }).catch(e => { btn.disabled = false; err(e.message); }); },
  resetCancel: () => { Acc.cancelPinReset(); route(); },
  async resetPin(btn) { const pin = $('#gPin').value; if (pin !== $('#gPin2').value) return err('The two PINs are different');
    btn.disabled = true; const r = await Acc.resetPin(pin); if (r.error) { btn.disabled = false; return err(r.error); }
    await flush(); sync.scheduleSync(300); route(); toast('New PIN saved ✓'); },
  recAll: () => { if (lostNow) recover(lostNow, true); },
  recNew: () => { skipLost = true; route(); },
  recLook: () => { skipLost = false; route(); },
  async recTrash(btn) { gate().querySelectorAll('.btn').forEach(b => { b.disabled = true; }); err('');
    try { await sync.untrashBook(btn.dataset.id); } catch (e) { gate().querySelectorAll('.btn').forEach(b => { b.disabled = false; }); return err(e.message); }
    route(); toast('Your book is back from the trash ✓'); },
  async recBackup(btn) { gate().querySelectorAll('.btn').forEach(b => { b.disabled = true; }); err('');
    let r; try { r = await sync.recoverFromBackup(btn.dataset.id, !!btn.dataset.tr); } catch (e) { gate().querySelectorAll('.btn').forEach(b => { b.disabled = false; }); return err(e.message); }
    A.emiSync(); await flush(); route(); toast('Restored from the backup ✓ — ' + r.entries + ' entries'); },
  async create(btn) {
    const name = $('#gName').value.trim(), pin = $('#gPin').value, key = $('#gKey') ? $('#gKey').value.trim() : '', old = $('#gOld') && $('#gOld').checked;
    if (!name) return err('Enter your name'); const pe = Acc.pinFormatError('Admin', pin); if (pe) return err(pe); if (pin !== $('#gPin2').value) return err('The two PINs are different');
    btn.disabled = true; err('');
    if (key) { try { const r = await Acc.activate(key); if (r.error) { btn.disabled = false; return err(r.error); } } catch (e) { btn.disabled = false; return err(e.message); } }
    else if (sync.configured() && Acc.plan() !== 'pro' && (CFG().FREE_PLAN === false || ((CFG().ADS || {}).FREE_APP_ONLY && !Acc.inApp()))) { btn.disabled = false; return err(CFG().FREE_PLAN === false ? 'Enter your License Key' : 'The Free plan works inside the Android app. Here you need Pro: buy it in the Android app with Google Play, or type a License Key you have from before.'); }
    A.createBook(name + '’s book', !old, lang());
    const r = await Acc.createOwner(name, pin); if (r.error) { btn.disabled = false; return err(r.error); }
    await flush(); if (old) sessionStorage.setItem('dh_after', 'import');
    sync.scheduleSync(300); route();
  },
  async createUser(btn) { const name = $('#gName').value.trim(), pin = $('#gPin').value; if (!name) return err('Enter your name'); const pe = Acc.pinFormatError('Admin', pin); if (pe) return err(pe); if (pin !== $('#gPin2').value) return err('The two PINs are different');
    btn.disabled = true; const r = await Acc.createOwner(name, pin); if (r.error) { btn.disabled = false; return err(r.error); } await flush(); route(); },
  async staffPin(btn) { const u = get('usr', btn.dataset.id), pin = $('#gPin').value, pe = Acc.pinFormatError(u.role, pin); if (pe) return err(pe); if (pin !== $('#gPin2').value) return err('The two PINs are different');
    btn.disabled = true; const r = A.saveUser(Object.assign({}, u, { pin: await Acc.hashPin(pin) })); if (r.error) { btn.disabled = false; return err(r.error); } Acc.startSession(r.user); await flush(); sync.scheduleSync(300); route(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b && !b.disabled && G[b.dataset.g]) { e.preventDefault(); G[b.dataset.g](b); } });
// the PIN sends itself when its last digit is typed
let pinBusy = false;
document.addEventListener('input', async e => {
  if (e.target.id !== 'gUnlock' || pinBusy) return; const v = e.target.value.replace(/\D/g, ''); e.target.value = v; if (v.length < 5) return;
  pinBusy = true; const r = await Acc.tryPin(v); pinBusy = false;
  if (r.user) { try { sessionStorage.setItem('dh_open', '1'); } catch (x) { /* ignore */ } await flush(); return route(); }
  if (r.wait) return; err(r.error); e.target.value = ''; e.target.focus();
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && gate() && !gate().hidden) { const b = gate().querySelector('.btn.p[data-g]'); if (b && e.target.tagName === 'INPUT') b.click(); } });
