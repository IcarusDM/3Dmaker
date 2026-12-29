# Renders the underwater shot (with orbit) and portrait framing to tests/artifacts for visual review.
from playwright.sync_api import sync_playwright
from harness import server, launch, watch, ART

with server() as url, sync_playwright() as p:
    browser = launch(p)
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    errors = watch(page)
    page.goto(url)
    page.wait_for_selector('#wait', state='hidden', timeout=60000)
    frame = page.locator('#frame')
    page.locator('.shot').nth(2).click()
    frame.screenshot(path=ART / 'view-under.png')
    page.locator('#tabs button', has_text='Camera').click()
    pan = page.locator('[data-key=pan]')
    pan.fill('60'); pan.dispatch_event('change')
    frame.screenshot(path=ART / 'view-under-orbit.png')
    page.click('#undo')
    page.click('#aspect'); page.locator('#menu button', has_text='9:16').click()
    for i in range(4):
        page.locator('.shot').nth(i).click()
        frame.screenshot(path=ART / f'view-portrait-{i}.png')
    browser.close()
    print('errors:', errors)
