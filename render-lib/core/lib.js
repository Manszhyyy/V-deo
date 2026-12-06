// Small math helpers shared by the series (rebuilt replacement of the old render library).
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
export const ss = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
export const eio = x => { x = clamp(x, 0, 1); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const eo = x => { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); };
export const ei = x => { x = clamp(x, 0, 1); return x * x * x; };
export const hash = x => { const s = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
