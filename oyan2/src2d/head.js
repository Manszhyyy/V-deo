// «Qazaq edit» — the white editorial edit cut to the author's reference sound («Қазақстанда бірінші орында қазақ тұру керек» + the beat):
// framed photos on a white page, condensed Latin-Kazakh words on the beats, black-and-white past and colour today. No synthetic voice.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
