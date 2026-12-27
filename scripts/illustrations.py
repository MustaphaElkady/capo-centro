#!/usr/bin/env python3
"""Generate the illustrated placeholder set for Capo Centro.

Every image is a flat vector illustration drawn from the site palette. No
photographs, no identifiable people, no real-place claims: these are stand-ins
so a demo page never shows stock photography presented as the owner's own trip.
"""
import pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'photos'
OUT.mkdir(parents=True, exist_ok=True)

W, H = 1600, 1000

PINE_950 = '#04211F'
PINE_900 = '#06302D'
PINE_800 = '#0B3B37'
PINE_700 = '#0F4C46'
PINE_600 = '#1A6A61'
PINE_500 = '#2C8478'
PINE_400 = '#4E9C90'
PINE_200 = '#B9DAD5'
PINE_100 = '#DCEDE9'
SUN_700 = '#B14A28'
SUN_500 = '#D2603A'
SUN_300 = '#E8946F'
SUN_100 = '#F7E1D5'
PAPER = '#FBF8F3'
CREAM = '#F7F3EA'
SAND_100 = '#F4EDE0'
SAND_200 = '#E9DCC6'
SAND_300 = '#D6C4A5'


def wrap(defs, body):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
        f'role="img" preserveAspectRatio="xMidYMid slice">'
        f'<defs>{defs}</defs>{body}</svg>'
    )


def lin(gid, stops, x1=0, y1=0, x2=0, y2=1):
    s = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
    return f'<linearGradient id="{gid}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">{s}</linearGradient>'


def palm(x, y, scale=1.0, color=PINE_800):
    trunk = (f'<path d="M{x} {y} q {-14*scale} {-90*scale} {6*scale} {-190*scale}" stroke="{color}" '
             f'stroke-width="{12*scale}" fill="none" stroke-linecap="round"/>')
    leaves = ''
    top_x, top_y = x + 6 * scale, y - 190 * scale
    for dx, dy in ((-95, -18), (-70, -62), (-20, -80), (45, -70), (85, -25), (60, 22), (-55, 26)):
        leaves += (f'<path d="M{top_x} {top_y} q {dx*scale*0.55} {dy*scale*0.7} {dx*scale} {dy*scale}" '
                   f'stroke="{color}" stroke-width="{9*scale}" fill="none" stroke-linecap="round"/>')
    return trunk + leaves


def fish(x, y, s=1.0, color=SUN_300):
    return (f'<g transform="translate({x} {y}) scale({s})">'
            f'<ellipse cx="0" cy="0" rx="26" ry="13" fill="{color}"/>'
            f'<path d="M-24 0 L-44 -13 L-44 13 Z" fill="{color}"/>'
            f'<circle cx="12" cy="-3" r="2.6" fill="{PINE_950}"/></g>')


def stars(n=60):
    import random
    random.seed(7)
    out = ''
    for _ in range(n):
        x = random.randint(0, W)
        y = random.randint(0, int(H * 0.55))
        r = random.choice([1.6, 2.2, 2.8])
        out += f'<circle cx="{x}" cy="{y}" r="{r}" fill="{CREAM}" opacity="{random.choice([0.35,0.55,0.8])}"/>'
    return out


# ---------------------------------------------------------------- trip scenes

def reef():
    defs = (lin('w', [(0, PINE_800), (0.55, PINE_600), (1, PINE_500)]) +
            lin('ray', [(0, CREAM), (1, PINE_500)], 0, 0, 0, 1))
    b = f'<rect width="{W}" height="{H}" fill="url(#w)"/>'
    for i, x in enumerate((180, 520, 900, 1240)):
        b += (f'<polygon points="{x},0 {x+120},0 {x+300},{H} {x+60},{H}" fill="url(#ray)" '
              f'opacity="{0.07 + i*0.01}"/>')
    b += f'<path d="M0 {H} L0 800 q 200 -60 400 -10 q 220 55 430 -5 q 250 -70 500 10 q 140 45 270 25 L{W} {H} Z" fill="{SAND_300}" opacity="0.75"/>'
    # corals
    b += f'<path d="M300 830 q 10 -90 -20 -140 M300 830 q 40 -70 70 -110 M300 830 q -60 -50 -95 -70" stroke="{SUN_500}" stroke-width="16" fill="none" stroke-linecap="round"/>'
    b += f'<circle cx="980" cy="800" r="86" fill="{SUN_300}" opacity="0.85"/><circle cx="960" cy="780" r="14" fill="{SAND_200}" opacity="0.7"/><circle cx="1010" cy="820" r="10" fill="{SAND_200}" opacity="0.7"/>'
    b += f'<path d="M1200 850 q -30 -100 10 -170 q 40 70 10 170 Z" fill="{PINE_200}" opacity="0.9"/>'
    b += fish(620, 430, 1.2) + fish(700, 500, 0.9) + fish(1180, 380, 1.0) + fish(460, 600, 0.8)
    for cx, cy, r in ((860, 300, 9), (900, 240, 6), (940, 320, 5), (300, 240, 7)):
        b += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{CREAM}" opacity="0.35"/>'
    return wrap(defs, b)


def snorkel():
    defs = (lin('sky', [(0, PINE_100), (1, CREAM)]) +
            lin('sea', [(0, PINE_400), (1, PINE_600)]) +
            lin('floor', [(0, SAND_200), (1, SAND_300)]))
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="1280" cy="180" r="86" fill="{SUN_300}"/>'
    b += f'<rect y="300" width="{W}" height="{H-300}" fill="url(#sea)"/>'
    b += f'<path d="M0 300 q 200 22 400 0 q 200 -22 400 0 q 200 22 400 0 q 200 -22 400 0 L{W} 320 L0 320 Z" fill="{CREAM}" opacity="0.5"/>'
    b += f'<path d="M0 {H} L0 760 q 260 -70 520 10 q 260 80 520 -10 q 280 -90 560 20 L{W} {H} Z" fill="url(#floor)" opacity="0.9"/>'
    for i in range(5):
        y = 380 + i * 70
        b += f'<path d="M0 {y} q 200 14 400 0 q 200 -14 400 0 q 200 14 400 0 q 200 -14 400 0" stroke="{CREAM}" stroke-width="3" fill="none" opacity="0.18"/>'
    b += f'<path d="M400 800 q 20 -70 -10 -110 M400 800 q 50 -50 80 -80 M400 800 q -50 -40 -80 -60" stroke="{SUN_300}" stroke-width="14" fill="none" stroke-linecap="round"/>'
    b += f'<circle cx="1080" cy="820" r="60" fill="{SUN_500}" opacity="0.8"/>'
    b += fish(700, 560, 1.0, CREAM) + fish(820, 620, 0.8, CREAM) + fish(980, 520, 0.9, SUN_100)
    return wrap(defs, b)


def dune_sunset():
    defs = lin('sky', [(0, SUN_100), (0.5, SUN_300), (1, SUN_500)])
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="800" cy="560" r="150" fill="{CREAM}" opacity="0.9"/>'
    b += f'<path d="M0 640 q 300 -90 620 -20 q 320 70 620 -30 q 200 -70 360 -10 L{W} {H} L0 {H} Z" fill="{SAND_300}"/>'
    b += f'<path d="M0 760 q 340 -80 700 -10 q 330 65 640 -25 q 160 -45 260 -5 L{W} {H} L0 {H} Z" fill="{SUN_700}" opacity="0.55"/>'
    b += f'<path d="M0 880 q 420 -60 820 -5 q 400 55 780 -15 L{W} {H} L0 {H} Z" fill="{PINE_900}" opacity="0.75"/>'
    b += palm(230, 900, 0.9, PINE_950)
    return wrap(defs, b)


def desert_camp():
    defs = (lin('night', [(0, PINE_950), (1, PINE_800)]) +
            '<radialGradient id="glow"><stop offset="0" stop-color="#F7E1D5" stop-opacity="0.55"/>'
            '<stop offset="1" stop-color="#F7E1D5" stop-opacity="0"/></radialGradient>')
    b = f'<rect width="{W}" height="{H}" fill="url(#night)"/>'
    b += stars(90)
    b += f'<circle cx="1260" cy="200" r="70" fill="{CREAM}" opacity="0.92"/><circle cx="1232" cy="188" r="70" fill="{PINE_950}"/>'
    b += f'<path d="M0 700 q 320 -100 700 -20 q 360 75 700 -30 q 120 -35 200 -5 L{W} {H} L0 {H} Z" fill="{PINE_900}"/>'
    b += f'<path d="M0 840 q 380 -70 780 -10 q 380 60 820 -20 L{W} {H} L0 {H} Z" fill="{PINE_950}"/>'
    for cx, s in ((520, 1.0), (860, 0.72), (1080, 0.55)):
        b += f'<ellipse cx="{cx}" cy="{770 - 40*s}" rx="{230*s}" ry="{90*s}" fill="url(#glow)"/>'
        b += (f'<path d="M{cx-120*s} {780} L{cx} {780-150*s} L{cx+120*s} {780} Z" fill="{SAND_200}"/>'
              f'<path d="M{cx} {780-150*s} L{cx} {780}" stroke="{SUN_500}" stroke-width="{4*s}" opacity="0.6"/>')
    return wrap(defs, b)


def temple():
    defs = (lin('sky', [(0, PINE_100), (0.6, CREAM), (1, SAND_200)]) +
            lin('stone', [(0, SAND_100), (1, SAND_300)], 0, 0, 1, 0))
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="300" cy="200" r="70" fill="{SUN_300}" opacity="0.85"/>'
    b += f'<rect y="800" width="{W}" height="200" fill="{SAND_300}"/>'
    b += f'<rect x="180" y="230" width="1240" height="60" fill="{SAND_200}"/>'
    for i, x in enumerate((240, 470, 700, 930, 1160)):
        shade = SAND_100 if i % 2 == 0 else SAND_200
        b += (f'<rect x="{x}" y="290" width="120" height="520" fill="url(#stone)"/>'
              f'<rect x="{x-18}" y="272" width="156" height="30" fill="{SAND_200}"/>'
              f'<rect x="{x-14}" y="800" width="148" height="22" fill="{SAND_300}"/>')
        for k in range(4):
            b += f'<rect x="{x+34}" y="{380+k*90}" width="52" height="46" rx="6" fill="{shade}" opacity="0.85"/>'
    b += f'<path d="M0 230 L180 230 L180 800 L0 800 Z" fill="{SAND_200}" opacity="0.35"/>'
    return wrap(defs, b)


def felucca():
    defs = (lin('sky', [(0, SUN_100), (0.65, CREAM), (1, SAND_100)]) +
            lin('river', [(0, PINE_400), (1, PINE_600)]))
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="1120" cy="300" r="110" fill="{SUN_300}" opacity="0.8"/>'
    b += f'<path d="M0 560 q 260 -40 520 0 q 300 45 560 -5 q 300 -55 520 0 L{W} 620 L0 620 Z" fill="{SAND_300}" opacity="0.55"/>'
    b += f'<rect y="600" width="{W}" height="400" fill="url(#river)"/>'
    b += f'<path d="M0 600 q 400 20 800 0 q 400 -20 800 0 L{W} 640 L0 640 Z" fill="{PINE_200}" opacity="0.35"/>'
    # hull, mast, sail
    b += f'<path d="M560 760 q 240 60 480 0 l -60 70 q -180 40 -360 0 Z" fill="{PINE_900}"/>'
    b += f'<rect x="790" y="360" width="10" height="400" fill="{PINE_900}"/>'
    b += f'<path d="M795 380 L1030 720 L795 720 Z" fill="{CREAM}"/><path d="M795 420 L700 720 L795 720 Z" fill="{SAND_200}"/>'
    b += f'<path d="M600 900 q 200 18 400 0" stroke="{PINE_200}" stroke-width="4" fill="none" opacity="0.4"/>'
    b += palm(180, 660, 1.05, PINE_800) + palm(1370, 650, 0.95, PINE_800)
    return wrap(defs, b)


def marina():
    defs = (lin('sky', [(0, PINE_100), (1, CREAM)]) +
            lin('sea', [(0, PINE_400), (1, PINE_700)]))
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="220" cy="170" r="64" fill="{SUN_300}" opacity="0.7"/>'
    b += f'<rect y="520" width="{W}" height="480" fill="url(#sea)"/>'
    b += f'<rect y="470" width="{W}" height="60" fill="{SAND_300}"/>'
    for i, (x, s) in enumerate(((300, 1.0), (760, 1.25), (1180, 0.9))):
        b += (f'<path d="M{x-170*s} {700} q {170*s} {70*s} {340*s} 0 l {-30*s} {55*s} q {-140*s} {40*s} {-280*s} 0 Z" fill="{CREAM}"/>'
              f'<rect x="{x-4*s}" y="{700-330*s}" width="{8*s}" height="{330*s}" fill="{PINE_900}"/>'
              f'<path d="M{x-4*s} {380*s+700-330*s} l {-90*s} {250*s} l {90*s} 0 Z" fill="{SAND_200}" opacity="0.9"/>')
    for i in range(6):
        b += f'<path d="M0 {600+i*60} q 400 16 800 0 q 400 -16 800 0" stroke="{PINE_200}" stroke-width="3" fill="none" opacity="0.2"/>'
    return wrap(defs, b)


def beach():
    defs = (lin('sky', [(0, PINE_100), (1, CREAM)]) +
            lin('sea', [(0, PINE_400), (1, PINE_500)]) +
            lin('sand', [(0, SAND_200), (1, SAND_300)]))
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="1300" cy="200" r="92" fill="{SUN_300}" opacity="0.8"/>'
    b += f'<rect y="430" width="{W}" height="260" fill="url(#sea)"/>'
    b += f'<path d="M0 690 q 400 -50 800 -10 q 400 40 800 -20 L{W} {H} L0 {H} Z" fill="url(#sand)"/>'
    b += f'<path d="M0 700 q 400 -44 800 -6 q 400 38 800 -18" stroke="{CREAM}" stroke-width="14" fill="none" opacity="0.75"/>'
    # umbrella
    b += f'<rect x="596" y="600" width="10" height="200" fill="{PINE_900}"/>'
    b += f'<path d="M600 600 a 190 190 0 0 1 380 0 Z" fill="{SUN_500}"/>'
    b += f'<path d="M600 600 a 190 190 0 0 1 380 0" fill="none" stroke="{CREAM}" stroke-width="10" opacity="0.6"/>'
    for dx in (-120, -40, 40, 120):
        b += f'<path d="M{600+190+dx} 600 l {-dx*0.4} -150" stroke="{CREAM}" stroke-width="6" opacity="0.5"/>'
    b += f'<rect x="470" y="780" width="170" height="26" rx="12" fill="{CREAM}"/><rect x="470" y="806" width="12" height="34" fill="{SAND_300}"/><rect x="628" y="806" width="12" height="34" fill="{SAND_300}"/>'
    b += palm(220, 830, 1.15, PINE_800)
    return wrap(defs, b)


def bazaar():
    defs = (lin('bg', [(0, PINE_900), (1, PINE_950)]) +
            '<radialGradient id="lamp"><stop offset="0" stop-color="#F7E1D5" stop-opacity="0.75"/>'
            '<stop offset="1" stop-color="#F7E1D5" stop-opacity="0"/></radialGradient>')
    b = f'<rect width="{W}" height="{H}" fill="url(#bg)"/>'
    for i, x in enumerate((120, 560, 1000)):
        b += f'<path d="M{x} 820 L{x} 420 a 180 180 0 0 1 360 0 L{x+360} 820 Z" fill="{SAND_200}" opacity="{0.95 - i*0.12}"/>'
        b += f'<path d="M{x+40} 820 L{x+40} 430 a 140 140 0 0 1 280 0 L{x+320} 820 Z" fill="{PINE_800}"/>'
    b += f'<rect y="820" width="{W}" height="180" fill="{SAND_300}" opacity="0.85"/>'
    for x, y in ((330, 300), (760, 250), (1180, 320), (980, 420)):
        b += f'<circle cx="{x}" cy="{y}" r="90" fill="url(#lamp)"/>'
        b += f'<line x1="{x}" y1="{y-140}" x2="{x}" y2="{y-30}" stroke="{SAND_200}" stroke-width="4"/>'
        b += f'<path d="M{x-26} {y-30} h 52 l 12 54 h -76 Z" fill="{SUN_300}"/>'
    return wrap(defs, b)


def mountains():
    defs = (lin('sky', [(0, SUN_100), (0.55, SUN_300), (1, SUN_500)]) +
            lin('mist', [(0, CREAM), (1, SUN_500)]))
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="1060" cy="420" r="120" fill="{CREAM}" opacity="0.85"/>'
    b += f'<path d="M0 620 L260 330 L520 620 Z" fill="{PINE_700}" opacity="0.55"/>'
    b += f'<path d="M380 640 L720 280 L1060 640 Z" fill="{PINE_800}" opacity="0.7"/>'
    b += f'<path d="M880 660 L1220 380 L1560 660 Z" fill="{PINE_800}" opacity="0.55"/>'
    b += f'<path d="M0 660 q 400 -60 800 -10 q 400 50 800 -20 L{W} {H} L0 {H} Z" fill="{PINE_900}" opacity="0.85"/>'
    b += f'<rect y="600" width="{W}" height="90" fill="url(#mist)" opacity="0.25"/>'
    return wrap(defs, b)


# --------------------------------------------------------------- hotel scenes

def hotel_room():
    defs = lin('wall', [(0, CREAM), (1, SAND_100)])
    b = f'<rect width="{W}" height="{H}" fill="url(#wall)"/>'
    b += f'<rect y="760" width="{W}" height="240" fill="{SAND_300}"/>'
    b += f'<rect x="980" y="180" width="440" height="380" rx="14" fill="{PINE_400}"/>'
    b += f'<rect x="980" y="180" width="440" height="200" rx="14" fill="{PINE_200}" opacity="0.85"/>'
    b += f'<rect x="980" y="180" width="440" height="380" rx="14" fill="none" stroke="{SAND_300}" stroke-width="14"/>'
    b += f'<rect x="960" y="150" width="20" height="440" fill="{SAND_200}"/><rect x="1420" y="150" width="20" height="440" fill="{SAND_200}"/>'
    b += f'<rect x="200" y="470" width="640" height="120" rx="18" fill="{SAND_200}"/>'
    b += f'<rect x="230" y="560" width="580" height="140" rx="20" fill="{CREAM}"/>'
    b += f'<rect x="250" y="500" width="200" height="80" rx="16" fill="{PAPER}"/><rect x="470" y="500" width="200" height="80" rx="16" fill="{PAPER}"/>'
    b += f'<rect x="230" y="690" width="580" height="70" rx="14" fill="{SUN_100}"/>'
    b += f'<rect x="880" y="600" width="80" height="90" rx="10" fill="{SAND_300}"/>'
    b += f'<circle cx="920" cy="570" r="34" fill="{SUN_300}"/><rect x="914" y="596" width="12" height="30" fill="{SAND_300}"/>'
    return wrap(defs, b)


def hotel_pool():
    defs = (lin('sky', [(0, PINE_100), (1, CREAM)]) +
            lin('pool', [(0, PINE_500), (1, PINE_700)]))
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="1350" cy="160" r="76" fill="{SUN_300}" opacity="0.75"/>'
    b += f'<rect y="520" width="{W}" height="480" fill="{SAND_200}"/>'
    b += f'<rect x="180" y="580" width="1240" height="330" rx="40" fill="url(#pool)"/>'
    b += f'<rect x="150" y="550" width="1300" height="40" rx="20" fill="{CREAM}"/>'
    for i in range(4):
        b += f'<path d="M220 {660+i*60} q 300 22 600 0 q 300 -22 560 0" stroke="{CREAM}" stroke-width="6" fill="none" opacity="0.35"/>'
    for x in (240, 880):
        b += (f'<rect x="{x}" y="486" width="210" height="30" rx="15" fill="{CREAM}"/>'
              f'<rect x="{x+14}" y="440" width="182" height="46" rx="16" fill="{SUN_100}"/>'
              f'<rect x="{x+16}" y="516" width="14" height="34" fill="{SAND_300}"/>'
              f'<rect x="{x+180}" y="516" width="14" height="34" fill="{SAND_300}"/>')
    b += palm(1400, 560, 1.1, PINE_700) + palm(120, 560, 0.9, PINE_700)
    return wrap(defs, b)


def hotel_lobby():
    defs = (lin('bg', [(0, CREAM), (1, SAND_100)]) +
            '<radialGradient id="pend"><stop offset="0" stop-color="#F7E1D5" stop-opacity="0.8"/>'
            '<stop offset="1" stop-color="#F7E1D5" stop-opacity="0"/></radialGradient>')
    b = f'<rect width="{W}" height="{H}" fill="url(#bg)"/>'
    for i, x in enumerate((120, 560, 1000)):
        b += f'<path d="M{x} 800 L{x} 420 a 180 180 0 0 1 360 0 L{x+360} 800 Z" fill="{SAND_200}" opacity="{0.9-i*0.1}"/>'
    b += f'<rect y="800" width="{W}" height="200" fill="{SAND_300}"/>'
    for x in (420, 840, 1240):
        b += f'<circle cx="{x}" cy="260" r="80" fill="url(#pend)"/><line x1="{x}" y1="120" x2="{x}" y2="240" stroke="{SAND_300}" stroke-width="4"/><circle cx="{x}" cy="250" r="26" fill="{SUN_300}"/>'
    b += f'<rect x="260" y="690" width="520" height="110" rx="26" fill="{PINE_700}"/>'
    b += f'<rect x="240" y="650" width="120" height="130" rx="20" fill="{PINE_600}"/><rect x="680" y="650" width="120" height="130" rx="20" fill="{PINE_600}"/>'
    b += f'<rect x="980" y="720" width="220" height="90" rx="16" fill="{SAND_200}"/><rect x="1010" y="700" width="160" height="30" rx="12" fill="{CREAM}"/>'
    b += f'<path d="M1220 800 q 10 -120 0 -180" stroke="{PINE_600}" stroke-width="10" fill="none"/>'
    for dx, dy in ((-60, -40), (60, -40), (-40, -110), (50, -100), (0, -160)):
        b += f'<ellipse cx="{1220+dx}" cy="{620+dy}" rx="46" ry="20" fill="{PINE_500}" opacity="0.9"/>'
    return wrap(defs, b)


def hotel_breakfast():
    defs = (lin('bg', [(0, SAND_100), (1, SAND_200)]) +
            '<radialGradient id="lamp"><stop offset="0" stop-color="#F7E1D5" stop-opacity="0.55"/>'
            '<stop offset="1" stop-color="#F7E1D5" stop-opacity="0"/></radialGradient>')
    b = f'<rect width="{W}" height="{H}" fill="url(#bg)"/>'
    b += f'<circle cx="800" cy="120" r="260" fill="url(#lamp)"/>'
    b += f'<rect y="640" width="{W}" height="360" fill="{SAND_300}"/>'
    b += f'<ellipse cx="800" cy="664" rx="620" ry="96" fill="{SUN_700}" opacity="0.35"/>'
    b += f'<ellipse cx="800" cy="600" rx="620" ry="96" fill="{SAND_200}"/>'
    b += f'<ellipse cx="520" cy="600" rx="180" ry="66" fill="{PAPER}"/><ellipse cx="520" cy="590" rx="136" ry="46" fill="{SAND_100}"/>'
    b += f'<path d="M470 588 q 50 -46 100 0 q 50 46 100 0" stroke="{SUN_700}" stroke-width="14" fill="none" stroke-linecap="round"/>'
    b += f'<rect x="880" y="520" width="120" height="80" rx="12" fill="{PAPER}"/>'
    b += f'<ellipse cx="940" cy="520" rx="60" ry="18" fill="{SAND_100}"/>'
    b += f'<path d="M1000 540 q 50 0 50 30 q 0 30 -50 30" stroke="{PAPER}" stroke-width="14" fill="none"/>'
    b += f'<rect x="1090" y="470" width="90" height="130" rx="14" fill="{SUN_300}" opacity="0.85"/>'
    b += f'<rect x="1112" y="440" width="46" height="40" rx="8" fill="{SUN_100}"/>'
    b += f'<ellipse cx="760" cy="690" rx="90" ry="26" fill="{SAND_300}" opacity="0.6"/>'
    return wrap(defs, b)


def hotel_terrace():
    defs = (lin('sky', [(0, SUN_100), (0.6, CREAM), (1, PINE_100)]) +
            lin('sea', [(0, PINE_400), (1, PINE_600)]))
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="1220" cy="260" r="96" fill="{SUN_300}" opacity="0.75"/>'
    b += f'<rect y="430" width="{W}" height="230" fill="url(#sea)"/>'
    b += f'<rect y="640" width="{W}" height="360" fill="{SAND_200}"/>'
    b += f'<rect y="600" width="{W}" height="26" fill="{CREAM}"/>'
    for x in range(60, W, 150):
        b += f'<rect x="{x}" y="620" width="14" height="120" fill="{CREAM}"/>'
    b += f'<rect y="730" width="{W}" height="18" fill="{CREAM}"/>'
    for x in (420, 900):
        b += (f'<rect x="{x}" y="740" width="150" height="18" rx="8" fill="{PINE_700}"/>'
              f'<rect x="{x+6}" y="758" width="14" height="70" fill="{PINE_700}"/>'
              f'<rect x="{x+130}" y="758" width="14" height="70" fill="{PINE_700}"/>'
              f'<rect x="{x-6}" y="700" width="18" height="60" rx="8" fill="{PINE_700}"/>')
    b += f'<rect x="700" y="770" width="170" height="16" rx="8" fill="{SAND_300}"/><rect x="770" y="786" width="16" height="60" fill="{SAND_300}"/>'
    b += f'<circle cx="785" cy="756" r="26" fill="{SUN_300}"/>'
    return wrap(defs, b)


def hotel_exterior():
    defs = (lin('sky', [(0, PINE_100), (1, CREAM)]) +
            lin('facade', [(0, CREAM), (1, SAND_200)]))
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<circle cx="260" cy="180" r="70" fill="{SUN_300}" opacity="0.7"/>'
    b += f'<rect y="820" width="{W}" height="180" fill="{SAND_300}"/>'
    b += f'<rect x="420" y="220" width="760" height="600" rx="10" fill="url(#facade)"/>'
    b += f'<rect x="400" y="190" width="800" height="50" rx="10" fill="{SAND_300}"/>'
    for row in range(3):
        for col in range(5):
            b += (f'<rect x="{470+col*140}" y="{300+row*150}" width="96" height="100" rx="8" fill="{PINE_400}" opacity="0.9"/>'
                  f'<rect x="{470+col*140}" y="{300+row*150}" width="96" height="100" rx="8" fill="none" stroke="{SAND_300}" stroke-width="8"/>')
    b += f'<rect x="740" y="700" width="120" height="120" rx="10" fill="{PINE_800}"/>'
    b += f'<path d="M740 700 a 60 60 0 0 1 120 0" fill="none" stroke="{SAND_300}" stroke-width="10"/>'
    b += palm(300, 830, 1.1, PINE_700) + palm(1330, 830, 1.2, PINE_700)
    return wrap(defs, b)


def vehicle_car():
    defs = lin('sky', [(0, PINE_100), (1, CREAM)])
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<path d="M0 700 q 400 -50 800 -10 q 400 40 800 -20 L{W} {H} L0 {H} Z" fill="{SAND_200}"/>'
    b += f'<rect y="760" width="{W}" height="240" fill="{SAND_300}" opacity="0.65"/>'
    b += (f'<path d="M380 720 l 60 -140 q 20 -40 80 -40 l 480 0 q 60 0 90 40 l 70 140 Z" fill="{PINE_700}"/>'
          f'<path d="M470 700 l 50 -110 q 10 -22 44 -22 l 380 0 q 34 0 52 22 l 60 110 Z" fill="{PINE_200}"/>'
          f'<rect x="340" y="700" width="900" height="90" rx="24" fill="{PINE_800}"/>')
    for x in (520, 1080):
        b += (f'<circle cx="{x}" cy="790" r="62" fill="{PINE_950}"/>'
              f'<circle cx="{x}" cy="790" r="26" fill="{SAND_200}"/>')
    b += f'<rect x="1260" y="730" width="60" height="26" rx="10" fill="{SUN_300}"/>'
    b += palm(220, 800, 0.9, PINE_700)
    return wrap(defs, b)


def vehicle_van():
    defs = lin('sky', [(0, PINE_100), (1, CREAM)])
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<path d="M0 700 q 400 -50 800 -10 q 400 40 800 -20 L{W} {H} L0 {H} Z" fill="{SAND_200}"/>'
    b += (f'<path d="M300 720 l 30 -230 q 6 -50 60 -50 l 780 0 q 54 0 60 50 l 30 230 Z" fill="{CREAM}"/>'
          f'<rect x="330" y="500" width="300" height="110" rx="16" fill="{PINE_200}"/>'
          f'<rect x="660" y="500" width="260" height="110" rx="16" fill="{PINE_200}"/>'
          f'<rect x="950" y="500" width="200" height="200" rx="16" fill="{PINE_700}"/>'
          f'<rect x="290" y="700" width="960" height="80" rx="20" fill="{PINE_800}"/>'
          f'<rect x="290" y="620" width="960" height="20" fill="{SUN_300}"/>')
    for x in (470, 1090):
        b += (f'<circle cx="{x}" cy="780" r="58" fill="{PINE_950}"/>'
              f'<circle cx="{x}" cy="780" r="24" fill="{SAND_200}"/>')
    return wrap(defs, b)


def vehicle_bus():
    defs = lin('sky', [(0, PINE_100), (1, CREAM)])
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    b += f'<path d="M0 700 q 400 -50 800 -10 q 400 40 800 -20 L{W} {H} L0 {H} Z" fill="{SAND_200}"/>'
    b += (f'<rect x="220" y="380" width="1160" height="340" rx="40" fill="{CREAM}"/>'
          f'<rect x="220" y="380" width="1160" height="60" rx="30" fill="{PINE_700}"/>')
    for i in range(5):
        b += f'<rect x="{290+i*220}" y="470" width="170" height="120" rx="14" fill="{PINE_200}"/>'
    b += (f'<rect x="220" y="620" width="1160" height="40" fill="{SUN_300}"/>'
          f'<rect x="200" y="700" width="1200" height="70" rx="24" fill="{PINE_800}"/>')
    for x in (420, 1140):
        b += (f'<circle cx="{x}" cy="780" r="60" fill="{PINE_950}"/>'
              f'<circle cx="{x}" cy="780" r="24" fill="{SAND_200}"/>')
    return wrap(defs, b)


def og_card():
    w, h = 1200, 630
    defs = (lin('sky', [(0, SUN_100), (0.6, CREAM), (1, SAND_100)]) +
            lin('river', [(0, PINE_400), (1, PINE_600)]))
    b = f'<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    b += f'<circle cx="860" cy="180" r="90" fill="{SUN_300}" opacity="0.85"/>'
    b += f'<path d="M0 360 q 220 -34 440 0 q 240 38 440 -4 q 180 -30 320 0 L{w} 400 L0 400 Z" fill="{SAND_300}" opacity="0.6"/>'
    b += f'<rect y="386" width="{w}" height="{h-386}" fill="url(#river)"/>'
    b += f'<path d="M0 386 q 300 18 600 0 q 300 -18 600 0 L{w} 412 L0 412 Z" fill="{PINE_200}" opacity="0.4"/>'
    b += f'<path d="M430 500 q 180 44 360 0 l -44 52 q -136 30 -272 0 Z" fill="{PINE_900}"/>'
    b += f'<rect x="604" y="240" width="8" height="264" fill="{PINE_900}"/>'
    b += f'<path d="M608 252 L790 496 L608 496 Z" fill="{CREAM}"/><path d="M608 280 L530 496 L608 496 Z" fill="{SAND_200}"/>'
    b += f'<path d="M180 600 q 120 12 240 0" stroke="{PINE_200}" stroke-width="4" fill="none" opacity="0.35"/>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'preserveAspectRatio="xMidYMid slice"><defs>{defs}</defs>{b}</svg>')


SCENES = {
    'trip-reef': (reef, 'Illustration of a coral reef with fish'),
    'trip-snorkel': (snorkel, 'Illustration of a shallow lagoon above the reef'),
    'trip-dune-sunset': (dune_sunset, 'Illustration of desert dunes at sunset'),
    'trip-desert-camp': (desert_camp, 'Illustration of a desert camp under the stars'),
    'trip-temple': (temple, 'Illustration of an ancient temple colonnade'),
    'trip-felucca': (felucca, 'Illustration of a sailing boat on the river at sunset'),
    'trip-marina': (marina, 'Illustration of yachts moored in a marina'),
    'trip-beach': (beach, 'Illustration of a beach with an umbrella and palms'),
    'trip-bazaar': (bazaar, 'Illustration of a covered market alley with lanterns'),
    'trip-mountains': (mountains, 'Illustration of mountains at sunrise'),
    'hotel-room': (hotel_room, 'Illustration of a hotel room with a sea view'),
    'hotel-pool': (hotel_pool, 'Illustration of a hotel pool with sun loungers'),
    'hotel-lobby': (hotel_lobby, 'Illustration of a hotel lobby with arches'),
    'hotel-breakfast': (hotel_breakfast, 'Illustration of a breakfast table'),
    'hotel-terrace': (hotel_terrace, 'Illustration of a terrace looking over the sea'),
    'hotel-exterior': (hotel_exterior, 'Illustration of the hotel facade with palms'),
    'vehicle-car': (vehicle_car, 'Illustration of a private car transfer'),
    'vehicle-van': (vehicle_van, 'Illustration of a minivan transfer'),
    'vehicle-bus': (vehicle_bus, 'Illustration of a small coach transfer'),
    'og-card': (og_card, 'Capo Centro illustrated cover'),
}

if __name__ == '__main__':
    for name, (fn, caption) in SCENES.items():
        (OUT / f'{name}.svg').write_text(fn())
    print(f'wrote {len(SCENES)} illustrations to {OUT}')
