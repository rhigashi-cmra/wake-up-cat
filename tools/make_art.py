"""Draws the first-draft SVG art. Replace any file in assets by hand instead of re-running this
(running it overwrites the drawings)."""
import os
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')
K='#1d1b2e'
def save(p,vb,body):
    open(os.path.join(A,p),'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{vb.split()[2]}" height="{vb.split()[3]}">\n{body}\n</svg>\n')
shut=lambda x:f'<path d="M{x-13} 72q13 13 26 0" fill="none"/>'
opn=lambda x:f'<ellipse cx="{x}" cy="74" rx="15" ry="13" fill="{K}"/><circle cx="{x+5}" cy="69" r="4" fill="#fff" stroke="none"/>'
brow=f'<path d="M30 58l30 12M106 58l-30 12"/><circle cx="50" cy="77" r="6" fill="{K}"/><circle cx="86" cy="77" r="6" fill="{K}"/>'
calm='<path d="M58 100q6 6 11-2q5 8 11 2" fill="none" stroke-width="3"/>'
frown='<path d="M52 106q17-14 34 0" fill="none" stroke-width="4"/>'
roar=f'<path d="M44 98Q69 88 94 98Q92 116 69 116Q46 116 44 98Z" fill="#c8143c" stroke-width="4"/><path d="M50 97l5 9 5-11zM78 95l5 11 5-9z" stroke-width="2"/>'
stand='<path d="M88 138l-14 26M112 146l-4 22M164 146l12 22M182 136l24 22" fill="none" stroke-width="9"/>'
run='<path d="M90 134l-38 18M100 144l-28 24M170 146l34 16M184 134l40 12" fill="none" stroke-width="9"/>'
def cat(eyes,mouth,legs=stand):
    return f'''<g stroke="{K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="#fff">
<path d="M182 104C200 92 194 62 212 44C226 34 238 48 232 64C226 86 214 108 194 122Z"/>
<path d="M200 73C203 60 206 50 212 44C226 34 238 48 232 64C230 72 227 79 223 86Z" fill="{K}"/>
{legs}
<path d="M76 100C100 86 160 86 188 100C206 116 196 146 166 150C130 156 96 154 82 140Z"/>
<path d="M98 143C130 150 168 146 188 128C184 142 176 148 166 150C140 154 112 153 98 143Z" fill="#d9d5ea" stroke="none"/>
<path d="M24 56L30 8L58 38Z"/><path d="M80 38L104 8L114 56Z"/><path d="M36 40l2-16 10 12zM92 36l9-12 3 18z" fill="#ff9db0" stroke="none"/>
<ellipse cx="69" cy="74" rx="56" ry="42"/>
{eyes}
<path d="M64 88h10l-5 6z" fill="#ff9db0" stroke-width="3"/>
{mouth}</g>'''
for n,b in {'asleep':cat(shut(48)+shut(88),calm),'hit-2':cat(shut(48)+opn(90),calm),'hit-3':cat(opn(46)+opn(90),calm),
 'mad':cat(brow,frown),'boss':cat(brow.replace('r="6"','r="7"'),roar),'run':cat(opn(46)+opn(90),calm,run)}.items(): save(f'cat/{n}.svg','0 0 246 178',b)
def z(x,y,s): return f'M{x} {y}h{s}l-{s} {s}h{s}'
save('cat/zzz.svg','0 0 120 120',f'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="{z(12,86,20)}{z(38,48,28)}{z(74,10,36)}" stroke="#fff" stroke-width="16"/><path d="{z(12,86,20)}{z(38,48,28)}{z(74,10,36)}" stroke="{K}" stroke-width="8"/></g>')
F=lambda b:f'<g stroke="{K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">{b}</g>'
shine=lambda x,y,c:f'<circle cx="{x}" cy="{y}" r="7" fill="{c}" stroke="none"/>'
leaf='<path d="M50 24q12-18 30-10q-8 18-30 10z" fill="#2f9e4f"/>'
save('fruit/apple.svg','0 0 100 100',F('<path d="M50 28C30 14 10 28 12 54C14 78 32 96 50 88C68 96 86 78 88 54C90 28 70 14 50 28Z" fill="#e8304f"/><path d="M50 28q0-12-4-20" fill="none"/>'+leaf+shine(30,42,'#ffb3c0')))
save('fruit/orange.svg','0 0 100 100',F('<circle cx="50" cy="56" r="38" fill="#ff8a1f"/>'+leaf+shine(34,42,'#ffd3a3')))
save('fruit/watermelon.svg','0 0 100 100',F('<path d="M4 30A46 46 0 0 0 96 30Z" fill="#2f9e4f"/><path d="M14 30A36 36 0 0 0 86 30Z" fill="#ff4d6a" stroke="#d8f5c8"/><path d="M34 40v5M50 48v5M66 40v5" />'))
save('fruit/strawberry.svg','0 0 100 100',F('<path d="M50 24C20 16 8 36 18 58C26 76 40 90 50 94C60 90 74 76 82 58C92 36 80 16 50 24Z" fill="#ff3355"/><path d="M50 6l8 14 18-4-10 16-16-6-16 6-10-16 18 4z" fill="#2f9e4f"/><path d="M34 48v3M50 56v3M66 48v3M42 70v3M58 70v3" stroke="#ffe08a"/>'))
save('fruit/grapes.svg','0 0 100 100',F('<path d="M50 24V6" fill="none"/>'+leaf+''.join(f'<circle cx="{x}" cy="{y}" r="13" fill="#8a4fd3"/>' for x,y in[(26,36),(50,34),(74,36),(38,55),(62,55),(50,75)])+''.join(shine(x-4,y-4,'#cdb0f2').replace('r="7"','r="3"') for x,y in[(26,36),(50,34),(74,36),(38,55),(62,55),(50,75)])))
# Traced from the original pencil drawing (coordinates are the photo's pixels)
save('fruit/chicken-banana.svg','590 300 620 630',f'''<g stroke="{K}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M890 725L902 835M902 835L882 910M902 835L904 912M902 835L927 888M842 780L845 838M845 838L800 888M845 838L827 903M845 838L851 905" stroke="#e86f00"/>
<path d="M870 582C800 602 720 585 650 545C628 580 625 610 690 605C695 650 735 658 775 637C780 668 815 672 848 664Z" fill="#fff"/>
<path d="M935 588C1020 580 1105 530 1130 440C1180 465 1208 505 1172 535C1192 585 1145 612 1100 590C1090 640 1045 660 1012 640C1005 680 960 685 915 670Z" fill="#fff"/>
<path d="M820 325C900 350 950 420 950 510C950 660 880 790 760 835L610 806C780 805 862 700 860 580C858 490 830 425 775 378L685 357L735 322Z" fill="#ffd21f"/>
<path d="M820 325L775 378L685 357L735 322Z" fill="#6b4226"/><path d="M735 798L740 838L610 806Z" fill="#6b4226"/>
<path d="M882 462L925 462L886 524Z" fill="#ff8a1f" stroke-width="9"/></g>
<ellipse cx="841" cy="417" rx="13" ry="16" fill="{K}"/><ellipse cx="904" cy="423" rx="13" ry="16" fill="{K}"/>''')
sp='<path d="M100 26C116 4 136 18 130 42C152 26 176 40 160 64C190 62 200 88 172 98C196 114 186 138 160 130C170 158 146 170 130 150C134 184 128 212 118 212C108 212 112 180 104 160C96 178 98 196 90 196C82 196 84 172 80 154C60 176 34 160 48 134C16 142 6 114 34 100C8 88 16 58 46 66C32 38 58 22 76 44C78 24 90 14 100 26Z" fill="{0}"/><path d="M62 74q14-18 32-16" fill="none" stroke="{1}" stroke-width="10" stroke-linecap="round"/><circle cx="184" cy="34" r="9" fill="{0}"/><circle cx="18" cy="170" r="7" fill="{0}"/>'
for n,a,b in[('red','#e8304f','#ffb3c0'),('orange','#ff8a1f','#ffd3a3'),('purple','#8a4fd3','#cdb0f2'),('yellow','#ffd21f','#fff3b8')]: save(f'splat/{n}.svg','0 0 206 220',sp.format(a,b))
save('scene/hand.svg','0 0 160 140',f'<g stroke="{K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M42 150L34 78Q8 60 16 48Q28 42 42 56Q30 24 44 20Q56 20 62 46Q62 12 78 12Q92 12 92 46Q100 18 114 22Q126 28 114 62Q130 48 140 56Q146 70 122 96L116 150Z" fill="#c98a5e"/><path d="M36 112h84v40H40z" fill="#c8143c"/></g>')
save('scene/butterfly.svg','0 0 110 90',f'<g stroke="{K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M55 45C30-5-8 15 14 42C24 50 40 48 55 45C40 48 18 56 24 74C36 90 52 70 55 45C58 70 74 90 86 74C92 56 70 48 55 45C70 48 86 50 96 42C118 15 80-5 55 45Z" fill="#ff8a1f"/><path d="M55 34v28M55 34l-8-14M55 34l8-14" fill="none"/></g>')
save('scene/room.svg','0 0 1600 900',f'''<path fill="#35b0ab" d="M0 0h1600v640H0z"/><path fill="#2da19c" d="M0 0h100v640H0zM200 0h100v640H200zM400 0h100v640H400zM600 0h100v640H600zM800 0h100v640H800zM1000 0h100v640h-100zM1200 0h100v640h-100zM1400 0h100v640h-100z"/>
<path fill="#8a4b32" d="M0 640h1600v260H0z"/><path d="M0 700h1600M0 780h1600" stroke="#73392a" stroke-width="5"/><path fill="#fff" d="M0 616h1600v26H0z"/>
<path fill="#fff" d="M150 150h330v300H150z"/><path fill="#aee6ff" d="M172 172h286v256H172z"/><circle cx="380" cy="240" r="38" fill="#ffd23f"/><path d="M172 370q80-70 150-14t136-24v96H172z" fill="#56b85f"/><path d="M315 172v256M172 300h286" stroke="#fff" stroke-width="14"/><path fill="#fff" d="M130 446h370v22H130z"/>
<path d="M1370 640V360" stroke="{K}" stroke-width="13"/><path d="M1280 370l42-130h96l42 130z" fill="#ffd23f"/><ellipse cx="1370" cy="650" rx="64" ry="14" fill="{K}"/>
<ellipse cx="800" cy="740" rx="470" ry="92" fill="#c8143c"/><ellipse cx="800" cy="740" rx="405" ry="72" fill="#ff6b6b"/>''')
save('scene/outside.svg','0 0 1600 900','''<path fill="#8fdcff" d="M0 0h1600v900H0z"/><circle cx="250" cy="170" r="80" fill="#ffd23f"/><g fill="#fff"><path d="M420 250a40 40 0 0 1 70-40a55 55 0 0 1 100 10a35 35 0 0 1 10 70H430a25 25 0 0 1-10-40zM1190 180a40 40 0 0 1 70-40a55 55 0 0 1 100 10a35 35 0 0 1 10 70h-170a25 25 0 0 1-10-40z"/></g>
<path d="M0 560q400-150 800-30t800-60v430H0z" fill="#8bd077"/><path d="M800 440h300v240H800z" fill="#ffe9a3"/><path d="M765 450L950 300l185 150z" fill="#c8143c"/><path d="M845 540h85v140h-85z" fill="#1d1b2e"/><path d="M980 510h75v70h-75z" fill="#aee6ff" stroke="#fff" stroke-width="10"/>
<path d="M0 670q500-50 900 0t700-20v250H0z" fill="#56b85f"/><g fill="#fff"><circle cx="180" cy="800" r="11"/><circle cx="640" cy="850" r="11"/><circle cx="1240" cy="790" r="11"/><circle cx="860" cy="780" r="9"/><circle cx="420" cy="750" r="9"/></g>''')
