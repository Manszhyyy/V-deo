// «Бабалар» — ancestors in today's world: the author's 10 AI pictures, one per two bars, cut to the beat of the reference sound.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
