// node video.mjs <series> --size WxH --fps 24 --workers 4 --out video.mp4
// Each worker renders a contiguous chunk of frames (canvas → JPEG → ffmpeg), then the chunks are joined.
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import { openDemo, closeServer, args } from './page.mjs';
const A = args(process.argv.slice(2)); const [w, h] = (A.size || '1080x1920').split('x').map(Number);
const fps = +(A.fps || 24), NW = +(A.workers || 4), dir = A._[0], out = path.resolve(A.out);
const browser = await chromium.launch();
const { page: p0 } = await openDemo(dir, { w, h, browser }); const dur = await p0.evaluate(() => window.DUR); await p0.close();
const NF = Math.ceil(dur * fps), per = Math.ceil(NF / NW), tmp = path.join(path.dirname(out), 'chunks'); fs.mkdirSync(tmp, { recursive: true });
let done = 0; const t0 = Date.now();
async function work(k) {
  const a = k * per, b = Math.min(NF, a + per); if (a >= b) return null;
  const { page } = await openDemo(dir, { w, h, browser });
  const f = path.join(tmp, `c${k}.mp4`);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', f], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = a; i < b; i++) {
    const b64 = await page.evaluate(t => { window.render(t); return document.querySelector('canvas').toDataURL('image/jpeg', .94).split(',')[1]; }, i / fps);
    const buf = Buffer.from(b64, 'base64'); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (++done % 100 === 0) console.log(`${done}/${NF} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await page.close(); return f;
}
const parts = (await Promise.all([...Array(NW).keys()].map(work))).filter(Boolean);
fs.writeFileSync(path.join(tmp, 'list.txt'), parts.map(p => `file '${p}'`).join('\n'));
await new Promise(r => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-c', 'copy', out], { stdio: 'inherit' }).on('close', r));
console.log('video', out, NF, 'frames'); await browser.close(); closeServer();
