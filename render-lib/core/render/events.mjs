// node events.mjs <series> --size WxH --out events.json  → {dur, ev}
import fs from 'node:fs'; import { openDemo, closeServer, args } from './page.mjs';
const A = args(process.argv.slice(2)); const [w, h] = (A.size || '1080x1920').split('x').map(Number);
const { browser, page } = await openDemo(A._[0], { w, h });
const r = await page.evaluate(() => ({ dur: window.DUR, ev: window.EV }));
fs.writeFileSync(A.out, JSON.stringify(r)); console.log('events', r.ev.length, 'dur', r.dur);
await browser.close(); closeServer();
