# Daily Hishab — build 34: THE ORDER OF THE SHOPPING LIST.
#   · every item has a grip; dragging it (mouse on a PC, a finger on a phone) puts the item where it is dropped
#   · ↑ and ↓ on the grip do the same
#   · the category of an item is not shown in the list (no headings)
#   · a new item whose name was bought before goes under the last item of that category, by itself
#   · "Sort by category" is offered while the list is not in that order
#   · near the bottom of the screen the page scrolls under the dragged item
# A real Chrome drags the real page (device-only mode: no Google needed). The finger is Chrome's own touch input (CDP).
# Run:  python3 tests/browser/shoporder.py   (needs: pip install playwright; a local server on docs/ at :8765)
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
    pg = ctx.new_page(); cdp = ctx.new_cdp_session(pg)
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    shot = lambda name: (pg.wait_for_timeout(300), pg.screenshot(path=os.path.join(SHOTS, name + ('-m%d' % width if mobile else '-pc') + '.png'))) if SHOTS else None
    tag = ('phone %d' % width) if mobile else ('PC %d' % width)
    compact = width < 1024
    J = lambda code: pg.evaluate("async () => { const A = await import('./js/actions.js'), S = await import('./js/store.js'), UI = await import('./js/ui.js'); const cat = n => S.list('cat').find(c => c.name === n && c.type === 'expense' && !c.parent).id, id = n => S.list('shop').find(i => i.name === n && i.st !== 'P').id; " + code + " }")
    shown = lambda: pg.eval_on_selector_all('#shopList .si .nm', 'els => els.map(e => e.value)')                       # the page, top to bottom
    saved = lambda: J("return A.shopList().map(i => i.name)")                                                           # the book
    grip = lambda name: pg.evaluate("n => { const r = [...document.querySelectorAll('#shopList .si')].find(e => e.querySelector('.nm').value === n).querySelector('.grip').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }", name)
    mid = lambda name: pg.evaluate("n => { const r = [...document.querySelectorAll('#shopList .si')].find(e => e.querySelector('.nm').value === n).getBoundingClientRect(); return [r.top, r.top + r.height / 2, r.bottom]; }", name)
    def touch(kind, x=0, y=0): cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [] if kind == 'touchEnd' else [{'x': x, 'y': y, 'id': 1}]})
    def press(x, y):
        if mobile: touch('touchStart', x, y)
        else: pg.mouse.move(x, y); pg.mouse.down()
    def move(x, y0, y1, steps=12):
        for k in range(1, steps + 1):
            y = y0 + (y1 - y0) * k / steps
            if mobile: touch('touchMove', x, y)
            else: pg.mouse.move(x, y)
            pg.wait_for_timeout(12)
    def lift():
        if mobile: touch('touchEnd')
        else: pg.mouse.up()
        pg.wait_for_timeout(120)
    def bring(name):                                    # scroll until `name` is just under the top bar (or as near as the page allows)
        pg.evaluate("n => { const r = [...document.querySelectorAll('#shopList .si')].find(e => e.querySelector('.nm').value === n).getBoundingClientRect(); window.scrollTo(0, Math.max(0, window.scrollY + r.top - 150)); }", name); pg.wait_for_timeout(80)
    def hold(name): x, y = grip(name); press(x, y); pg.wait_for_timeout(40); return [x, y]          # a finger (or the mouse button) down on the grip of `name`
    def slide(pos, to_y, steps=12): move(pos[0], pos[1], to_y, steps); pos[1] = to_y
    def slide_until(pos, step, want, limit=90):         # go on, `step` px at a time, until the page shows what is wanted
        for _ in range(limit):
            if want(shown()): return True
            slide(pos, pos[1] + step, 1)
        return want(shown())
    def drag(name, to_y, wait=0):                       # hold the grip of `name`, go to the height to_y, (wait there); lift() lets go
        pos = hold(name); slide(pos, to_y)
        if wait: pg.wait_for_timeout(wait)
        return pos

    pg.goto(URL); pg.wait_for_selector('#gName')
    pg.fill('#gName', 'Rahim'); pg.fill('#gPin', '12345'); pg.fill('#gPin2', '12345'); pg.click('[data-g=create]'); pg.wait_for_selector('#app:not([hidden])')
    pg.click(('#tabs' if compact else '#snav') + ' [data-nav=shopping]'); pg.wait_for_selector('#shopNew')
    for name in ['Rice', 'Soap', 'Bus pass', 'Pen']: pg.fill('#shopNew', name); pg.keyboard.press('Enter')
    pg.wait_for_timeout(150)

    # ---- 1. the grip, and nothing out of line
    g = pg.locator('#shopList .si').nth(0)
    gb, cb, nb, tb = g.locator('.grip').bounding_box(), g.locator('[data-c=shopChk]').bounding_box(), g.locator('.nm').bounding_box(), g.locator('.nt').bounding_box()
    ok(pg.locator('#shopList .si .grip').count() == 4 and gb['x'] < cb['x'] < nb['x'] and gb['width'] >= 22 and gb['height'] >= 30, tag + ': every item has a grip at its left, big enough for a finger (%.0f × %.0f px)' % (gb['width'], gb['height']))
    ok(abs((nb['x'] - tb['x']) - 7) <= 1.5 and abs(g.bounding_box()['height'] - 80) <= 1.5, tag + ': the note sits under the name as it did (its box starts 7 px to the left of the name, where its icon is), and the item is as high as it was (80 px)')
    ok(pg.locator('[data-a=shopSort]').count() == 0, tag + ': with no category in the list there is no Sort button')
    ok(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), tag + ': no sideways scroll')

    # ---- 2. a drag puts the item where it is dropped: up to the top, down to the end, into the middle
    drag('Pen', mid('Rice')[0] + 4)
    ok(pg.locator('#shopList .si.drag').count() == 1 and pg.evaluate("document.body.classList.contains('sorting')") and shown() == ['Pen', 'Rice', 'Soap', 'Bus pass'], tag + ': while held, the item is lifted and the others have stepped aside: ' + ' · '.join(shown()))
    ok(saved() == ['Rice', 'Soap', 'Bus pass', 'Pen'], tag + ': nothing is saved before the item is let go')
    lift()
    ok(shown() == ['Pen', 'Rice', 'Soap', 'Bus pass'] and saved() == shown() and pg.locator('#shopList .si.drag').count() == 0 and not pg.evaluate("document.body.classList.contains('sorting')") and not pg.evaluate("[...document.querySelectorAll('#shopList .si')].some(e => e.style.transform)"),
       tag + ': let go at the top: Pen is first — on the page and in the book — and nothing stays lifted')
    drag('Pen', mid('Bus pass')[2] + 30); lift(); ok(shown() == ['Rice', 'Soap', 'Bus pass', 'Pen'] and saved() == shown(), tag + ': dragged below the last item: it is last')
    drag('Rice', mid('Soap')[1] + 6); lift(); ok(shown() == ['Soap', 'Rice', 'Bus pass', 'Pen'] and saved() == shown(), tag + ': dragged over the next item: the two change places')
    pos = drag('Rice', mid('Pen')[2] + 20); slide(pos, mid('Soap')[0] - 30); lift()
    ok(shown() == ['Rice', 'Soap', 'Bus pass', 'Pen'] and saved() == shown(), tag + ': down to the end and back up to the top in one drag: it lands where it is let go')
    pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(60)
    u = J("return S.list('shop').map(i => i.u).join()"); x, y = grip('Soap'); press(x, y); move(x, y, y + 6, 3); lift()
    ok(shown() == ['Rice', 'Soap', 'Bus pass', 'Pen'] and J("return S.list('shop').map(i => i.u).join()") == u, tag + ': a touch on the grip that goes nowhere changes nothing and writes nothing')
    if mobile:
        x, y = grip('Rice'); press(x, y); move(x, y, y + 260); sy = pg.evaluate("window.scrollY"); ptr = pg.evaluate("document.querySelector('#ptr').className"); move(x, y + 260, y); lift(); pg.wait_for_timeout(250)
        ok(sy == 0 and shown() == ['Rice', 'Soap', 'Bus pass', 'Pen'], tag + ': a finger on the grip drags the item; it does not scroll the page')
        ok('on' not in ptr.split() and 'run' not in pg.evaluate("document.querySelector('#ptr').className").split() and pg.locator('#shopList .si').count() == 4, tag + ': pulled down from the top of the page by its grip, an item is dragged — the page is not refreshed (pull-to-refresh stays out of it)')

    # ---- 3. a name still being typed is kept when a drag starts
    pg.locator('#shopList .si').nth(1).locator('.nm').click(); pg.keyboard.press('End'); pg.keyboard.type(' bar'); drag('Pen', mid('Rice')[0] + 4); lift()
    ok(shown() == ['Pen', 'Rice', 'Soap bar', 'Bus pass'] and saved() == shown(), tag + ': a name being typed is saved when a drag starts (Soap → Soap bar)')

    # ---- 4. the keyboard: ↑ ↓ on the grip
    pg.locator('#shopList .si').nth(0).locator('.grip').focus(); pg.keyboard.press('ArrowDown'); pg.wait_for_timeout(80); pg.keyboard.press('ArrowDown'); pg.wait_for_timeout(80)
    ok(shown() == ['Rice', 'Soap bar', 'Pen', 'Bus pass'] and saved() == shown() and pg.evaluate("document.activeElement.closest('.si').querySelector('.nm').value") == 'Pen', tag + ': ↓ twice on the grip moves the item down two places, and the grip keeps the focus')
    pg.keyboard.press('ArrowUp'); pg.wait_for_timeout(80); pg.keyboard.press('ArrowUp'); pg.wait_for_timeout(80); pg.keyboard.press('ArrowUp'); pg.wait_for_timeout(80)
    ok(shown() == ['Pen', 'Rice', 'Soap bar', 'Bus pass'] and saved() == shown(), tag + ': ↑ takes it back to the top, and stops there'); pg.evaluate("document.activeElement.blur()")

    # ---- 5. categories: a new item of a known name goes to its category by itself; the category is not shown in the list
    J("""const buy = (n, c) => { const x = A.shopAdd(n, '').item; A.shopUpdate(x.id, { checked: true, price: 10, cat: cat(c) }); return x.id; };
         const cash = S.list('acc').find(a => a.name === 'Cash').id; A.addEntry({ type: 'opening_balance', date: '2026-12-01', amount: 5000, acc: cash });
         A.shopCheckout({ itemIds: [buy('Oil', 'Food'), buy('Rickshaw', 'Transport'), buy('Milk', 'Food')], type: 'paid', date: '2026-12-20', acc: cash }, true);
         S.patch('shop', id('Rice'), { cat: cat('Food') }); S.patch('shop', id('Bus pass'), { cat: cat('Transport') }); UI.render()""")
    pg.wait_for_timeout(120)
    ok(shown() == ['Pen', 'Rice', 'Soap bar', 'Bus pass'] and pg.locator('[data-a=shopSort]').is_visible(), tag + ': the list is not in category order: “Sort by category” is offered')
    pg.fill('#shopNew', 'Oil'); pg.keyboard.press('Enter'); pg.fill('#shopNew', 'Rickshaw'); pg.keyboard.press('Enter'); pg.fill('#shopNew', 'Milk'); pg.keyboard.press('Enter'); pg.fill('#shopNew', 'Comb'); pg.keyboard.press('Enter'); pg.wait_for_timeout(150)
    ok(shown() == ['Pen', 'Rice', 'Oil', 'Milk', 'Soap bar', 'Bus pass', 'Rickshaw', 'Comb'] and saved() == shown(),
       tag + ': Oil and Milk (bought before as Food) went under Rice, Rickshaw under Bus pass, and Comb — never bought — to the end: ' + ' · '.join(shown()))
    ok(pg.evaluate("document.activeElement && document.activeElement.id") == 'shopNew', tag + ': the Add box keeps the cursor for the next item')
    kids = pg.eval_on_selector_all('#shopList > *', "els => els.map(e => e.className.split(' ')[0])"); text = pg.inner_text('#shopList')
    ok(set(kids) == {'si'} and 'Food' not in text and 'Transport' not in text and 'No category' not in text, tag + ': the list holds the items and nothing else — no category headings, no category names')
    shot('34-shopping-list')

    # ---- 6. dragging out of its category: the item goes where it is dropped and keeps its own category
    bring('Milk'); pos = hold('Milk'); slide_until(pos, 14, lambda s: s.index('Milk') == s.index('Rickshaw') + 1); shot('34-shopping-dragging'); lift()
    ok(saved() == shown() and saved().index('Milk') > saved().index('Rickshaw') and J("return S.get('shop', id('Milk')).cat === cat('Food')"), tag + ': a Food item dropped under Rickshaw stays there, and it is still a Food item')      # (on a small screen the page may have scrolled under it meanwhile)
    J("A.shopMove(id('Milk'), id('Comb')); UI.render()"); pg.wait_for_timeout(100)

    # ---- 7. Sort by category puts everything with its category; dragging stays free
    pg.click('[data-a=shopSort]'); pg.wait_for_timeout(150)
    ok(shown() == ['Rice', 'Oil', 'Milk', 'Bus pass', 'Rickshaw', 'Pen', 'Soap bar', 'Comb'] and saved() == shown(), tag + ': Sort by category: Food, then Transport, then the items with no category: ' + ' · '.join(shown()))
    ok(pg.locator('[data-a=shopSort]').count() == 0, tag + ': in category order the button is gone')
    bring('Oil'); pos = hold('Bus pass'); slide_until(pos, -14, lambda s: s.index('Bus pass') == s.index('Milk') - 1); lift()
    ok(shown() == ['Rice', 'Oil', 'Bus pass', 'Milk', 'Rickshaw', 'Pen', 'Soap bar', 'Comb'] and saved() == shown() and pg.locator('[data-a=shopSort]').is_visible(), tag + ': after a sort an item can still be dragged anywhere; the button is offered again')
    pg.click('[data-a=shopSort]'); pg.wait_for_timeout(120); ok(shown() == ['Rice', 'Oil', 'Milk', 'Bus pass', 'Rickshaw', 'Pen', 'Soap bar', 'Comb'], tag + ': and it sorts again')

    # ---- 8. at the shop: ticking, pricing and choosing a category move nothing; a tall (ticked) item drags like the others
    J("['Oil', 'Milk', 'Bus pass', 'Rickshaw', 'Soap bar', 'Comb'].forEach(x => A.shopDelete(id(x))); UI.render()"); pg.wait_for_timeout(120); pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(60)
    before = shown(); row = pg.locator('#shopList .si').nth(before.index('Pen'))
    row.locator('[data-c=shopChk]').check(); pg.wait_for_timeout(80)
    row.locator('[data-c=shopPrice]').fill('25'); row.locator('[data-c=shopPrice]').blur(); row.locator('[data-a=shopCat]').click(); pg.click('.layer.bs:last-child .cl .it:has-text("Food")'); pg.wait_for_timeout(150)
    ok(shown() == before and saved() == before and '৳25' in pg.inner_text('.cobar'), tag + ': a ticked item given a price and a category stays where it is (the checkout bar shows ৳25)')
    tall = pg.locator('#shopList .si').nth(before.index('Pen')).bounding_box()['height']
    pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(60)
    drag('Pen', mid('Rice')[0] + 4); lift(); ok(shown() == ['Pen', 'Rice'] and saved() == shown() and tall > 120, tag + ': the tall ticked item (%.0f px) is dragged to the top like any other' % tall)
    drag('Rice', mid('Pen')[0] - 20); lift(); ok(shown() == ['Rice', 'Pen'] and saved() == shown(), tag + ': and a short item is dragged over the tall one')
    r, gy, pen = mid('Rice'), grip('Rice')[1], mid('Pen'); edge = pen[1] - (r[2] - r[0]) + (gy - r[0])      # the finger's height at which the bottom of Rice reaches the middle of Pen
    pos = hold('Rice'); slide(pos, edge - 6); before_edge = shown(); slide(pos, edge + 6, 4); after_edge = shown(); lift()
    ok(before_edge == ['Rice', 'Pen'] and after_edge == ['Pen', 'Rice'] and saved() == after_edge, tag + ': the tall one steps aside when half of it is covered — not before')
    shot('34-shopping-ticked')

    # ---- 9. a long list: near the bottom of the screen the page scrolls under the held item
    J("for (let k = 1; k <= 30; k++) A.shopAdd('Item ' + k, ''); UI.render()"); pg.wait_for_timeout(150); pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(80)
    drag('Rice', height - 60, wait=1500); y1 = pg.evaluate("window.scrollY"); at = shown().index('Rice')
    inside = pg.evaluate("() => { const r = document.querySelector('#shopList .si.drag').getBoundingClientRect(), t = document.querySelector('#tabs').getBoundingClientRect(); return r.bottom <= (t.height ? t.top : window.innerHeight) + 1; }"); lift()
    ok(y1 > 300 and at >= 6 and saved() == shown() and saved().index('Rice') == at, tag + ': held near the bottom for 1.5 s the page scrolled %d px and Rice went down %d places; it is saved there' % (y1, at))
    ok(inside, tag + ': the held item stays above the bottom menu, in sight')
    bring('Rice'); yb = pg.evaluate("window.scrollY"); drag('Rice', 70, wait=2000); y2 = pg.evaluate("window.scrollY"); lift()
    ok(y2 < yb - 200 and saved() == shown() and shown().index('Rice') < at, tag + ': held near the top it scrolls back up (%d px) and Rice with it (to place %d)' % (yb - y2, shown().index('Rice') + 1))

    # ---- 10. the page is redrawn while an item is held (a sync from another device): the drag is dropped, nothing breaks
    pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(80); before = saved(); first, third = before[0], before[2]
    pos = hold(first); slide_until(pos, 14, lambda s: s.index(first) == 1); J("A.shopAdd('From the other phone', ''); UI.render()"); pg.wait_for_timeout(80); slide(pos, pos[1] + 40, 3); lift()
    ok(saved() == before + ['From the other phone'] and shown() == saved() and pg.locator('#shopList .si.drag').count() == 0 and not pg.evaluate("document.body.classList.contains('sorting')"), tag + ': redrawn in the middle of a drag: the order is as it was, the new item is there, nothing stays lifted')
    pos = hold(first); slide_until(pos, 14, lambda s: s.index(first) == 2); lift(); ok(saved().index(first) == 2 and shown() == saved(), tag + ': and the next drag works as usual')
    pos = hold(third); slide_until(pos, 14, lambda s: s.index(third) == 3); pg.keyboard.press('Escape'); pg.wait_for_timeout(80); cancelled = shown(); slide(pos, pos[1] + 60, 3); lift()
    ok(cancelled == saved() and shown() == saved() and saved().index(first) == 2, tag + ': Esc while an item is held puts it back')
    ok(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), tag + ': still no sideways scroll')
    b.close()

with sync_playwright() as p:
    run(p, 390, 844, True)
    run(p, 1366, 768, False)
    run(p, 320, 640, True)
bad = [e for e in errs if 'favicon' not in e]
ok(not bad, 'no errors in the browser console' + (': ' + ' | '.join(bad[:5]) if bad else ''))
print('\n%d checks, %d failed' % (n, fails)); sys.exit(1 if fails else 0)
