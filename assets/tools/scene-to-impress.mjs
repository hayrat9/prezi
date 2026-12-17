// Сборка зум-презентации из scene.json (модель сцены — черновик B) в офлайн-страницу на impress.js.
// Запуск: node scene-to-impress.mjs scene.json outDir [--w 1280 --h 720 --pad 24 --duration 1400]
// Камера: fitFrame() из ../scene/camera.mjs (черновик B). data-scale impress = 1 / fit.scale.
import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fitFrame } from '../scene/camera.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2); const pos = args.filter(a=>!a.startsWith('--'));
const opt = (n,d)=>{ const i=args.indexOf('--'+n); return i>=0 ? Number(args[i+1]) : d; };
if (pos.length<2) { console.error('usage: node scene-to-impress.mjs scene.json outDir [--w 1280 --h 720 --pad 24 --duration 1400]'); process.exit(2); }
const [scenePath, outDir] = pos; const W=opt('w',1280), H=opt('h',720), PAD=opt('pad',24), DUR=opt('duration',1400);
const scene = JSON.parse(fs.readFileSync(scenePath,'utf8'));
const esc = s => String(s??'').replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// --- валидация (по рекомендациям черновика B: уникальные id, родители, циклы, маршрут) ---
const errors=[]; const byId=new Map();
for (const n of scene.nodes||[]) { if (byId.has(n.id)) errors.push('дубль id: '+n.id); byId.set(n.id,n);
  const f=n.frame||{}; for (const k of ['x','y','width','height']) if(!Number.isFinite(f[k])) errors.push(n.id+': frame.'+k+' не число');
  if (f.width<=0||f.height<=0) errors.push(n.id+': размер кадра должен быть >0'); }
for (const n of byId.values()) { if (n.parentId && !byId.has(n.parentId)) errors.push(n.id+': нет родителя '+n.parentId);
  let p=n, seen=new Set(); while (p && p.parentId) { if (seen.has(p.id)) { errors.push('цикл у '+n.id); break; } seen.add(p.id); p=byId.get(p.parentId); } }
if (!byId.has(scene.overviewId)) errors.push('нет overviewId '+scene.overviewId);
if (!Array.isArray(scene.route)||!scene.route.length) errors.push('пустой route');
for (const r of scene.route||[]) if (!byId.has(r.nodeId)) errors.push('route: нет узла '+r.nodeId);
if (errors.length) { console.error('Ошибки сцены:\n - '+errors.join('\n - ')); process.exit(1); }
const hasKids = new Set([...byId.values()].filter(n=>n.parentId).map(n=>n.parentId));
const depth = n => n.parentId ? 1+depth(byId.get(n.parentId)) : 0;
for (const n of byId.values()) { if (n.parentId) { const p=byId.get(n.parentId).frame,f=n.frame;
  if (!(f.x>=p.x&&f.y>=p.y&&f.x+f.width<=p.x+p.width&&f.y+f.height<=p.y+p.height)) console.warn('предупреждение: кадр '+n.id+' выходит за кадр родителя (в простом формате координаты мировые)'); } }

// --- кадры мира: родитель раньше детей ---
const nodes=[...byId.values()].sort((a,b)=>depth(a)-depth(b));
const frameHtml = n => { const f=n.frame, kind=n.kind||'topic';
  const content=(n.content||[]).map(c=>{ if(c.type==='text') return '<p>'+esc(c.text)+'</p>';
    if(c.type==='list') return '<ul>'+(c.items||[]).map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>';
    if(c.type==='image') return '<img src="'+esc(c.src)+'" alt="'+esc(c.alt||'')+'">';
    console.warn('неизвестный тип контента: '+c.type+' ('+n.id+')'); return ''; }).join('');
  return '  <div class="frame kind-'+esc(kind)+(hasKids.has(n.id)?' has-children':'')+'" data-node="'+esc(n.id)+'" style="left:'+f.x+'px;top:'+f.y+'px;width:'+f.width+'px;height:'+f.height+'px;--fh:'+f.height+'px">'
   +'<h2 class="title">'+esc(n.title)+'</h2>'+(content?'<div class="content">'+content+'</div>':'')+'</div>'; };
// --- камеры по маршруту: отдельные «пины»; порядок показа из route, не из DOM/координат ---
const pins = scene.route.map((r,i)=>{ const n=byId.get(r.nodeId), cam=fitFrame(n.frame,{width:W,height:H},PAD);
  return '  <div id="s'+i+'-'+esc(n.id)+'" class="step" data-node="'+esc(n.id)+'" data-kind="'+esc(n.kind||'topic')+'" data-name="'+(i+1)+'. '+esc(n.title)+'" data-x="'+cam.cx.toFixed(2)+'" data-y="'+cam.cy.toFixed(2)+'" data-scale="'+(1/cam.scale).toFixed(5)+'"></div>'; });
const th=scene.theme||{};
const html='<!doctype html>\n<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width='+W+'">\n<title>'+esc(byId.get(scene.overviewId).title)+'</title>\n<link rel="stylesheet" href="scene-kit.css">\n'
 +'<style>:root{--bg:'+(th.background||'#f4f3ef')+';--fg:'+(th.foreground||'#20262e')+';--accent:'+(th.accent||'#d85b30')+'}'+(th.fontFamily?' body{font-family:"RobotoLocal",'+th.fontFamily+'}':'')+'</style></head>\n'
 +'<body class="impress-not-supported mode-overview">\n<div class="fallback-message"><p>Браузер не поддерживает CSS3-трансформации. Откройте в современном Chrome/Firefox/Safari.</p></div>\n'
 +'<div id="impress" data-width="'+W+'" data-height="'+H+'" data-max-scale="2" data-min-scale="0" data-perspective="0" data-transition-duration="'+DUR+'">\n'
 +nodes.map(frameHtml).join('\n')+'\n'+pins.join('\n')+'\n</div>\n'
 +'<div id="hud"><div class="name" id="hudName"></div><div class="dots" id="hudDots"></div><div class="keys">← → пробел · O обзор · Home/End</div></div>\n'
 +'<script src="vendor/impress.min.js"></script>\n<script src="scene-kit.js"></script>\n</body></html>\n';
fs.mkdirSync(path.join(outDir,'vendor'),{recursive:true}); fs.mkdirSync(path.join(outDir,'assets'),{recursive:true});
fs.copyFileSync(path.join(here,'../demo/vendor/impress.min.js'),path.join(outDir,'vendor/impress.min.js'));
fs.copyFileSync(path.join(here,'../demo/vendor/impress.LICENSE.txt'),path.join(outDir,'vendor/impress.LICENSE.txt'));
fs.copyFileSync(path.join(here,'../demo/assets/Roboto-Variable.ttf'),path.join(outDir,'assets/Roboto-Variable.ttf'));
fs.copyFileSync(path.join(here,'../scene/scene-kit.css'),path.join(outDir,'scene-kit.css'));
fs.copyFileSync(path.join(here,'../scene/scene-kit.js'),path.join(outDir,'scene-kit.js'));
fs.writeFileSync(path.join(outDir,'index.html'),html);
console.log('OK: '+path.join(outDir,'index.html')+' — шагов маршрута: '+pins.length+', кадров: '+nodes.length);
