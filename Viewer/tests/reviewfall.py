from playwright.sync_api import sync_playwright
from pathlib import Path
import os
Path('work').mkdir(exist_ok=True)
with sync_playwright() as p:
    local=Path(os.environ.get('LOCALAPPDATA', '.'))/'ms-playwright'
    shell=next(local.glob('chromium_headless_shell-*/chrome-headless-shell-win64/chrome-headless-shell.exe'),None)
    browser=p.chromium.launch(executable_path=shell,args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(offline=True,viewport={'width':1350,'height':850})
    page.on('console',lambda m:print(m.text[:200]))
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(Path('Falling-Viewer.html').resolve().as_uri())
    page.wait_for_selector('#notice',state='hidden')
    page.click('#play')
    def seek(pos):
        page.eval_on_selector('#track','(el,v)=>{el.value=v;el.dispatchEvent(new Event("input"))}',pos)
    def snap():
        page.wait_for_timeout(250)
        return page.screenshot(clip=dict(x=0,y=90,width=1350,height=664))
    for index in range(3):
        page.select_option('#clip',str(index))
        seek(0)
        start=snap()
        seek(1000)
        end=snap()
        print('Seam',index,start==end)
        assert start==end
        seek(350)
        assert snap()!=start
        page.click('#play')
        page.wait_for_timeout(800)
        assert int(page.input_value('#track'))>350
    page.select_option('#clip','3')
    assert page.locator('#play').is_disabled()
    def drag(button):
        page.mouse.move(680,420)
        page.mouse.down(button=button)
        page.mouse.move(895,487,steps=4)
        page.mouse.up(button=button)
    before=snap()
    drag('left')
    drag('middle')
    page.keyboard.down('w')
    page.wait_for_timeout(300)
    page.keyboard.up('w')
    assert not page.evaluate('!!document.pointerLockElement')
    assert before==snap()
    print('Locked view stable')
    page.click('#free')
    initial=snap()
    drag('middle')
    assert snap()!=initial
    page.keyboard.press('r')
    assert snap()==initial
    page.click('#fly')
    page.wait_for_function('!!document.pointerLockElement')
    page.keyboard.press('c')
    page.wait_for_function('!document.pointerLockElement')
    page.wait_for_selector('#notice',state='hidden')
    assert before==snap()
    print('Free flight and lock recovery passed')
    page.keyboard.press('2')
    page.wait_for_timeout(350)
    assert page.input_value('#clip')=='1'
    page.keyboard.press('p')
    page.click('#tempo')
    assert page.inner_text('#tempo')=='1.5×'
    page.click('#info')
    assert page.locator('dialog').is_visible()
    page.keyboard.press('Escape')
    page.set_viewport_size({'width':390,'height':844})
    page.wait_for_timeout(600)
    page.screenshot(path='work/phonecheck.png')
    print('Page errors',errors)
    assert not errors
    browser.close()

