"""Icons whose small closed parts fill in at Bold (audit 2026-12-22): leaves, petals, drops, blades and stars too
small to keep an inside are drawn solid in every weight (data-solid="true"); the bitcoin sign on tag-bitcoin is drawn
larger. (Small r=36 globes were tried with an open meridian: they read as crosshairs, so they stay as drawn.)
"""
import os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from draw import ROOT
import build

ICONS = os.path.join(ROOT, 'icons')


def edit(name, fn):
    path = os.path.join(ICONS, name + '.svg')
    src = open(path).read()
    new = fn(src)
    if new == src:
        print(f'{name}: nothing to change')
        return
    open(path, 'w').write(new)


def line_group(src):
    m = re.search(r'(<g data-role="line"[^>]*>)(.*?)(</g>)', src, re.S)
    return m


def solid(keep=lambda d: False):
    """Mark every closed path in the line group solid, except those keep() says stay outlined."""
    def fn(src):
        m = line_group(src)
        body = re.sub(r'<path d="([^"]+?Z)"/>',
                      lambda p: p.group(0) if keep(p.group(1)) else f'<path data-solid="true" d="{p.group(1)}"/>',
                      m.group(2))
        return src[:m.start(2)] + body + src[m.end(2):]
    return fn


def small(d, most=72):
    x0, y0, x1, y1 = build.to_path([d]).bounds
    return x1 - x0 <= most and y1 - y0 <= most


def tag_bitcoin(src):
    old = ('<path d="M128 120 H146 A12 12 0 0 1 146 144 H128 M146 144 H150 A12 12 0 0 1 150 168 H128 V120"/>\n'
           '    <path d="M140 110 L140 120"/>\n    <path d="M140 168 L140 178"/>')
    new = ('<path d="M124 108 H148 A18 18 0 0 1 148 144 H124 M148 144 H152 A18 18 0 0 1 152 180 H124 V108"/>\n'
           '    <path d="M140 96 L140 108"/>\n    <path d="M140 180 L140 192"/>')
    assert old in src
    return src.replace(old, new)


if __name__ == '__main__':
    for n in ('laurel-wreath', 'walmart-logo', 'list-star', 'grains', 'wheat', 'windmill', 'windmill-slash'):
        edit(n, solid())
    edit('car-wash', solid(keep=lambda d: d.startswith('M68 144')))  # the car body stays outlined
    edit('pliers', solid())
    edit('tag-bitcoin', tag_bitcoin)
    # Drawn-in bolts, fan blades, leaves, small triangles, stars and hearts that close up at Regular: only the
    # small closed parts (72 units or less) turn solid; bodies and frames stay outlined.
    for n in ('car-electric', 'laptop-charging', 'truck-electric', 'order-market', 'car-fan', 'car-fan-auto',
              'fan-slash', 'propeller-slash', 'power-leaf', 'list-triangles-rtl', 'direction-arrows',
              'smiley-star-eyes', 'wind-turbine', 'hand-finger-heart', 'peach', 'pear'):
        edit(n, solid(keep=lambda d: not small(d)))
    print('done')
