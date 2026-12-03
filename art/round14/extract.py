# Round 14: pull Mak Psychology's vector artwork out of Ed's brand guide PDF as recolourable SVG (fill=currentColor).
import fitz, sys, json
PDF = '/Users/ed/Downloads/Mak%20Psychology%20UsageGuide-compressed.pdf'
OUT = 'art/round14/svg/'
d = fitz.open(PDF)
def path_d(dr):
    s, cur = [], None
    for it in dr['items']:
        k = it[0]
        if k == 'l':
            a, b = it[1], it[2]
            if cur is None or abs(cur.x-a.x)>.01 or abs(cur.y-a.y)>.01: s.append(f'M{a.x:.2f} {a.y:.2f}')
            s.append(f'L{b.x:.2f} {b.y:.2f}'); cur = b
        elif k == 'c':
            a, c1, c2, b = it[1:5]
            if cur is None or abs(cur.x-a.x)>.01 or abs(cur.y-a.y)>.01: s.append(f'M{a.x:.2f} {a.y:.2f}')
            s.append(f'C{c1.x:.2f} {c1.y:.2f} {c2.x:.2f} {c2.y:.2f} {b.x:.2f} {b.y:.2f}'); cur = b
        elif k == 're':
            r = it[1]; s.append(f'M{r.x0:.2f} {r.y0:.2f}H{r.x1:.2f}V{r.y1:.2f}H{r.x0:.2f}Z'); cur = None
        elif k == 'qu':
            q = it[1]; s.append(f'M{q.ul.x:.2f} {q.ul.y:.2f}L{q.ur.x:.2f} {q.ur.y:.2f}L{q.lr.x:.2f} {q.lr.y:.2f}L{q.ll.x:.2f} {q.ll.y:.2f}Z'); cur = None
    if dr.get('closePath'): s.append('Z')
    return ' '.join(s)
def save(name, page, idxs, pad=0):
    drs = d[page-1].get_drawings()
    sel = [drs[i] for i in idxs]
    # bound by the actual points (curve control points included): the PDF's own rects can undershoot, which chopped the heart
    pts = [q for x in sel for it in x['items'] for q in it[1:] if isinstance(q, fitz.Point)]
    pts += [c for x in sel for it in x['items'] if it[0] == 'qu' for c in (it[1].ul, it[1].lr)]
    pts += [c for x in sel for it in x['items'] if it[0] == 're' for c in (it[1].tl, it[1].br)]
    r = fitz.Rect(min(q.x for q in pts), min(q.y for q in pts), max(q.x for q in pts), max(q.y for q in pts))
    r = fitz.Rect(r.x0-pad, r.y0-pad, r.x1+pad, r.y1+pad)
    paths = ''.join(f'<path fill-rule="{"evenodd" if x.get("even_odd") else "nonzero"}" d="{path_d(x)}"/>' for x in sel)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{r.x0:.2f} {r.y0:.2f} {r.width:.2f} {r.height:.2f}" fill="currentColor">{paths}</svg>'
    open(OUT+name+'.svg','w').write(svg); print(name, round(r.width), round(r.height))
if sys.argv[1:] == ['list']:
    for pg in [10, 12]:
        for i, dr in enumerate(d[pg-1].get_drawings()):
            print(pg, i, tuple(round(c,2) for c in (dr.get('fill') or ())), [round(x) for x in dr['rect']])
else:
    save('mark', 5, [2,3,4])
    save('primary', 5, list(range(2,18)))
    save('secondary', 6, list(range(5,21)))
    for n, i in enumerate(range(3, 19)): save(f'icon-{n+1:02d}', 13, [i], pad=2)
    save('heart', 13, [19], pad=2); save('sprout', 13, [20], pad=2)
