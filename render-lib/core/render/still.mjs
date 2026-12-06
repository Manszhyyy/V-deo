// node still.mjs <series> t1 t2 ... --size WxH --out <dir>  → <dir>/f_<t>.png
import fs from 'node:fs'; import path from 'node:path'; import { openDemo, closeServer, args } from './page.mjs';
const A = args(process.argv.slice(2)); const [w, h] = (A.size || '1080x1920').split('x').map(Number);
const [dir, ...ts] = A._; fs.mkdirSync(A.out, { recursive: true });
const { browser, page } = await openDemo(dir, { w, h });
for (const t of ts) { await page.evaluate(t => window.render(+t), t); const f = path.join(A.out, `f_${t}.png`); await page.locator('canvas').first().screenshot({ path: f }); console.log(f); }
await browser.close(); closeServer();
