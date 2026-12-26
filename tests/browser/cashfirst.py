# Daily Hishab — build 35: CASH TO START WITH.
#   · in a new entry the Account box opens on Cash for the everyday types; in a Transfer, "From account" does
#   · the user's own choice is kept when the type is changed; the form's own Cash is taken out again for the types
#     where an empty account means something (a new loan, investment, deposit, FDR) or where the wrong account is a
#     wrong balance (opening balance, adjustment, interest, a deposit withdrawal)
#   · an entry being edited, and a form opened on an account, keep their account
#   · the checkout of the Shopping List opens on Cash too
#   · a book with no Cash account in use: the box opens empty, as before
#   · CASH FIRST (build 36): Cash is at the top of every list of accounts, whatever order the book holds them in
# A real Chrome fills the real forms (device-only mode: no Google needed).
# Run:  python3 tests/browser/cashfirst.py   (needs: pip install playwright; a local server on docs/ at :8765)
import sys, os
CHROME = os.environ.get('DH_CHROME', '/usr/bin/google-chrome'); CHROME = CHROME if os.path.exists(CHROME) else None
from playwright.sync_api import sync_playwright
URL = os.environ.get('DH_URL', 'http://localhost:8765/')
SHOTS = os.environ.get('DH_SHOTS', '')
fails = 0; n = 0; errs = []
def ok(c, m):
    global fails, n; n += 1
    if not c: fails += 1
    print(('ok   ' if c else 'FAIL ') + m)

def run(p, width, height, mobile):
    b = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': width, 'height': height}, device_scale_factor=1, has_touch=mobile, is_mobile=mobile, service_workers='block')
    pg = ctx.new_page()
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    shot = lambda name: (pg.wait_for_timeout(400), pg.screenshot(path=os.path.join(SHOTS, name + ('-m' if mobile else '-pc') + '.png'))) if SHOTS else None
    tag = ('phone %d' % width) if mobile else ('PC %d' % width)
    compact = width < 1024
    PLUS = '#tabs .plus' if compact else '#top .hadd'
    L1 = '.layer:last-child '
    def pick(key, text):
        if not pg.is_visible(L1 + '[data-pk=%s] .ls' % key): pg.click(L1 + '[data-pk=%s] .dd' % key)
        pg.click(L1 + '[data-pk=%s] .it:has-text("%s")' % (key, text)); pg.wait_for_timeout(60)
    fill = lambda key, val: (pg.fill(L1 + '[data-k=%s]' % key, str(val)), pg.wait_for_timeout(40))
    save = lambda: (pg.click(L1 + '[data-go]'), pg.wait_for_timeout(250))
    close = lambda: (pg.click(L1 + '.xbtn'), pg.wait_for_timeout(120))
    open_add = lambda kind: (pg.click(PLUS), pg.click('.addm [data-g=%s]' % kind), pg.wait_for_timeout(420))
    kind = lambda g: (pg.click(L1 + '[data-fa=pickKind]'), pg.wait_for_timeout(250), pg.click('.addm [data-g=%s]' % g), pg.wait_for_timeout(350))     # the Type box of the open form
    pill = lambda v: (pg.click(L1 + '[data-seg=type] [data-v=%s]' % v), pg.wait_for_timeout(120))
    vis = lambda k: pg.is_visible(L1 + '[data-f=%s]' % k)
    chosen = lambda k: pg.input_value(L1 + '[data-pk=%s] .in' % k)                       # what the account box shows
    err = lambda: (pg.text_content(L1 + '.ferr') or '').strip()
    J = lambda code: pg.evaluate("async () => { const A = await import('./js/actions.js'), S = await import('./js/store.js'), F = await import('./js/form.js'), UI = await import('./js/ui.js'); const acc = n => S.list('acc').find(a => a.name === n).id, cat = n => S.list('cat').find(c => c.name === n && !c.parent).id, bal = n => S.getD().acc[acc(n)] || 0; " + code + " }")

    pg.goto(URL); pg.wait_for_selector('#gName')
    pg.fill('#gName', 'Rahim'); pg.fill('#gPin', '12345'); pg.fill('#gPin2', '12345'); pg.click('[data-g=create]'); pg.wait_for_selector('#app:not([hidden])')

    # ---- 1. a book with no Cash account in use: the box opens empty, as before
    J("S.patch('acc', acc('Cash'), { st: 'Inactive' })"); open_add('expense')
    ok(chosen('acc') == '', tag + ': with the Cash account hidden, the Account box of a new expense opens empty'); fill('amount', '50'); pick('cat', 'Food'); save()
    ok('Account' in err(), tag + ': and it is still asked for: “%s”' % err()); close()
    J("S.patch('acc', acc('Cash'), { st: 'Active' }); for (const a of ['Cash', 'bKash']) A.saveEntry({ type: 'opening_balance', date: '2026-12-01', amount: 10000, acc: acc(a) }); A.addPerson({ name: 'Karim Store', type: 'Business' })")

    # ---- 2. a new expense opens on Cash, and is saved from Cash without touching the box
    open_add('expense'); ok(chosen('acc') == 'Cash', tag + ': a new Expense opens with Cash in the Account box'); shot('35-expense-cash')
    fill('amount', '120'); pick('cat', 'Food'); save()
    ok(J("return bal('Cash')") == 9880 and J("return bal('bKash')") == 10000, tag + ': saved as it stood: ৳120 went out of Cash')

    # ---- 3. the user can change it; their choice is kept when the type is changed
    open_add('expense'); pick('acc', 'bKash'); ok(chosen('acc') == 'bKash', tag + ': another account can be chosen')
    kind('income'); ok(chosen('acc') == 'bKash', tag + ': changed to Income, the account the user chose (bKash) stays')
    kind('loan'); ok(chosen('acc') == 'bKash', tag + ': and it stays on Loan Given too — it was the user\'s choice'); kind('expense'); fill('amount', '80'); pick('cat', 'Food'); save()
    ok(J("return bal('Cash')") == 9880 and J("return bal('bKash')") == 9920, tag + ': saved from bKash; Cash is untouched')

    # ---- 4. type by type: Cash where it is the everyday account, empty where the choice matters
    open_add('income'); ok(chosen('acc') == 'Cash', tag + ': Income opens on Cash')
    kind('gift'); ok(chosen('acc') == 'Cash', tag + ': Gift & Donation: Cash')
    kind('loan'); ok(chosen('acc') == '', tag + ': Loan Given: empty (an empty account means no cash moved — it stays a choice)')
    pill('loan_received'); ok(chosen('acc') == '', tag + ': Loan Received: empty')
    pill('loan_repay_received'); ok(chosen('acc') == 'Cash', tag + ': Repayment Received: Cash again')
    pill('loan_repay_paid'); ok(chosen('acc') == 'Cash', tag + ': Repayment Paid: Cash')
    kind('bill'); ok(chosen('acc') == 'Cash', tag + ': Pay Bill: Cash')
    pill('make_payment'); ok(chosen('acc') == 'Cash', tag + ': Make Payment: Cash'); pill('receive_payment'); ok(chosen('acc') == 'Cash', tag + ': Receive Payment: Cash'); pill('advance_payment'); ok(chosen('acc') == 'Cash', tag + ': Advance Payment: Cash')
    pill('add_payable'); ok(not vis('acc'), tag + ': Add Payable (no cash): there is no Account box'); pill('pay_bill'); ok(chosen('acc') == 'Cash', tag + ': back on Pay Bill: Cash')
    kind('inv'); ok(chosen('acc') == '', tag + ': New Investment: empty (“leave empty if no cash moved”)')
    pill('profit_received'); ok(chosen('acc') == 'Cash', tag + ': Profit Received: Cash'); pill('capital_withdrawal'); ok(chosen('acc') == 'Cash', tag + ': Capital Withdrawal: Cash')
    kind('dep'); ok(chosen('acc') == '', tag + ': New Deposit: empty'); pill('new_fdr'); ok(chosen('acc') == '', tag + ': New FDR: empty')
    pill('deposit_withdrawal'); ok(chosen('acc') == '', tag + ': Deposit / FDR Withdrawal: empty (that money comes into a bank account)'); pill('fdr_interest'); ok(chosen('acc') == '', tag + ': Interest Received: empty')
    kind('adj'); ok(chosen('acc') == '', tag + ': Adjustment: empty (the wrong account would be a wrong balance)'); pill('opening_balance'); ok(chosen('acc') == '', tag + ': Opening Balance: empty')
    kind('transfer'); ok(chosen('from') == 'Cash' and chosen('to') == '' and not vis('acc'), tag + ': Transfer: “From account” is Cash, “To account” is for the user')
    kind('expense'); ok(chosen('acc') == 'Cash', tag + ': and back on Expense: Cash'); close()

    # ---- 5. a transfer opened from the + button: from Cash, and the user may turn it round
    open_add('transfer'); ok(chosen('from') == 'Cash', tag + ': a new Transfer opens with Cash in “From account”'); pick('to', 'bKash'); fill('amount', '500'); save()
    ok(J("return bal('Cash')") == 9380 and J("return bal('bKash')") == 10420, tag + ': ৳500 went from Cash to bKash')
    open_add('transfer'); pick('from', 'bKash'); pick('to', 'Cash'); fill('amount', '200'); save()
    ok(J("return bal('Cash')") == 9580 and J("return bal('bKash')") == 10220, tag + ': and ৳200 the other way, with “From account” changed to bKash')

    # ---- 6. bought on credit: Cash stays in the box for a part paid now, and moves nothing while “Paid now” is empty
    open_add('expense'); pg.click(L1 + '[data-seg=ek] [data-v=credit]'); pg.wait_for_timeout(150)
    ok(chosen('acc') == 'Cash', tag + ': an expense on credit keeps Cash in “Paid from account”'); fill('amount', '300'); pick('cat', 'Food'); pick('person', 'Karim Store'); save()
    ok(J("return bal('Cash')") == 9580, tag + ': nothing paid now: Cash is untouched (৳9,580)' + (' — “%s”' % err() if pg.locator('.layer').count() else ''))
    open_add('expense'); pg.click(L1 + '[data-seg=ek] [data-v=credit]'); pg.wait_for_timeout(150); fill('amount', '300'); fill('paid', '100'); pick('cat', 'Food'); pick('person', 'Karim Store'); save()
    ok(J("return bal('Cash')") == 9480, tag + ': ৳100 paid now came out of Cash without choosing it')

    # ---- 7. a form opened on an account, and an entry being edited, keep their account
    J("F.openEntry({ type: 'expense', acc: acc('bKash') })"); pg.wait_for_timeout(420)
    ok(chosen('acc') == 'bKash', tag + ': opened from the bKash account, the box shows bKash'); kind('loan'); ok(chosen('acc') == 'bKash', tag + ': and keeps it on a type that opens empty'); close()
    J("F.openEntry({ edit: Object.values(S.S.B.tx).find(x => x.type === 'expense' && x.acc === acc('bKash')).id })"); pg.wait_for_timeout(420)
    ok(pg.locator('.layer').count() >= 1 and chosen('acc') == 'bKash', tag + ': the bKash expense opened for editing shows bKash, not Cash'); close()
    while pg.locator('.layer').count(): close()

    # ---- 8. several Cash accounts: the one named "Cash"; with none of that name, the first
    J("A.addAccount({ name: 'Shop till', type: 'cash', cur: 'BDT' }); A.addAccount({ name: 'Dollar notes', type: 'cash', cur: 'USD' })"); open_add('expense')
    ok(chosen('acc') == 'Cash', tag + ': with a second Cash account, the one named “Cash” is taken'); close()
    first = J("S.patch('acc', acc('Cash'), { name: 'Pocket' }); return S.list('acc').filter(a => a.type === 'cash' && a.st !== 'Inactive' && (a.cur || 'BDT') === 'BDT')[0].name"); open_add('expense')
    ok(chosen('acc') == first and first in ('Pocket', 'Shop till'), tag + ': with none named “Cash”, the first Cash account in the main currency is taken (%s) — never the $ one' % first); close()
    J("S.patch('acc', acc('Pocket'), { name: 'Cash' }); S.patch('acc', acc('Shop till'), { st: 'Inactive' }); S.patch('acc', acc('Dollar notes'), { st: 'Inactive' })")

    # ---- 9. the checkout of the Shopping List opens on Cash
    J("const x = A.shopAdd('Rice', '').item; A.shopUpdate(x.id, { checked: true, price: 250, cat: cat('Food') })")
    pg.click(('#tabs' if compact else '#snav') + ' [data-nav=shopping]'); pg.wait_for_selector('[data-a=shopOut]'); pg.click('[data-a=shopOut]'); pg.wait_for_timeout(420)
    ok(chosen('acc') == 'Cash', tag + ': Checkout opens with Cash in “Paid from”'); shot('35-checkout-cash')
    pg.click(L1 + '[data-seg=type] [data-v=credit]'); pg.wait_for_timeout(120); ok(not vis('acc'), tag + ': on credit there is no “Paid from”'); pg.click(L1 + '[data-seg=type] [data-v=paid]'); pg.wait_for_timeout(120)
    ok(chosen('acc') == 'Cash', tag + ': back on Fully paid: Cash is still there'); c0 = J("return bal('Cash')"); save(); pg.wait_for_timeout(300)
    while pg.locator('.layer').count(): close()
    ok(J("return bal('Cash')") == c0 - 250, tag + ': the ৳250 purchase was paid from Cash')
    J("const x = A.shopAdd('Oil', '').item; A.shopUpdate(x.id, { checked: true, price: 180, cat: cat('Food') }); UI.render()"); pg.wait_for_selector('[data-a=shopOut]'); pg.click('[data-a=shopOut]'); pg.wait_for_timeout(420)
    pick('acc', 'bKash'); k0 = J("return bal('bKash')"); save(); pg.wait_for_timeout(300)
    while pg.locator('.layer').count(): close()
    ok(J("return bal('bKash')") == k0 - 180 and J("return bal('Cash')") == c0 - 250, tag + ': and another account can be chosen at the checkout (৳180 from bKash)')

    # ---- 10. CASH FIRST (build 36): Cash is at the top of every list of accounts — also in a book where bKash was made first
    J("const o = S.S.B.acc, n = {}; Object.keys(o).reverse().forEach(k => { n[k] = o[k]; }); S.S.B.acc = n; A.addAccount({ name: 'Bank Asia', type: 'bank', cur: 'BDT' }); A.addAccount({ name: 'Home safe', type: 'cash', cur: 'BDT' }); A.saveEntry({ type: 'opening_balance', date: '2026-12-01', amount: 50000, acc: acc('Bank Asia') }); UI.render()")
    raw = J("return Object.values(S.S.B.acc).filter(a => !a.d && a.st !== 'Inactive').map(a => a.name)")
    ok(raw[0] != 'Cash' and raw.index('bKash') < raw.index('Cash'), tag + ': (the book itself now holds bKash before Cash: ' + ' · '.join(raw) + ')')
    opts = lambda k: (pg.click(L1 + '[data-pk=%s] .dd' % k), pg.wait_for_timeout(120), pg.eval_on_selector_all(L1 + '[data-pk=%s] .ls .it' % k, "els => els.map(e => e.firstChild.textContent.trim()).filter(x => x[0] !== '+')"))[2]      # without the “+ Add account” line
    open_add('expense'); o = opts('acc')
    ok(o[:2] == ['Cash', 'Home safe'] and o.index('bKash') > 1 and o.index('Bank Asia') > 1, tag + ': the Account list of a new entry: Cash, then the other Cash account, then the rest (' + ' · '.join(o) + ')')
    rest = [x for x in o if x not in ('Cash', 'Home safe')]; want = [x for x in raw if x not in ('Cash', 'Home safe')]
    ok(rest == want, tag + ': the other accounts keep the order the book has them in (' + ' · '.join(rest) + (')' if rest == want else ' — wanted ' + ' · '.join(want) + ')'))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(80)
    if not pg.locator('.layer').count(): open_add('expense')
    kind('transfer'); o = opts('from'); ok(o[0] == 'Cash', tag + ': the “From account” list of a transfer starts with Cash'); pg.keyboard.press('Escape'); pg.wait_for_timeout(80)
    while pg.locator('.layer').count(): close()
    J("UI.showPage('accounts')"); pg.wait_for_timeout(250); cards = pg.eval_on_selector_all('#main .card.ac .an b', "els => els.map(e => e.textContent.trim())")
    ok(cards[:2] == ['Cash', 'Home safe'], tag + ': the Accounts page: Cash is the first card (' + ' · '.join(cards[:5]) + ' …)')
    J("UI.showPage('dashboard')"); pg.wait_for_timeout(250); pg.click('[data-a=dashAcc]'); pg.wait_for_timeout(350); names = pg.eval_on_selector_all(L1 + '.cl .it .m', "els => els.map(e => e.firstChild.textContent.trim())")
    ok(names[:3] == ['All accounts', 'Cash', 'Home safe'] and names.index('Bank Asia') < names.index('bKash'), tag + ': the Dashboard\'s account list: All accounts, Cash, the other Cash account, then by name (' + ' · '.join(names) + ')'); shot('36-dashboard-accounts'); close()
    J("UI.showPage('reports')"); pg.wait_for_timeout(250); pg.click('[data-a=report][data-id=acc]'); pg.wait_for_timeout(400); rep = pg.eval_on_selector_all(L1 + '.card.ac .an b', "els => els.map(e => e.textContent.trim())")
    ok(rep[0] == 'Cash' and J("return bal('Bank Asia') > bal('Cash')"), tag + ': the Accounts report: Cash first, though Bank Asia holds more (' + ' · '.join(rep[:4]) + ' …)')
    while pg.locator('.layer').count(): close()
    pg.click(('#tabs' if compact else '#snav') + ' [data-nav=shopping]'); pg.wait_for_selector('#shopNew'); J("const x = A.shopAdd('Salt', '').item; A.shopUpdate(x.id, { checked: true, price: 40, cat: cat('Food') }); UI.render()"); pg.wait_for_selector('[data-a=shopOut]'); pg.click('[data-a=shopOut]'); pg.wait_for_timeout(420)
    o = opts('acc'); ok(o[0] == 'Cash' and chosen('acc') == 'Cash', tag + ': the “Paid from” list of the checkout starts with Cash'); pg.keyboard.press('Escape'); pg.wait_for_timeout(80)
    while pg.locator('.layer').count(): close()
    ok(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), tag + ': no sideways scroll')
    b.close()

with sync_playwright() as p:
    run(p, 390, 844, True)
    run(p, 1366, 768, False)
bad = [e for e in errs if 'favicon' not in e]
ok(not bad, 'no errors in the browser console' + (': ' + ' | '.join(bad[:5]) if bad else ''))
print('\n%d checks, %d failed' % (n, fails)); sys.exit(1 if fails else 0)
