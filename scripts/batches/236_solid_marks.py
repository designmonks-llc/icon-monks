"""Small drawn-in modifiers that fill in: redraw them as solid marks (data-solid="true").

A lightning bolt, sparkle, star, pencil or push-pin drawn as an outline in the corner of a <base>-<modifier> icon is
too small to keep its inside open: it fills in at Regular and Bold and vanishes at 16 px. This replaces the outline
with a solid mark of the same size and place. The rest of the variant (the base as it was adjusted to make room)
stays as drawn. The mark's elements are the ones the variant adds to its base that sit in the bottom-right corner.

  python3 scripts/batches/236_solid_marks.py            # every lightning/sparkle/star/pencil/push-pin variant
  python3 scripts/batches/236_solid_marks.py name ...   # these variants
"""
import os, re, sys
import xml.etree.ElementTree as ET
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from draw import ROOT
import build

ICONS = os.path.join(ROOT, 'icons')
NS = '{http://www.w3.org/2000/svg}'
# Solid shapes, drawn in a 60-unit box; extra open strokes (the pin's needle) follow the same placement.
SHAPES = {
    'lightning': (['M200 158 L164 196 L186 196 L176 218 L212 180 L190 180 Z'], []),
    'sparkle': (['M188 158 C190 178 198 186 218 188 C198 190 190 198 188 218 C186 198 178 190 158 188 '
                 'C178 186 186 178 188 158 Z'], []),
    'star': (['M188 160 L197 180 L218 182 L202 196 L207 216 L188 205 L169 216 L174 196 L158 182 L179 180 Z'], []),
    'pencil': (['M160 216 L166 192 L196 162 L214 180 L184 210 Z'], []),
    'push-pin': (['M196 158 L218 180 L214 184 L210 180 L198 194 L200 204 L172 176 L182 178 L196 166 L192 162 Z'],
                 ['M180 196 L160 216']),
}
CORNER = 136  # a mark element lies wholly right of and below this line


def bounds(ds):
    return build.to_path(ds).bounds


def els(src):
    """(group role, element markup) for every drawing element, in order."""
    out = []
    for m in re.finditer(r'<g data-role="(\w+)"[^>]*>(.*?)</g>', src, re.S):
        for e in re.findall(r'<(?:path|circle|rect|line|polyline|polygon|ellipse)\b[^>]*/>', m.group(2)):
            out.append((m.group(1), e))
    return out


def element_d(markup):
    return build.element_d(ET.fromstring(markup.replace('<', '<', 1)))




def transform(d, s, tx, ty):
    """Scale by s and move by (tx, ty) a path of M, L, C and Z commands."""
    parts, toks, i = [], re.findall(r'[A-Za-z]|-?\d+\.?\d*', d), 0
    while i < len(toks):
        t = toks[i]
        if t.isalpha():
            parts.append(t)
            i += 1
            continue
        x, y = float(toks[i]), float(toks[i + 1])
        parts[-1] += ('' if parts[-1][-1].isalpha() else ' ') + f'{fmt(x * s + tx)} {fmt(y * s + ty)}'
        i += 2
    return ' '.join(parts)


def fmt(v):
    return str(int(round(v)))


def redo(name, mod):
    path = os.path.join(ICONS, name + '.svg')
    src = open(path).read()
    base_src = open(os.path.join(ICONS, name[:-len(mod) - 1] + '.svg')).read()
    base = {e for _, e in els(base_src)}
    mark = []
    for role, e in els(src):
        if e in base or role in ('slash', 'badge'):
            continue
        x0, y0, x1, y1 = bounds([element_d(e)])
        if x0 >= CORNER and y0 >= CORNER:
            mark.append((role, e, (x0, y0, x1, y1)))
    if not any(r == 'line' for r, _, _ in mark):
        return 'no corner mark found'
    xs0 = min(b[0] for _, _, b in mark if _ == 'line' or True); ys0 = min(b[1] for *_, b in mark)
    xs1 = max(b[2] for *_, b in mark); ys1 = max(b[3] for *_, b in mark)
    if xs1 - xs0 < 24 or ys1 - ys0 < 24 or xs1 - xs0 > 100 or ys1 - ys0 > 100:
        return f'mark box {xs1 - xs0:.0f}x{ys1 - ys0:.0f} out of range'
    # Same box as the outline's centrelines, so the mark stays where it was and inside the live area.
    bx0, by0, bx1, by1 = xs0, ys0, xs1, ys1
    solids, opens = SHAPES[mod]
    sx0, sy0, sx1, sy1 = bounds(solids + opens)
    s = min((bx1 - bx0) / (sx1 - sx0), (by1 - by0) / (sy1 - sy0))
    tx = (bx0 + bx1) / 2 - (sx0 + sx1) / 2 * s
    ty = (by0 + by1) / 2 - (sy0 + sy1) / 2 * s
    new = ''.join(f'    <path data-solid="true" d="{transform(d, s, tx, ty)}"/>\n' for d in solids)
    new += ''.join(f'    <path d="{transform(d, s, tx, ty)}"/>\n' for d in opens)
    for _, e, _ in mark:
        src = re.sub(r'\n[ \t]*' + re.escape(e), '', src, count=1)
    src = re.sub(r'(<g data-role="line"[^>]*>\n)', lambda m: m.group(1) + new, src, count=1)
    src = re.sub(r'\n  <g data-role="\w+"[^>]*>\s*</g>', '', src)  # drop groups the mark emptied
    if 'data-badge="custom"' not in src[:src.index('>')]:
        src = src.replace('<svg ', '<svg data-badge="custom" ', 1)
    open(path, 'w').write(src)
    return None


if __name__ == '__main__':
    names = sys.argv[1:] or sorted(n[:-4] for n in os.listdir(ICONS) if n.endswith('.svg'))
    done, skipped = 0, []
    for name in names:
        mod = next((m for m in SHAPES if name.endswith('-' + m)), None)
        if not mod or not os.path.exists(os.path.join(ICONS, name[:-len(mod) - 1] + '.svg')):
            continue
        if 'data-role="badge"' in open(os.path.join(ICONS, name + '.svg')).read():
            continue  # a standard badge: 200_badges.py draws it
        why = redo(name, mod)
        if why:
            skipped.append(f'{name}: {why}')
        else:
            done += 1
    print(done, 'marks made solid;', len(skipped), 'left as drawn')
    print('\n'.join(skipped))
