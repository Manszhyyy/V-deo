// node still.mjs <папка> t1 t2 ... --out <папка> : кадры PNG для проверки
import { openDemo, closeServer, args } from './page.mjs'; import path from 'node:path';
const A = args(process.argv.slice(2)); const dir = A._[0]; const { browser, page } = await openDemo(dir);
for (const t of A._.slice(1)) { await page.evaluate(t => window.render(t), +t); await page.locator('canvas').screenshot({ path: path.join(A.out, `s${t}.png`) }); }
await browser.close(); closeServer();
