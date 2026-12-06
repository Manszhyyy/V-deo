// «Свои деньги» · Серия 1 — a true-story series (vertical 1080×1920): a 14-year-old in 8th grade, his dad bought him an expensive tablet, and he wants to earn the money back himself —
// at night he makes websites with an AI. Zero orders so far. The real sites (docs/cafe, docs/barber, docs/menu) are shown as screenshots in img/. No real brands: «планшет», generic «нейросеть».
// Picture: the flat 2D story-animation kit from «Лёгкие деньги» (src2d/), a moving camera; phone/tablet screens float over the scene as cards.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const EP = { title: 'СВОИ ДЕНЬГИ · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору' };
const BEATS = [['v0', 'hook', 2.6], ['v1', 'school', 3.6], ['v2', 'gift', 3.6], ['v3', 'decide', 4.2], ['v4', 'day', 3.6], ['v5', 'night', 5.0], ['v6', 'cafe', 5.6], ['v7', 'sites', 7.0],
  ['v8', 'problem', 3.2], ['v9', 'zero', 3.6], ['v11', 'wrote', 3.8], ['v12', 'step', 4.4], ['v10', 'choice']];
const CH = [['А', 'Пойти в кафе лично', '#ff4a4a'], ['Б', 'Снять видео про сайт', '#4ad0ff']];
const RED = { v0: ['папе', 'планшет.', 'ноль.'], v1: ['четырнадцать,', 'денег'], v2: ['дорогой', 'планшет.'], v3: ['верну', 'тенге.'], v4: ['школа,', 'тренировка.'], v5: ['нейросетью', 'сайты.'],
  v6: ['кофейня.', 'тап.'], v7: ['барбершоп', 'меню,'], v8: ['проблема.'], v9: ['ноль.', 'ноль', 'тенге.'], v11: ['трём', 'молчат.'], v12: ['не', 'сдаюсь.', 'настоящие'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = id ? (DURS[id] ?? 3) : 0, t0 = tc, t1 = t0 + Math.max(id ? d + .35 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .1, text: TEXT[id] }); tc = t1; } }
const T = { choice: BT.choice.t0 };
const V10D = DURS.v10 ?? 9;   // the last line reads both options
const DUR = +(BT.choice.t0 + V10D + 3.0).toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
// the real site screenshots
const IMG = {}; await Promise.all(['cafe', 'cafe2', 'barber', 'barber2', 'menu'].map(n => new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; r(); }; i.onerror = r; i.src = `img/${n}.jpg`; })));
