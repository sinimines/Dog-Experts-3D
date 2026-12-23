import sys, json, collections
from playwright.sync_api import sync_playwright
def open_():
    p=sync_playwright().start()
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':480,'height':300}); pg.errs=[]
    pg.set_default_timeout(580000)
    pg.on('pageerror',lambda e:pg.errs.append(str(e)[:400]))
    pg.goto('file:///home/claude/repo/index.html'); pg.wait_for_function("window.DX&&DX.mode=='porch'",timeout=120000); pg.evaluate("DX.frame.stop=1"); pg.click('#go')
    pg.add_script_tag(path='/tmp/cl/pb/probe.out.js')
    pg.evaluate("window.ST=s=>{for(let i=0;i<Math.round(s*20);i++)DX.step(.05)}")
    return b,pg
