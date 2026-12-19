// «QAZAQ» anime edit — fictional Kazakh heroes drawn in a gritty martial-arts anime style (generated with FLUX.1-schnell),
// cut like the author's favourite alpha-edit: a muffled open, flash cuts, drift and shake, a hard zoom on the drop; cold blue-grey grade, grain, bloom.
// Our own phonk (cowbell riff, distorted 808) is synthesized in mix.py.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); const g = cv.getContext('2d');
