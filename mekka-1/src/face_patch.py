# grown-up faces on the shared kit: o.jaw (a squarer jaw), o.eye (smaller eyes), o.thick (brows), o.noblush
import sys
p = sys.argv[1]; s = open(p).read()
for a, b in [("else P(E(0, 0, 100, 106), skin);", "else if (o.jaw) P(L([[-98, -20], [-98, -106, 0, -106], [98, -106, 98, -20], [96, 60, 56, 92], [30, 116, 0, 116], [-30, 116, -56, 92], [-96, 60, -98, -20]]), skin); else P(E(0, 0, 100, 106), skin);"),
             ("rx = creep || o.cute ? 35 : 31,", "rx = (creep || o.cute ? 35 : 31) * (o.eye || 1),"), ("* (o.mean ? .5 : 1) * (1 - .92 * bl)", "* (o.mean ? .5 : 1) * (o.eye || 1) * (1 - .92 * bl)"),
             ("o.mean ? 13 : 7);", "o.thick || (o.mean ? 13 : 7));"), ("g.fillStyle = o.cute ? 'rgba(255,110,130,.55)'", "g.fillStyle = o.noblush ? 'rgba(0,0,0,0)' : o.cute ? 'rgba(255,110,130,.55)'"),
             ("ex - sx * 24, ey - 48 - bw * 16 + (o.mean", "ex - sx * 24, ey - 48 - bw * 12 + (o.mean")]:
    assert a in s, a; s = s.replace(a, b)
open(p, 'w').write(s)
