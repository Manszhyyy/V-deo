// «Тарих» edit — Kazakh history in the formula of the author's favourite edits: a quiet open, then a drop into a fast cut;
// archive portraits (sepia, white polaroid frames) against colour today; real quotes of Alash (public domain) in Kazakh with an English line under.
// Our own ethno-drill beat (kobyz drone, dombra riff, 808) is synthesized in mix.py. No synthetic voice.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
