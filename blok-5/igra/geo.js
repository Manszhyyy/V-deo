// Сборка моделей из коробок: всё в одну сетку с цветами вершин, чтобы телефон не тормозил
const T3 = THREE, V3 = (x, y, z) => new T3.Vector3(x, y, z), rnd = (a = 1, b = 0) => b + Math.random() * (a - b), zazh = (v, a, b) => Math.max(a, Math.min(b, v));
const GRANI = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.u = []; }
  // m — матрица, h — половины размеров, cv — цвет 0xRRGGBB, ten — насколько темнее низ
  box(m, h, cv, ten = .22) {
    const c = new T3.Color(cv), nm = new T3.Matrix3().getNormalMatrix(m), v = V3(), nn = V3();
    for (const g of GRANI) {
      const s = this.p.length / 3, a = g[0] ? [0, 1, 0] : g[1] ? [0, 0, 1] : [0, 1, 0], b = [g[1] * a[2] - g[2] * a[1], g[2] * a[0] - g[0] * a[2], g[0] * a[1] - g[1] * a[0]];
      nn.set(...g).applyMatrix3(nm).normalize();
      for (const [q, w] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const l = [0, 1, 2].map(k => g[k] + b[k] * q * -1 + a[k] * w); v.set(l[0] * h[0], l[1] * h[1], l[2] * h[2]).applyMatrix4(m);
        const k = l[1] < 0 ? 1 - ten : 1; this.p.push(v.x, v.y, v.z); this.n.push(nn.x, nn.y, nn.z); this.c.push(c.r * k, c.g * k, c.b * k); this.uv(v, nn);
      }
      this.i.push(s, s + 1, s + 2, s, s + 2, s + 3);
    }
    return this;
  }
  uv(v, n) { const a = Math.abs(n.x), b = Math.abs(n.y), c = Math.abs(n.z); b > a && b > c ? this.u.push(v.x, v.z) : a > c ? this.u.push(v.z, v.y) : this.u.push(v.x, v.y); } // метры по стене
  // коробка с переходом цвета снизу вверх
  grad(x, y, z, a, b, c, niz, verh) { const s = this.c.length, q = this.p.length; this.k(x, y, z, a, b, c, 0xffffff, 0, 0); const A = new T3.Color(niz), B = new T3.Color(verh); for (let i = 0; i < 24; i++) { const e = this.p[q + i * 3 + 1] < y ? A : B; this.c[s + i * 3] = e.r; this.c[s + i * 3 + 1] = e.g; this.c[s + i * 3 + 2] = e.b; } return this; }
  // любая готовая геометрия
  plus(g, m, cv) { g = g.index ? g.toNonIndexed() : g; const c = new T3.Color(cv), nm = new T3.Matrix3().getNormalMatrix(m), P = g.attributes.position, Q = g.attributes.normal, v = V3(), n = V3(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); n.fromBufferAttribute(Q, i).applyMatrix3(nm).normalize(); this.i.push(this.p.length / 3); this.p.push(v.x, v.y, v.z); this.n.push(n.x, n.y, n.z); this.c.push(c.r, c.g, c.b); this.uv(v, n); } return this; }
  k(x, y, z, a, b, c, cv, ry = 0, ten) { return this.box(new T3.Matrix4().makeRotationY(ry).setPosition(x, y, z), [a, b, c], cv, ten); }
  geom() { const g = new T3.BufferGeometry(), f = (n, a, k = 3) => g.setAttribute(n, new T3.Float32BufferAttribute(a, k)); f('position', this.p); f('normal', this.n); f('color', this.c); f('uv', this.u, 2); g.setIndex(this.i); g.computeBoundingSphere(); return g; }
}
const MAT = new T3.MeshLambertMaterial({ vertexColors: true });
// звук: всё синтезируется на месте
const Zvuk = {
  a: null, g: null, gr: 1,
  start() { if (this.a) { this.a.resume?.(); return; } try { const A = window.AudioContext || window.webkitAudioContext; this.a = new A(); this.g = this.a.createGain(); this.g.gain.value = this.gr; const k = this.a.createDynamicsCompressor(); this.g.connect(k); k.connect(this.a.destination); const n = this.a.sampleRate, b = this.a.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.sh = b; } catch (e) { this.a = null; } },
  vol(v) { this.gr = v; if (this.g) this.g.gain.value = v; },
  // шум с фильтром
  n(t0, d, f0, f1, v, pan = 0, tip = 'lowpass') { if (!this.a || v < .004) return; const a = this.a, t = a.currentTime + t0, s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = this.sh; s.loop = true; f.type = tip; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(f); f.connect(g); this.out(g, pan); s.start(t, Math.random() * .5); s.stop(t + d + .02); },
  // тон
  t(t0, d, f0, f1, v, pan = 0, tip = 'sine') { if (!this.a || v < .004) return; const a = this.a, t = a.currentTime + t0, o = a.createOscillator(), g = a.createGain(); o.type = tip; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); g.gain.setValueAtTime(.0008, t); g.gain.exponentialRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); this.out(g, pan); o.start(t); o.stop(t + d + .02); },
  out(g, pan) { if (this.a.createStereoPanner) { const p = this.a.createStereoPanner(); p.pan.value = zazh(pan, -1, 1); g.connect(p); p.connect(this.g); } else g.connect(this.g); },
  vystrel(tip, v, pan) { const K = { pi: [.13, 3800, 300, .55, 170], sm: [.10, 4600, 420, .48, 190], ri: [.17, 3200, 200, .65, 130], mg: [.16, 2800, 180, .65, 110], dr: [.28, 2400, 120, .85, 90], sn: [.42, 3000, 90, .95, 75], gl: [.09, 1500, 260, .24, 210] }[tip]; this.n(0, K[0], K[1], K[2], K[3] * v, pan); this.t(0, K[0] * .8, K[4], 45, K[3] * .8 * v, pan); if (tip != 'gl') this.n(.05, K[0] * 2.4, 900, 120, K[3] * .22 * v, pan); },
  klik(v = .3, f = 1700) { this.n(0, .035, f * 2, f, v, 0, 'bandpass'); this.t(0, .03, f, f * .7, v * .25, 0, 'square'); },
  shag(v, pan) { this.n(0, .07, 520, 120, v, pan); },
  vzryv(v, pan) { this.n(0, 1.1, 1800, 50, 1.1 * v, pan); this.t(0, .7, 95, 28, 1.1 * v, pan); this.n(.1, 1.8, 500, 60, .4 * v, pan); },
  pik(v, pan) { this.t(0, .09, 1240, 1240, v, pan, 'square'); },
  mel(a, v = .18) { a.forEach(([t, f, d]) => this.t(t, d, f, f, v, 0, 'triangle')); },
};
