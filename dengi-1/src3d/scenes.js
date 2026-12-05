// ---------------------------------------------------------------- camera
const _l = new THREE.Vector3(), _p = new THREE.Vector3();
const VV = (a, b, k) => new THREE.Vector3().lerpVectors(a, b, k);
function shoot(p, l, o = {}) {   // o: fov, focus (m), blur (px of blur at twice the focus distance), shake, band, span, sunAt
  const t = o.t || 0, sh = o.shake ?? .4;
  _p.copy(p); _l.copy(l);
  if (sh) { _p.x += (Math.sin(t * 1.7) * .6 + Math.sin(t * 4.3) * .2) * .012 * sh; _p.y += (Math.cos(t * 1.4) * .6 + Math.sin(t * 3.9) * .2) * .012 * sh; _l.x += Math.sin(t * 1.1) * .01 * sh; }
  camera.position.copy(_p); camera.up.set(o.roll ? Math.sin(o.roll) : 0, 1, 0); camera.lookAt(_l); camera.fov = o.fov || 40; camera.updateProjectionMatrix();
  const f = o.focus ?? _p.distanceTo(_l); post.dof.focus = f; post.dof.aper = 2 * f * (o.blur ?? 12); post.dof.maxCoc = 22;
  Object.assign(post.dof.band, { y: o.bandY ?? .5, w: .1, amp: 18, mix: o.band ?? 0, tilt: 0, pow: 1.3 });
  aimSun(o.sunAt || _l, o.span || 10);
}
const walkPh = d => d * TAU / 1.05;   // one full stride cycle per ~1 m
function lie(set, x, y, z) { place(set, x, y, z); ARM.root.rotation.set(-Math.PI / 2, 0, 0); }

// ---------------------------------------------------------------- hero poses
const POSES = {
  phoneBed: { armR: [1.25, .05, 1.0], armL: [1.15, .05, 1.1], pitch: 0 },   // lying on his back, phone held above the face
  sitPhone: { sit: true, seat: .5, armR: [.8, .05, 1.35], armL: [.75, .05, 1.35], pitch: .3, lean: .12 },
  sitThink: { sit: true, seat: .5, armR: [.55, .05, 1.9], armL: [.55, .05, 1.9], pitch: .5, lean: .45 },
  selfie: { sit: true, seat: .5, armR: [1.5, .25, .15], armL: [.35, 1.05, 2.5], pitch: -.05, lean: -.05 },
  window: { armR: [.25, .1, .6], armL: [.9, .3, 1.6], pitch: .3 },
};
function heroPhone(on = 1) { PH.g.visible = on > 0; PH.scr.material.emissiveIntensity = 1.4 * on; }

// ---------------------------------------------------------------- overlays in the reference style: floating phone cards, title tags
const PC = document.createElement('canvas'); PC.width = W; PC.height = H; const PCG = PC.getContext('2d');
function onPhone(fn) { const g0 = g; g = PCG; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.save(); fn(); g.restore(); g = g0; return PC; }
function phoneCard(fn, a, o = {}) {   // a phone floating in front of the 3D scene; its screen is drawn by fn() at full 1080×1920
  if (a <= 0) return; const src = onPhone(fn), sc = o.sc ?? .56, cw = W * sc, ch = H * sc, cx = o.cx ?? 470, top = o.top ?? 215;
  g.save(); g.globalAlpha = Math.min(1, a * 1.4); g.translate(cx, top + ch / 2 + (1 - a) * 160); g.rotate((o.rot ?? -.03) * (1 + (1 - a) * 2)); const k = .9 + .1 * a; g.scale(k, k);
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 60; g.shadowOffsetY = 26; rr(-cw / 2 - 16, -ch / 2 - 16, cw + 32, ch + 32, 70); g.fillStyle = '#0c0c10'; g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.18)'; g.stroke();
  rr(-cw / 2, -ch / 2, cw, ch, 56); g.save(); g.clip(); g.drawImage(src, -cw / 2, -ch / 2, cw, ch);
  const gl = g.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2); gl.addColorStop(0, 'rgba(255,255,255,.10)'); gl.addColorStop(.35, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(-cw / 2, -ch / 2, cw, ch); g.restore();
  rr(-60, -ch / 2 + 14, 120, 30, 15); g.fillStyle = '#000'; g.fill(); g.restore();
}
function tag(label, title, x, y, a, col = '#ffd23a') {   // the navy title panel: small label, big title
  if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x - 30 * (1 - a), y); g.font = '900 64px Rubik'; const tw = g.measureText(title).width; const w = Math.max(tw + 70, 300);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; rr(0, 0, w, 150, 22); g.fillStyle = 'rgba(16,24,46,.94)'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
  g.fillStyle = col; for (let i = 0; i < 3; i++) g.fillRect(36 + i * 26, 30, 18, 6); g.font = '600 26px monospace'; g.fillStyle = 'rgba(255,255,255,.75)'; g.textBaseline = 'middle'; g.fillText(label, 36, 58);
  g.font = '900 64px Rubik'; g.fillStyle = '#fff'; g.fillText(title, 34, 108); g.restore();
}
function bigCard(txt, sub, y, col, a, sz = 150) {   // a big number/title on a dark panel (like the «104 ready places» card)
  if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a * 1.3); const k = .8 + .2 * eo(a); g.translate(470, y); g.scale(k, k);
  g.font = `900 ${sz}px Rubik`; const tw = g.measureText(txt).width, w = Math.max(tw + 100, 520), h = sub ? sz + 110 : sz + 60;
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 40; rr(-w / 2, -h / 2, w, h, 28); g.fillStyle = 'rgba(16,24,46,.94)'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.14)'; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, 0, sub ? -28 : 6); if (sub) { g.font = '600 40px Inter'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText(sub, 0, h / 2 - 46); } g.restore();
}
function tint(col, a) { if (a > 0) { g.fillStyle = col.replace('A', a); g.fillRect(0, 0, W, H); } }
function curtains(op) { g.save(); g.filter = 'blur(5px)'; for (const sd of [-1, 1]) { const cw = lerp(560, 120, op), x0 = sd < 0 ? 0 : W - cw; const gr = g.createLinearGradient(x0, 0, x0 + cw, 0); const c1 = 'rgba(28,36,70,.97)', c2 = 'rgba(52,62,104,.95)';
  gr.addColorStop(0, sd < 0 ? c1 : c2); gr.addColorStop(1, sd < 0 ? c2 : c1); g.fillStyle = gr; g.fillRect(x0 - 20, -20, cw + 20, H + 40); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 6; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x0 + i * cw / 5, 0); g.lineTo(x0 + i * cw / 5, H); g.stroke(); } } g.restore(); }
function windowFrame() { g.save(); g.fillStyle = '#14151e'; g.fillRect(0, 0, W, 70); g.fillRect(0, H - 90, W, 90); g.fillRect(0, 0, 46, H); g.fillRect(W - 46, 0, 46, H); g.fillRect(W / 2 - 14, 0, 28, H); g.fillStyle = 'rgba(160,190,255,.06)'; g.fillRect(46, 70, W - 92, H - 160); g.restore(); }

// ---------------------------------------------------------------- chats (the Куратор), the selfie and the cards are drawn once from the 3D world
const CHAT = {
  offer: [[.3, { text: 'Привет 👋' }], [2.1, { text: 'Есть лёгкая работа.\nКурьер.' }], [3.6, { text: 'От 50 000 ₸ в день 💸' }]],
  curator: [[.2, { me: 1, text: 'Здравствуйте, я по работе' }], [1.3, { text: 'Привет. Имена нам не нужны.' }], [2.4, { text: 'Делай, что скажу —\nи будешь при деньгах.' }]],
};
const SNAP = {};
function snap(name, w, h, setup) {   // render one frame of the world (no post) into a canvas, for chat images and the choice cards
  const rt = new THREE.WebGLRenderTarget(w, h, { samples: 4 }); const cam = setup(); cam.aspect = w / h; cam.updateProjectionMatrix();
  renderer.setRenderTarget(rt); renderer.render(scene, cam); const px = new Uint8Array(w * h * 4); renderer.readRenderTargetPixels(rt, 0, 0, w, h, px); renderer.setRenderTarget(null);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'), id = q.createImageData(w, h);
  for (let y = 0; y < h; y++) id.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
  q.putImageData(id, 0, 0); SNAP[name] = c; rt.dispose(); return c;
}
const selfieMsg = (x, y, w, h) => { if (SNAP.selfie) g.drawImage(SNAP.selfie, x, y, w, h); };

// ---------------------------------------------------------------- the shots
function setSelfie() {   // sitting on the bed edge, phone held out in front, the passport next to the face
  place('room', -1.35, 0, -.7, Math.PI / 2); ARM.pose(POSES.selfie); ARM.setFace('worry'); heroPhone(0); PASS.visible = true; PK.visible = false;
  useSet('room'); phoneLight.intensity = .7; ARM.root.updateMatrixWorld(true); phoneLight.position.copy(ARM.root.localToWorld(new THREE.Vector3(0, 1.15, .45)));
}
function selfieCam(c = camera) { ARM.root.updateMatrixWorld(true); const p = ARM.root.localToWorld(new THREE.Vector3(.05, 1.2, 1.15)), l = ARM.root.localToWorld(new THREE.Vector3(-.12, 1.08, 0)); c.position.copy(p); c.up.set(0, 1, 0); c.lookAt(l); return { p, l }; }
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1);
  PASS.visible = false; PK.visible = false; heroPhone(1); phoneLight.intensity = 0; MUM2.root.visible = false; ARM.root.visible = true;
  const SY = SETS.yard.userData, SG = SETS.garages.userData, SS = SETS.street.userData;
  const O = []; // overlay drawers, run after the 3D frame
  switch (s) {
    case 'hook': case 'window': {   // from my window: the black car with tinted windows at my entrance (the episode starts and ends on it)
      const fromWin = s === 'hook' || dt > 1.5;
      if (!fromWin) { place('room', .6, 0, -1.25, Math.PI); ARM.pose(POSES.window); ARM.setFace('scared'); heroPhone(0); useSet('room');
        shoot(VV(V('room', -.2, 1.55, .6), V('room', .3, 1.6, -.4), ss(u * 2)), V('room', .6, 1.6, -2), { t, fov: 42, focus: 2.2, blur: 10 }); }
      else { useSet('yard'); place('yard', 300, 0, 0); const k = s === 'hook' ? eio(u) : eio(seg(dt, 1.5, D));
        shoot(VV(V('yard', 1.2, 8.2, -12.6), V('yard', 2.0, 7.4, -12.5), k), VV(V('yard', 2.7, .2, -3.4), V('yard', 2.6, .4, -4.6), k), { t, fov: 40, blur: 5, band: .4, span: 12 }); }
      const car = SY.car; car.hl.forEach(m => m.material.emissiveIntensity = 5); car.beam.intensity = 40;
      if (s === 'hook') { O.push(() => { windowFrame(); tint('rgba(120,0,10,A)', .12 + .06 * Math.sin(t * 6)); notif(230, 'Сообщения · Куратор', 'Куратор', 'Мама дома? 🙂', eo(seg(dt, .35, .7)), '#2a2d33');
        bigCard('ЗА 3 ДНЯ ДО ЭТОГО', '', 980, '#fff', ss(seg(dt, 1.6, 1.9)), 64); }); }
      else O.push(() => { if (fromWin) { windowFrame(); curtains(ss(seg(dt, 1.5, 2.2))); } });
      break; }
    case 'intro': {   // night, my room seen like a doll's house: the camera sinks from above onto me in bed with the phone
      useSet('room'); lie('room', -1.9, .66, -.3); ARM.pose(POSES.phoneBed); ARM.setFace(dt < 3 ? 'neutral' : 'tired'); phoneLight.intensity = 1.3; phoneLight.position.copy(V('room', -1.9, 1.05, -1.0));
      const k = eio(u), cp = VV(V('room', 1.4, 4.6, 2.6), V('room', -.7, 2.1, .4), k); shoot(cp, VV(V('room', -1.4, .5, -1.4), V('room', -2.0, .9, -1.7), k), { t, fov: 40, blur: 10, focus: cp.distanceTo(V('room', -1.9, .8, -1.4)) });
      O.push(() => { tag('ГЕРОЙ', 'АРМАН, 16 ЛЕТ', 70, 250, ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 2.6, 2.9))));
        bigText('ЛЁГКИЕ', 860, 150, '#fff', ss(seg(dt, 3.0, 3.25))); bigText('ДЕНЬГИ', 1020, 150, '#ffd23a', ss(seg(dt, 3.15, 3.4))); });
      break; }
    case 'shoes': {   // the class: everyone shows off new phones … then my taped sneakers under the desk
      useSet('class'); ARM.root.visible = false; const A = SETS.class.userData.arman;
      SETS.class.userData.kids.forEach(({ k }, i) => k.head.rotation.y = Math.sin(t * 1.3 + i) * .25);
      if (dt < 1.8) { const k = eio(dt / 1.8); shoot(VV(V('class', 1.9, 1.85, -3.4), V('class', 1.5, 1.6, -2.6), k), V('class', 1.1, .85, -.7), { t, fov: 42, blur: 9 }); }
      else { const k = eio(seg(dt, 1.8, D)); A.setFace('sad'); shoot(VV(V('class', -1.05, .5, .3), V('class', -1.3, .4, .6), k), V('class', -1.62, .12, 1.35), { t, fov: 38, blur: 14 }); }
      O.push(() => { if (dt > 2.1) tag('МОИ КРОССОВКИ', 'СКОТЧ', 70, 250, ss(seg(dt, 2.1, 2.4))); });
      break; }
    case 'mom': {   // mum works two jobs: late at night she counts the bills in the kitchen; I watch from the doorway
      if (dt < 1.5) { useSet('yard'); place('yard', 300, 0, 0); const k = eio(dt / 1.5); shoot(VV(V('yard', -2, 2.2, 6), V('yard', -1, 6.2, 16.5), k), V('yard', 0, 6.8, 22.6), { t, fov: 40, blur: 6 }); }
      else { useSet('kitchen'); place('kitchen', 1.5, 0, 2.1, -2.6); ARM.pose({ pitch: .1, armL: [.1, .1, .3], armR: [.6, .2, 1.2] }); ARM.setFace('sad'); heroPhone(0);
        const k = eio(seg(dt, 1.5, D)); SETS.kitchen.userData.mum.head.rotation.x = .45 + Math.sin(t * 2) * .03;
        shoot(VV(V('kitchen', 2.0, 1.45, 3.2), V('kitchen', 1.45, 1.35, 2.75), k), V('kitchen', 0, 1.0, -.4), { t, fov: 40, blur: 14 });
        O.push(() => tag('МАМА', '2 РАБОТЫ', 70, 250, ss(seg(dt, 1.8, 2.1)))); }
      break; }
    case 'offer': case 'curator': case 'easy': case 'paid': {   // in bed at night, the phone lights up — its screen floats up as a card
      useSet('room'); lie('room', -1.9, .66, -.3); ARM.pose(POSES.phoneBed); phoneLight.intensity = 1.5; phoneLight.position.copy(V('room', -1.9, 1.05, -1.0));
      ARM.setFace({ offer: 'neutral', curator: 'worry', easy: 'smirk', paid: dt < 1 ? 'shock' : 'happy' }[s]);
      const sw = { offer: [1.3, .5], curator: [-.6, .9], easy: [.9, -.6], paid: [0, 1] }[s], k = eio(u);
      shoot(VV(V('room', -1.9 + sw[0], 1.7, -.2 + sw[1] * .3), V('room', -1.9 + sw[0] * .6, 1.45, -.5 + sw[1] * .2), k), V('room', -1.9, .75, -1.25), { t, fov: 40, blur: 16 });
      const a = eo(seg(dt, 0, .45));
      if (s === 'offer') O.push(() => phoneCard(() => chat(dt, t, '+7 7•• ••• •• 18', 'не в контактах', 'num', CHAT.offer, ''), a));
      if (s === 'curator') O.push(() => phoneCard(() => chat(dt, t, 'Куратор', 'был(а) недавно', 'cat', CHAT.curator, ''), a, { rot: .03 }));
      if (s === 'easy') O.push(() => phoneCard(() => chat(dt, t, 'Куратор', 'в сети', 'cat', [[.2, { text: 'Видишь? 😉' }], [.8, { text: 'Лёгкие деньги.' }], [2.2, { text: 'Завтра — 10 адресов.' }]], ''), a, { rot: .02 }));
      if (s === 'paid') O.push(() => { phoneCard(() => { g.fillStyle = '#16202e'; g.fillRect(0, 0, W, H); const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#24345a'); bg.addColorStop(1, '#0c1220'); g.fillStyle = bg; g.fillRect(0, 0, W, H); statusBar('21:14');
          ui('пятница, 5 декабря', W / 2, 330, 38, 'rgba(255,255,255,.85)', 500, 'center'); ui('21:14', W / 2, 480, 220, '#fff', 200, 'center');
          const kk = eo(seg(dt, .3, .65)); notif(700, 'Банк', 'Пополнение карты', '+50 000 ₸  ·  от: неизвестно', kk, '#1f9a5a'); }, a);
        glowAt(470, 900, 600, `rgba(60,255,140,${.12 * eo(seg(dt, .3, .65))})`); });
      break; }
    case 'think': {   // I know what «courier» means. But fifty thousand…
      useSet('room'); place('room', -1.45, 0, -.9, Math.PI / 2); ARM.pose(POSES.sitThink); ARM.setFace('worry'); heroPhone(0); phoneLight.intensity = .5; phoneLight.position.copy(V('room', -1.0, .8, -.9));
      const a0 = lerp(.9, -.4, eio(u)); shoot(V('room', -1.45 + Math.cos(a0) * 2.3, 1.15 + u * .2, -.9 + Math.sin(a0) * 2.3), V('room', -1.4, .85, -.9), { t, fov: 40, blur: 12 });
      O.push(() => { bigCard('50 000 ₸', 'в день', 640, '#3aff8a', ss(seg(dt, .3, .7))); stamp('ЗАКЛАДКИ', 470, 960, '#ff3b3b', ss(seg(dt, 1.3, 1.6)), 80); });
      break; }
    case 'passport': {
      if (dt < 1.7 || dt >= 4.2) { useSet('room'); place('room', -1.35, 0, -.7, Math.PI / 2); ARM.pose(POSES.sitPhone); ARM.setFace('worry'); phoneLight.intensity = 1.2; phoneLight.position.copy(V('room', -.9, 1.1, -.7));
        const k = eio(u); shoot(VV(V('room', .6, 1.35, .6), V('room', .2, 1.25, .1), k), V('room', -1.3, 1.0, -.7), { t, fov: 40, blur: 14 });
        if (dt < 1.7) O.push(() => phoneCard(() => chat(dt + 3, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Делай, что скажу —\nи будешь при деньгах.' }], [3.2, { text: 'Для начала — селфи\nс паспортом в руке.' }], [3.9, { text: 'Для безопасности.' }]], ''), eo(seg(dt, 0, .4))));
        else O.push(() => phoneCard(() => chat(dt - 4.2 + 5, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для начала — селфи\nс паспортом в руке.' }], [0, { text: 'Для безопасности.' }], [5.1, { me: 1, img: selfieMsg, ih: 640 }]], ''), 1)); }
      else { const d = dt - 1.7, shut = ss(seg(d, 1.5, 1.6)) * (1 - ss(seg(d, 1.6, 1.9))); setSelfie(); const { p, l } = selfieCam(); shoot(p, l, { t, fov: 50, blur: 6, shake: .8 });
        O.push(() => { cameraUI(t, shut, 'ФОТО', d > 1.7 ? selfieMsg : null); flash(shut * .95); }); }
      break; }
    case 'mistake': { useSet('room'); place('room', -1.35, 0, -.7, Math.PI / 2); ARM.pose(POSES.sitPhone); ARM.setFace('scared'); phoneLight.intensity = 1.2; phoneLight.position.copy(V('room', -.9, 1.1, -.7));
      const k = eio(u); shoot(VV(V('room', .2, 1.25, .1), V('room', -.4, 1.15, -.4), k), V('room', -1.3, 1.1, -.7), { t, fov: 40, blur: 16 });
      O.push(() => { phoneCard(() => chat(9, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для безопасности.' }], [0, { me: 1, img: selfieMsg, ih: 640, time: '23:53' }], [0, { text: 'Принято 👍' }]], ''), 1, { sc: lerp(.56, .6, ss(seg(dt, 0, .5))) });
        tint('rgba(90,0,0,A)', .45 * ss(seg(dt, .5, .9))); bigText('ОШИБКА №1', 1000, 130, '#ff3a3a', ss(seg(dt, .6, .9)), dt % .6 < .1 ? dt : 0); });
      break; }
    case 'garages': {   // the old garages at dusk; the camera walks backwards in front of me, then drops to the red bundle in the snow
      useSet('garages', 'garages'); const z = lerp(-26, -12.2, Math.min(1, dt / 3.4)), walking = dt < 3.4; place('garages', -.6, 0, z, 0);
      ARM.pose(walking ? { walk: walkPh(z + 26), amp: .9, pitch: .15 } : { pitch: .6, armL: [.1, .15, .3] }); ARM.setFace('worry'); heroPhone(0);
      if (dt < 2.9) shoot(V('garages', -.3 + Math.sin(dt * .8) * .2, 1.25, z + 2.6), V('garages', -.6, 1.0, z), { t, fov: 42, blur: 9 });
      else { const k = eio(seg(dt, 2.9, D)); shoot(VV(V('garages', -.3, 1.25, z + 2.6), V('garages', -1.9, .35, -9.4), k), VV(V('garages', -.6, 1.0, z), V('garages', -2.55, .05, -10.5), k), { t, fov: 40, blur: 16 }); }
      O.push(() => notif(220, 'Сообщения · Куратор', 'Куратор', 'Гаражи на окраине. Третий ряд.', ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 2.8, 3.2))), '#2a2d33'));
      break; }
    case 'bundle': {   // the bundle in my hand: it shakes
      useSet('garages', 'garages'); place('garages', -2.2, 0, -10.0, -.5); SG.packet.visible = false;
      const tr = Math.sin(t * 41) * .06 + Math.sin(t * 27) * .04; ARM.pose({ armL: [1.25 + tr, .1, 1.0 + tr], armR: [.3, .1, .5], pitch: .65 }); PK.visible = true; heroPhone(0); ARM.setFace('scared');
      ARM.root.updateMatrixWorld(true); const hp = ARM.arms[0].hand.getWorldPosition(new THREE.Vector3());
      shoot(hp.clone().add(new THREE.Vector3(.55, .35, .8).applyAxisAngle(new THREE.Vector3(0, 1, 0), -.5 + u * .4)), hp, { t, fov: 32, blur: 18, shake: 1.6 });
      O.push(() => { tint('rgba(0,0,0,A)', .15); });
      break; }
    case 'paranoia': {
      SG.packet.visible = true;
      if (dt < 3.1) {   // the street: every passer-by looks like a policeman, every car follows me
        useSet('street'); const z = -6 - dt * 1.3; place('street', -1.2, 0, z, Math.PI); ARM.pose({ walk: walkPh(dt * 1.3), amp: .9, yaw: Math.sin(dt * 2.4) * .7, pitch: .05 }); ARM.setFace('scared'); heroPhone(0);
        SS.walkers.forEach(w => { const zz = w.z0 + w.sp * (t - b0(s)) * 1.0; w.p.root.position.z = zz; w.p.root.rotation.y = w.sp > 0 ? 0 : Math.PI; w.p.pose({ walk: walkPh(Math.abs(zz)) + w.ph, amp: .8, yaw: Math.sin(t + w.ph) * .4 }); });
        const pol = SS.police, on = Math.floor(t * 6) % 2; pol.red.material.emissiveIntensity = on ? 4 : .3; pol.blue.material.emissiveIntensity = on ? .3 : 4; pol.pr.intensity = on ? 30 : 0; pol.pb.intensity = on ? 0 : 30;
        shoot(V('street', -1.0 + Math.sin(dt) * .2, 1.3, z - 2.4), V('street', -1.2, 1.05, z), { t, fov: 44, blur: 12 });
        O.push(() => tint('rgba(150,0,0,A)', .08 + .08 * (.5 + .5 * Math.sin(t * 8)))); }
      else if (dt < 4.4) {   // into our yard, to the birch
        useSet('yard'); const d = dt - 3.1, k = Math.min(1, d / 1.2), x = lerp(-1.5, -3.0, k), z = lerp(4.5, -1.5, k); place('yard', x, 0, z, Math.PI + .25);
        ARM.pose({ walk: walkPh(k * 6), amp: .9 * (1 - ss(seg(d, 1.0, 1.3))), pitch: .2 }); ARM.setFace('worry'); heroPhone(0);
        shoot(V('yard', x + .5, 1.6, z + 2.4), V('yard', -3.2, .6, -2), { t, fov: 42, blur: 8 }); }
      else if (dt < 5.0) {   // I squat by the birch and leave it in the snow
        useSet('yard'); const d = dt - 4.4; place('yard', -3.0, 0, -1.35, Math.PI + .25); ARM.pose({ squat: ss(seg(d, 0, .3)), armL: [lerp(.2, 1.3, ss(seg(d, 0, .3))), .1, .3], pitch: .5 }); ARM.setFace('scared'); heroPhone(0);
        PK.visible = d < .4; shoot(V('yard', -.5, 1.3, -2.9), V('yard', -3.0, .4, -1.5), { t, fov: 34, blur: 10 }); }
      else {   // … and take a photo of it
        useSet('yard'); const d = dt - 5.0, shut = ss(seg(d, .9, 1.0)) * (1 - ss(seg(d, 1.0, 1.3))); place('yard', -3.0, 0, -1.2, Math.PI + .25); ARM.root.visible = false;
        shoot(V('yard', -2.9, 1.0, -.95), V('yard', -3.0, .05, -1.62), { t, fov: 46, blur: 8, shake: .7 });
        O.push(() => { focusBox(470, 860, lerp(150, 100, ss(seg(d, .2, .5))), seg(d, .15, .3)); cameraUI(t, shut, 'ФОТО', null); flash(shut * .9); }); }
      if (dt >= 4.6) { const dp = SY.drop || (SY.drop = packetProp(SETS.yard, 1.1)); dp.position.set(-3.0, .07, -1.65); dp.rotation.y = .7; dp.visible = true; }
      break; }
    case 'threat': {   // I type «I won't do it any more» … and he sends my own selfie and my address
      useSet('room'); place('room', -1.35, 0, -.7, Math.PI / 2); ARM.pose(POSES.sitPhone); ARM.setFace(dt < 2.4 ? 'worry' : 'scared'); phoneLight.intensity = 1.2; phoneLight.position.copy(V('room', -.9, 1.1, -.7));
      const k = eio(u); shoot(VV(V('room', .6, 1.3, .4), V('room', -.55, 1.2, -.55), k), V('room', -1.3, 1.12, -.7), { t, fov: 40, blur: 18 });
      const typed = dt < 2.0 ? 'Я больше не буду'.slice(0, Math.floor(clamp((dt - .3) * 9, 0, 16))) : '';
      O.push(() => { const sh = dt > 2.4 ? Math.sin(t * 30) * 4 : 0; g.save(); g.translate(sh, 0); phoneCard(() => chat(dt + 10, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Завтра — 10 адресов.' }], [12.4, { text: '', img: selfieMsg, ih: 560 }], [14.2, { text: 'Мкр. Самал, д. 7, подъезд 2, кв. 34.\nМама дома? 🙂' }]], typed), 1); g.restore();
        if (dt > 2.4) tint('rgba(120,0,0,A)', .16 + .08 * Math.sin(t * 8)); });
      break; }
    case 'noway': { useSet('yard'); place('yard', 300, 0, 0); const k = eio(u); shoot(VV(V('yard', 0, 1.5, 6), V('yard', 0, 1.2, 2), k), V('yard', 0, 9, -16), { t, fov: 44, blur: 4 });
      O.push(() => { tint('rgba(70,0,0,A)', .55); vignette(.8); avatar(470, 560, 130, 'cat'); bigText('ТЕПЕРЬ ТЫ С НАМИ.', 860, 78, '#fff', ss(seg(dt, .1, .4))); bigText('УЙТИ НЕЛЬЗЯ.', 980, 100, '#ff3a3a', ss(seg(dt, .7, 1.0)), dt % .7 < .1 ? dt : 0); });
      break; }
    default: { useSet('room'); shoot(V('room', 0, 2, 3), V('room', 0, 1, 0), { t }); }
  }
  return O;
}

// the choice cards and the selfie, rendered once from the world
function makeSnaps() {
  snap('selfie', 540, 720, () => { setSelfie(); const c = camera.clone(); c.fov = 50; selfieCam(c); return c; });
  snap('cardA', 920, 440, () => {   // А: tell mum — the kitchen, mum's hand on mine, blue lights outside
    useSet('kitchen'); place('kitchen', .55, 0, -.25, -Math.PI / 2 - .4); ARM.pose({ sit: true, seat: .46, armL: [.9, .1, .8], armR: [.9, .1, .8], pitch: .2 }); ARM.setFace('sad'); heroPhone(0); PASS.visible = false;
    const c = camera.clone(); c.fov = 34; c.position.copy(V('kitchen', 1.9, 1.5, 2.2)); c.lookAt(V('kitchen', .2, .9, .2)); return c; });
  snap('cardB', 920, 440, () => {   // Б: go out on the «shift» — alone on the night street, the black car behind
    useSet('street'); place('street', -1.2, 0, -14, Math.PI); ARM.pose({ walk: 1.2, amp: .9, pitch: .1 }); ARM.setFace('worry'); heroPhone(0);
    const car = SETS.street.userData.tail || (SETS.street.userData.tail = carProp(SETS.street, [2.2, 0, -6.5], Math.PI)); car.g.visible = true;
    const c = camera.clone(); c.fov = 38; c.position.copy(V('street', 1.6, 2.4, -20)); c.lookAt(V('street', -.2, .8, -10)); return c; });
  if (SETS.street.userData.tail) SETS.street.userData.tail.g.visible = false; curSet = ''; curLook = '';
}
function cardA(t, x, y, w, h) { if (SNAP.cardA) g.drawImage(SNAP.cardA, x, y, w, h - 0); g.fillStyle = `rgba(40,90,255,${.12 + .1 * Math.sin(t * 9)})`; g.fillRect(x, y, w, h); }
function cardB(t, x, y, w, h) { if (SNAP.cardB) g.drawImage(SNAP.cardB, x, y, w, h); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'РАССКАЗАТЬ МАМЕ И В ПОЛИЦИЮ', '#e8443c', cardA], ['Б', 'ВЫЙТИ НА СМЕНУ', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2);
    g.font = `900 ${txt.length > 22 ? 32 : 38}px Rubik`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.textAlign = 'center'; g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}

// ---------------------------------------------------------------- captions in the reference style: 2–3 words, heavy white, the key word yellow
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(1.4, (DURS[v.id] ?? 2.5) + .35); if (nx) b = Math.min(b, nx.t - .05); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); let q = false;
  return ws.map(([w, st], i) => { const o = raw[i] || w, open = /«/.test(o), close = /»/.test(o); if (open) q = true; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/«/g, '')) ? '#ffd23a' : q ? '#8fdcff' : '#ffffff'; if (close) q = false; return { w: o.replace(/[«»]/g, ''), st, col }; }); }
function captions(t) {
  const v = VO.find(v => v.id !== 'v10' && t >= span(v)[0] && t < span(v)[1]); if (!v) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .12, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 2 || /[.,:!?—…]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .1));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 92; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .28, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.8 + .2 * pop); g.translate(470, H * CAPY); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.strokeText(it.w, x, 0); g.shadowColor = 'transparent'; g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
}
const VO10 = () => VO.find(v => v.id === 'v10');
const OPTB = () => { const w = WORDS.v10 || []; const i = w.findIndex((x, j) => j > 0 && /^Вариант/.test(x[0])); return i > 0 ? w[i][1] : 2.3; };

// ---------------------------------------------------------------- frame
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < T.choice) { const O = shot(t); post.composer.render(); O.forEach(f => { g.save(); f(); g.restore(); }); }
  else { renderer.setRenderTarget(null); renderer.setClearColor('#000'); renderer.clear(); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (t < .25) { g.fillStyle = `rgba(0,0,0,${1 - t / .25})`; g.fillRect(0, 0, W, H); }
  for (const c of CUTS()) { const d = t - c; if (d > -.06 && d < .1) { g.fillStyle = `rgba(255,255,255,${.22 * (1 - Math.abs(d - .02) / .08)})`; g.fillRect(0, 0, W, H); } }   // a white flick on each cut, like a whip-pan
  if (t >= T.choice) choice2(t); else captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = [...BEATS.slice(1).map(([, n]) => b0(n)), b0('shoes') + 1.8, b0('mom') + 1.5, b0('passport') + 1.7, b0('passport') + 4.2, b0('paranoia') + 3.1, b0('paranoia') + 5.0, b0('window') + 1.5]); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .35), type: 'pop' }, { t: at('hook', .4), type: 'sting' }, { t: at('hook', 1.6), type: 'hit' });
  ev.push({ t: at('intro', 3.0), type: 'sting' }); for (const o of [.3, 2.1, 3.6]) ev.push({ t: at('offer', o), type: 'pop' }); ev.push({ t: at('think', 1.3), type: 'hit' });
  for (const o of [.2, 1.3, 2.4]) ev.push({ t: at('curator', o), type: 'pop' }); ev.push({ t: at('curator', 2.9), type: 'sting' }); ev.push({ t: at('passport', .2), type: 'pop' }); ev.push({ t: at('passport', .9), type: 'pop' }); ev.push({ t: at('passport', 3.2), type: 'click' }); ev.push({ t: at('passport', 4.3), type: 'pop' });
  ev.push({ t: at('mistake', .6), type: 'hit' }); ev.push({ t: at('garages', .3), type: 'pop' }); ev.push({ t: at('garages', 0), type: 'steps', d: 3.4, slow: 1 }); ev.push({ t: at('bundle', 0), type: 'heart', d: b1('paranoia') - b0('bundle') });
  ev.push({ t: at('paranoia', 0), type: 'steps', d: 3.0 }); ev.push({ t: at('paranoia', 3.1), type: 'steps', d: 1.2, slow: 1 }); ev.push({ t: at('paranoia', 5.9), type: 'click' }); ev.push({ t: at('paid', .3), type: 'pop' }); for (const o of [.2, .8, 2.2]) ev.push({ t: at('easy', o), type: 'pop' });
  for (let x = at('threat', .3); x < at('threat', 2.0); x += .11) ev.push({ t: x, type: 'click' }); ev.push({ t: at('threat', 2.4), type: 'sting' }); ev.push({ t: at('threat', 2.5), type: 'heart', d: b1('noway') - at('threat', 2.5) }); ev.push({ t: at('threat', 4.2), type: 'pop' });
  ev.push({ t: at('noway', .8), type: 'hit' }); ev.push({ t: at('window', 1.5), type: 'creak', d: .8 }); ev.push({ t: at('window', 2.0), type: 'sting' });
  for (const c of CUTS()) ev.push({ t: c - .12, type: 'whoosh' });
  return ev;
}
function events() {
  const ev = epEvents();
  ev.push({ t: VO10().t, type: 'pop' }, { t: VO10().t + OPTB(), type: 'pop' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k });
  return ev.sort((a, b) => a.t - b.t);
}
await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik'); await document.fonts.load('600 40px Inter');
makeSnaps();
window.render = render; window.DUR = DUR; window.EV = events(); window.DBG = { camera, post, SETS, ARM, scene, THREE, shoot, V };
window.SUBS_CUES = VO.filter(v => v.id !== 'v10').map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
render(+(QS.get('t') ?? 5)); window.READY = true;
