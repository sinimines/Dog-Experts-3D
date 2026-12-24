"""Opens the game in Chrome without a window and loads the measuring tool.
   Once: npm install --legacy-peer-deps && npm install --no-save --legacy-peer-deps three-mesh-bvh; pip install playwright"""
import sys, json, collections, os, subprocess, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = Path(tempfile.gettempdir())/'dog-experts-probe.js'
def tool():
    if not OUT.exists() or OUT.stat().st_mtime < (HERE/'probe.js').stat().st_mtime: subprocess.run([str(ROOT/'node_modules/.bin/esbuild'), str(HERE/'probe.js'), '--bundle', '--format=iife', '--outfile='+str(OUT)], check=True, cwd=ROOT)
    return str(OUT)
def open_(w=480, h=300):
    p=sync_playwright().start()
    b=p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':w,'height':h}); pg.errs=[]
    pg.set_default_timeout(580000)
    pg.on('pageerror',lambda e:pg.errs.append(str(e)[:400]))
    pg.goto((ROOT/'index.html').as_uri()); pg.wait_for_function("window.DX&&DX.mode=='porch'",timeout=120000); pg.evaluate("DX.frame.stop=1"); pg.click('#go')
    pg.add_script_tag(path=tool())
    pg.evaluate(r"""window.ST=s=>{for(let i=0;i<Math.round(s*20);i++)DX.step(.05)};
      window.HIT=(name,k='e')=>{const h=DX.hits.find(h=>h.name===name&&(!h.when||h.when()));if(!h)return 'нема: '+name;const a=typeof h[k]==='function'?h[k]():h[k];if(!a)return 'без '+k;a[1]();return a[0]};
      window.WHERE=()=>Object.values(DX.guests.A).map(a=>a.n+' '+a.dest+a.slot+' '+a.mode).join('; ')""")
    return b,pg
