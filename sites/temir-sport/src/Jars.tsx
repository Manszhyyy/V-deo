import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { byId, type Lang, type Product } from './data';

// ---------------------------------------------------------------- one jar: a glossy tub with a printed label and a ribbed lid (all drawn here, no photos)
function labelTexture(p: Product, lang: Lang) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 900; const q = c.getContext('2d')!;
  q.fillStyle = p.color; q.fillRect(0, 0, c.width, c.height);
  const cx = c.width / 2; q.textAlign = 'center'; q.textBaseline = 'middle';
  // a diagonal accent band and thin stripes, like a real supplement label
  q.save(); q.globalAlpha = .16; q.fillStyle = p.ink; q.translate(cx, 450); q.rotate(-.35); q.fillRect(-1400, -60, 2800, 120); q.restore();
  q.fillStyle = p.ink; q.globalAlpha = .5; q.fillRect(0, 70, c.width, 8); q.fillRect(0, c.height - 78, c.width, 8); q.globalAlpha = 1;
  q.font = '800 70px "Unbounded Variable", system-ui'; q.fillText('TEMIR', cx, 170);
  let fs = 210; q.font = `900 ${fs}px "Unbounded Variable", system-ui`; while (q.measureText(p.name).width > 760 && fs > 90) { fs -= 6; q.font = `900 ${fs}px "Unbounded Variable", system-ui`; }
  q.fillText(p.name, cx, 400);
  q.font = '700 58px "Manrope Variable", system-ui'; q.globalAlpha = .9; q.fillText(p.sub[lang].toUpperCase(), cx, 560); q.globalAlpha = 1;
  q.beginPath(); q.roundRect(cx - 190, 650, 380, 96, 48); q.fillStyle = p.ink; q.fill(); q.fillStyle = p.color; q.font = '800 54px "Manrope Variable", system-ui'; q.fillText(p.packs[0][0], cx, 700);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = THREE.RepeatWrapping; tx.offset.x = .5; tx.anisotropy = 8; return tx;
}
export function makeJar(p: Product, lang: Lang) {
  const g = new THREE.Group();
  const side = new THREE.MeshPhysicalMaterial({ map: labelTexture(p, lang), roughness: .32, clearcoat: .8, clearcoatRoughness: .25 });
  const cap = new THREE.MeshPhysicalMaterial({ color: p.color, roughness: .35, clearcoat: .6 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1.7, 96, 1, false), [side, cap, cap]); g.add(body);
  const lidM = new THREE.MeshPhysicalMaterial({ color: p.lid, roughness: .42, metalness: .15, clearcoat: .5 });
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, .42, 96), lidM); lid.position.y = 1.06; g.add(lid);
  for (let i = 0; i < 48; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.03, .34, .05), lidM); const a = i / 48 * Math.PI * 2; r.position.set(Math.sin(a) * 1.06, 1.06, Math.cos(a) * 1.06); r.rotation.y = a; g.add(r); }
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.05, .04, 96), lidM); top.position.y = 1.29; g.add(top);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.98, 1, .1, 96), cap); neck.position.y = .88; g.add(neck);
  return g;
}
function lights(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .9;
  const key = new THREE.DirectionalLight('#fff4e8', 2.2); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight('#ffd0b0', 1.4); rim.position.set(-5, 2, -3); scene.add(rim);
  scene.add(new THREE.AmbientLight('#ffffff', .35));
}

// ---------------------------------------------------------------- the hero carousel: the jars orbit, the front one is big; drag to spin, it snaps to the nearest jar
export function JarCarousel({ ids, lang, onActive, go }: { ids: string[]; lang: Lang; onActive: (i: number) => void; go: { n: number; d: number } }) {
  const box = useRef<HTMLDivElement>(null), ctl = useRef({ phase: 0, target: 0, drag: null as null | { x: number; p: number }, idle: 0, vel: 0 });
  useEffect(() => { if (go.n) { const c = ctl.current; c.target = Math.round(c.target) + go.d; c.idle = 0; } }, [go]);
  useEffect(() => {
    const el = box.current!; const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement); renderer.domElement.style.touchAction = 'pan-y';
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 100); camera.position.set(0, 1.1, 11.5); camera.lookAt(0, .2, -1.2); lights(scene, renderer);
    const N = ids.length, R = 3.6, jars = ids.map(id => { const j = makeJar(byId(id)!, lang); scene.add(j); return j; });
    const shadowM = new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .22 }); const shadows = jars.map(() => { const s = new THREE.Mesh(new THREE.CircleGeometry(1, 48), shadowM); s.rotation.x = -Math.PI / 2; scene.add(s); return s; });
    const size = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.fov = w / h < .8 ? 38 : 30; camera.updateProjectionMatrix(); }; size(); const ro = new ResizeObserver(size); ro.observe(el);
    let vis = true; const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(el);
    const c = ctl.current; let last = performance.now(), act = -1, raf = 0;
    const down = (e: PointerEvent) => { c.drag = { x: e.clientX, p: c.target }; c.idle = 0; };
    const move = (e: PointerEvent) => { if (!c.drag) return; c.target = c.drag.p - (e.clientX - c.drag.x) / (el.clientWidth * .28); };
    const up = () => { if (!c.drag) return; c.drag = null; c.target = Math.round(c.target); };
    el.addEventListener('pointerdown', down); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    const loop = (now: number) => { raf = requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; if (!vis) return;
      if (!c.drag) { c.idle += dt; if (c.idle > 3.2) { c.target = Math.round(c.target) + 1; c.idle = 0; } }
      c.phase += (c.target - c.phase) * (1 - Math.exp(-dt * 6)); const t = now / 1000;
      jars.forEach((j, i) => { const a = (i - c.phase) / N * Math.PI * 2, f = (Math.cos(a) + 1) / 2, s = .55 + .55 * f ** 2.2;
        j.position.set(Math.sin(a) * R, -.2 + Math.sin(t * 1.4 + i) * .12 + (1 - f) * .5, Math.cos(a) * R - R); j.scale.setScalar(s);
        j.rotation.set(Math.sin(t * .9 + i) * .08, -a * .6 + Math.sin(t * .7 + i * 2) * .25, Math.sin(a) * .28 + Math.sin(t + i) * .05);
        shadows[i].position.set(j.position.x, -1.75, j.position.z); shadows[i].scale.setScalar(s * 1.1 * (1 - .15 * Math.sin(t * 1.4 + i))); });
      const k = ((Math.round(c.phase) % N) + N) % N; if (k !== act) { act = k; onActive(k); }
      renderer.render(scene, camera); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); renderer.dispose(); el.innerHTML = ''; };
  }, [ids, lang, onActive]);
  return <div ref={box} className="absolute inset-0 cursor-grab select-none active:cursor-grabbing" aria-hidden />;
}

// ---------------------------------------------------------------- still pictures of every jar for the catalog cards (rendered once, then plain images)
export function useJarShots(list: Product[], lang: Lang) {
  const [shots, setShots] = useState<Record<string, string>>({});
  useEffect(() => { let off = false;
    document.fonts.ready.then(() => { if (off) return; const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); renderer.setSize(420, 500); renderer.setPixelRatio(1.5);
      renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace; const scene = new THREE.Scene(); lights(scene, renderer);
      const camera = new THREE.PerspectiveCamera(28, 420 / 500, .1, 50); camera.position.set(0, 1.4, 7.4); camera.lookAt(0, .15, 0); const out: Record<string, string> = {};
      for (const p of list) { const j = makeJar(p, lang); j.rotation.set(.04, -.25, -.06); scene.add(j); renderer.render(scene, camera); out[p.id] = renderer.domElement.toDataURL('image/png'); scene.remove(j); }
      renderer.dispose(); setShots(out); });
    return () => { off = true; }; }, [list, lang]);
  return shots;
}
