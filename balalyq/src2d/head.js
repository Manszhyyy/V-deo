// «Сен нағыз қазақ баласысың, егер…» — a relatable list edit: one line per bar of our own synthesized beat (no photos, no AI pictures).
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
