#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Сборка mp4: офлайн-презентация на impress.js + готовая запись голоса (диктофон, телефон).
// Переходы между кадрами запускаются по тайм-кодам из cues.json, звук берётся из аудиофайла как есть.
//
// Запуск:
//   node sync-voiceover.mjs <index.html> <voice.mp3|wav|m4a> <cues.json> <out.mp4> [--lead 0.3] [--hide "#hud .keys"]
//
// cues.json — массив моментов перехода:
//   [{"i": 0, "t": 0}, {"i": 1, "t": 24.3}, {"i": 2, "t": 56.95}]
//   i — номер шага с нуля (порядок .step в HTML), t — секунда аудио, когда начинается рассказ об этом кадре.
//   --lead: на сколько секунд раньше t запускать переход, чтобы кадр успел «доехать» к началу фразы (по умолчанию 0.3).
//
// Нужно: Node 20+, playwright-core (npm i в этой папке), headless Chromium или Chrome
// (PW_CHROMIUM=/путь; иначе ищется ~/.cache/ms-playwright/chromium_headless_shell-*), ffmpeg + ffprobe.
// Страница должна объявлять window.__preziKit.goto(i) — так делают assets/demo/prezi-kit.js и assets/scene/scene-kit.js.
import { chromium } from 'playwright-core';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const opt = (name, d) => { const k = argv.indexOf('--' + name); return k >= 0 ? argv[k + 1] : d; };
const pos = argv.filter((a, k) => !a.startsWith('--') && !(k > 0 && argv[k - 1].startsWith('--')));
if (pos.length < 4) {
  console.error('usage: node sync-voiceover.mjs <index.html> <voice audio> <cues.json> <out.mp4> [--lead 0.3] [--hide CSS]');
  process.exit(2);
}
const [htmlArg, audioArg, cuesArg, outArg] = pos;
const HTML = path.resolve(htmlArg), AUDIO = path.resolve(audioArg), OUT = path.resolve(outArg);
const LEAD = Number(opt('lead', 0.3));
const HIDE = opt('hide', '#hud .keys');
const W = 1280, H = 720;

function findChromium() {
  if (process.env.PW_CHROMIUM || process.env.CHROME_BIN) return process.env.PW_CHROMIUM || process.env.CHROME_BIN;
  const base = path.join(os.homedir(), '.cache/ms-playwright');
  if (fs.existsSync(base)) {
    const d = fs.readdirSync(base).filter(n => n.startsWith('chromium_headless_shell-')).sort().pop();
    const p = d && path.join(base, d, 'chrome-headless-shell-linux64/chrome-headless-shell');
    if (p && fs.existsSync(p)) return p;
  }
  for (const p of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']) if (fs.existsSync(p)) return p;
  return undefined;
}

const ADUR = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', AUDIO]).toString().trim());
if (!Number.isFinite(ADUR) || ADUR <= 0) { console.error('Не удалось определить длительность аудио'); process.exit(1); }

const raw = JSON.parse(fs.readFileSync(cuesArg, 'utf8'));
const cues = (Array.isArray(raw) ? raw : raw.cues).map(c => ({ i: Number(c.i), t: Math.max(0, Number(c.t) - (Number(c.t) > 0 ? LEAD : 0)) }))
  .sort((a, b) => a.t - b.t);
for (const c of cues) if (!Number.isInteger(c.i) || c.i < 0 || !Number.isFinite(c.t)) { console.error('Плохая метка: ' + JSON.stringify(c)); process.exit(1); }
if (cues.some(c => c.t >= ADUR)) console.warn('Предупреждение: есть метки позже конца аудио (' + ADUR.toFixed(2) + ' с)');

const vdir = fs.mkdtempSync(path.join(os.tmpdir(), 'prezi-voice-'));
const browser = await chromium.launch({ executablePath: findChromium(), headless: true, args: ['--allow-file-access-from-files'] });
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const problems = [];
page.on('pageerror', e => problems.push(e.message));
page.on('console', m => { if (m.type() === 'error') problems.push(m.text()); });
await page.goto(pathToFileURL(HTML).href);
await page.waitForFunction(() => document.body.classList.contains('impress-enabled'));
if (!(await page.evaluate(() => !!(window.__preziKit && window.__preziKit.goto)))) {
  console.error('На странице нет window.__preziKit.goto(i): подключите prezi-kit.js или scene-kit.js'); process.exit(1);
}
const count = await page.evaluate(() => window.__preziKit.count);
const bad = cues.filter(c => c.i >= count);
if (bad.length) { console.error('Метки ссылаются на несуществующие шаги (всего ' + count + '): ' + JSON.stringify(bad)); process.exit(1); }
if (HIDE) await page.addStyleTag({ content: HIDE + '{display:none!important}' });
await page.evaluate(i => window.__preziKit.goto(i), cues.length && cues[0].t <= 0 ? cues[0].i : 0);
await page.evaluate(async () => { await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); await document.fonts.ready; });
await page.waitForTimeout(2500);

const cdp = await ctx.newCDPSession(page);
const frames = []; let n = 0;
cdp.on('Page.screencastFrame', async ev => {
  const f = path.join(vdir, 'f' + String(n++).padStart(6, '0') + '.jpg');
  fs.writeFileSync(f, Buffer.from(ev.data, 'base64'));
  frames.push({ t: ev.metadata.timestamp, f });
  try { await cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }); } catch {}
});
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
await page.waitForTimeout(1500);

const T0 = Date.now() / 1000; const log = [];
for (const c of cues) {
  if (c.t <= 0) continue;
  const wait = (T0 + c.t) * 1000 - Date.now();
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  const at = Date.now() / 1000 - T0;
  await page.evaluate(i => window.__preziKit.goto(i), c.i);
  log.push({ i: c.i, planned: +c.t.toFixed(3), actual: +at.toFixed(3) });
}
const tail = (T0 + ADUR + 0.5) * 1000 - Date.now();
if (tail > 0) await new Promise(r => setTimeout(r, tail));
await cdp.send('Page.stopScreencast');
await new Promise(r => setTimeout(r, 500));
await ctx.close(); await browser.close();

const fr = frames.map(x => ({ t: x.t - T0, f: x.f })).sort((a, b) => a.t - b.t);
let startIdx = 0;
for (let k = 0; k < fr.length; k++) if (fr[k].t <= 0) startIdx = k;
const use = fr.slice(startIdx).filter(x => x.t < ADUR);
if (!use.length) { console.error('Screencast не дал кадров'); process.exit(1); }
use[0].t = 0;
let list = '';
for (let k = 0; k < use.length; k++) {
  const end = k < use.length - 1 ? use[k + 1].t : ADUR;
  list += "file '" + use[k].f + "'\nduration " + Math.max(0.001, end - use[k].t).toFixed(4) + "\n";
}
list += "file '" + use[use.length - 1].f + "'\n";
const listFile = path.join(vdir, 'list.txt');
fs.writeFileSync(listFile, list);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', listFile, '-i', AUDIO,
  '-map', '0:v', '-map', '1:a', '-vf', 'fps=30,scale=' + W + ':' + H + ',format=yuv420p',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
  '-t', String(ADUR), '-movflags', '+faststart', OUT]);
fs.writeFileSync(OUT.replace(/\.mp4$/i, '') + '.cue-log.json', JSON.stringify(log, null, 1));
fs.rmSync(vdir, { recursive: true, force: true });

let maxgap = 0;
for (let k = 1; k < use.length; k++) maxgap = Math.max(maxgap, use[k].t - use[k - 1].t);
const drift = log.length ? Math.max(...log.map(l => Math.abs(l.actual - l.planned))) : 0;
console.log('OK', OUT, '| audio', ADUR.toFixed(2) + 's', '| cues', log.length, '| frames', use.length,
  '| max frame gap', maxgap.toFixed(3) + 's', '| max cue drift', drift.toFixed(3) + 's', '| page problems', problems.length);
problems.slice(0, 5).forEach(p => console.log(' -', p));
