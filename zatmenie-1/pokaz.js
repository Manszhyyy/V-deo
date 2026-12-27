import * as S from './supers.js'; import * as M from './monstry.js'; const cv = document.getElementById('o'), c = cv.getContext('2d'); S.use(c);
window.render = t => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; if (t < 5) S.zatm(t); else S.mayak(t - 5, { mad: .8 }); M.film(t, .5); }; window.DUR = 10; window.EV = []; render(0); window.READY = true;
