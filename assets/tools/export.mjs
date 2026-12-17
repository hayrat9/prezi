// Экспорт: PNG каждого шага, mp4 (запись реальных переходов) и PDF. Запуск: node export.mjs [index.html] [папка-вывода (по умолч. ./prezi-out)]
// Нужно: node 20+, npm i (playwright-core), headless Chromium (или PW_CHROMIUM=/путь), ffmpeg, python3 + Pillow.
import { chromium } from 'playwright-core';
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const html = path.resolve(process.argv[2] || path.join(here, '../demo/index.html'));
const out  = path.resolve(process.argv[3] || path.join(process.cwd(),'prezi-out'));
const W=1280,H=720, TRANS=1600, DWELL=1100;
import os from 'node:os';
function findShell(){ const base=path.join(os.homedir(),'.cache/ms-playwright'); if(!fs.existsSync(base)) return undefined;
  const d=fs.readdirSync(base).filter(n=>n.startsWith('chromium_headless_shell-')).sort().pop(); if(!d) return undefined;
  const p=path.join(base,d,'chrome-headless-shell-linux64/chrome-headless-shell'); return fs.existsSync(p)?p:undefined; }
const exe = process.env.PW_CHROMIUM || process.env.CHROME_BIN || findShell() || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const url = pathToFileURL(html).href;
const problems=[]; const requests=[];
function watch(page){
  page.on('console', m=>{ if(['error','warning'].includes(m.type())) problems.push('console.'+m.type()+': '+m.text()); });
  page.on('pageerror', e=>problems.push('pageerror: '+e.message));
  page.on('requestfailed', r=>problems.push('requestfailed: '+r.url()));
  page.on('request', r=>requests.push(r.url()));
}
const browser = await chromium.launch({ executablePath: exe, headless:true, args:['--allow-file-access-from-files'] });
// 1) скриншоты каждого шага
fs.mkdirSync(path.join(out,'shots'),{recursive:true}); if(!exe) console.warn('Chromium не найден: задай PW_CHROMIUM или CHROME_BIN');
let ctx = await browser.newContext({ viewport:{width:W,height:H}, deviceScaleFactor:1 });
let page = await ctx.newPage(); watch(page);
await page.goto(url); await page.waitForFunction(()=>document.body.classList.contains('impress-enabled'));
const kit = await page.evaluate(()=>window.__preziKit);
console.log('steps:', kit.count, kit.ids.join(','));
await page.waitForTimeout(TRANS+900);
for (let i=0;i<kit.count;i++){
  await page.evaluate(i=>window.__preziKit.goto(i), i);
  await page.waitForTimeout(TRANS+1200);
  const f = path.join(out,'shots', String(i).padStart(2,'0')+'-'+kit.ids[i]+'.png');
  await page.screenshot({ path:f }); console.log('shot', f);
}
await ctx.close();
// 2) видео: CDP-screencast реальных переходов -> кадры с таймстампами -> ffmpeg (concat) -> mp4
const vdir = path.join(out,'raw-video'); fs.rmSync(vdir,{recursive:true,force:true}); fs.mkdirSync(vdir,{recursive:true});
ctx = await browser.newContext({ viewport:{width:W,height:H} });
page = await ctx.newPage(); watch(page);
await page.goto(url); await page.waitForFunction(()=>document.body.classList.contains('impress-enabled'));
const cdp = await ctx.newCDPSession(page); const frames=[];
cdp.on('Page.screencastFrame', async ev=>{ frames.push({t:ev.metadata.timestamp, data:ev.data}); try{ await cdp.send('Page.screencastFrameAck',{sessionId:ev.sessionId}); }catch{} });
await cdp.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:W,maxHeight:H,everyNthFrame:1});
await page.waitForTimeout(1800);
for (let i=1;i<kit.count;i++){ await page.evaluate(i=>window.__preziKit.goto(i), i); await page.waitForTimeout(TRANS+DWELL+(i===4?1200:0)); }
await page.waitForTimeout(1200);
await cdp.send('Page.stopScreencast'); await ctx.close(); await browser.close();
let list='';
frames.forEach((f,i)=>{ const n=path.join(vdir,'f'+String(i).padStart(5,'0')+'.jpg'); fs.writeFileSync(n, Buffer.from(f.data,'base64'));
  const dur = i<frames.length-1 ? Math.max(0.001,frames[i+1].t-f.t) : 1.0; list+="file '"+n+"'\nduration "+dur.toFixed(4)+"\n"; });
list += "file '"+path.join(vdir,'f'+String(frames.length-1).padStart(5,'0')+'.jpg')+"'\n";
fs.writeFileSync(path.join(vdir,'list.txt'), list);
execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i "${path.join(vdir,'list.txt')}" -vf "fps=30,format=yuv420p" -c:v libx264 -crf 20 -movflags +faststart "${path.join(out,'demo.mp4')}"`);
console.log('video frames:', frames.length, '-> demo.mp4'); fs.rmSync(vdir,{recursive:true,force:true});
// 3) PDF из PNG (растр, по странице на шаг)
execSync(`python3 - <<'PY'
from PIL import Image; import glob
fs=sorted(glob.glob(r"${out}/shots/*.png")); im=[Image.open(f).convert('RGB') for f in fs]
im[0].save(r"${out}/demo.pdf", save_all=True, append_images=im[1:], resolution=96.0); print('pdf pages', len(im))
PY`, {stdio:'inherit'});
console.log('REQUESTS:', requests.length, 'non-file:', requests.filter(u=>!u.startsWith('file://')&&!u.startsWith('data:')).length);
console.log('PROBLEMS:', problems.length); problems.forEach(p=>console.log(' -',p));
