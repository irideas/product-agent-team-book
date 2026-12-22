"""Render the book's single illustrated lecture. Run from the repository root."""
from pathlib import Path
import hashlib, math, re, sys, tempfile
from fontTools.ttLib import TTFont as VariableFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor as C

font = Path(sys.argv[1])
if hashlib.sha256(font.read_bytes()).hexdigest() != 'a3041811a78c361b1de50f953c805e0244951c21c5bd412f7232ef0d899af0da':
    raise SystemExit('Expected Noto Sans SC 2.004 variable TTF')
tmp = tempfile.TemporaryDirectory()
cache = Path(tmp.name)
source = VariableFont(font)
for weight, key in [(440, 'body'), (680, 'strong')]:
    out = cache / f'Text{weight}.ttf'
    instance = instantiateVariableFont(source, {'wght':weight}, updateFontNames=False)
    for n in instance['name'].names:
        if n.nameID == 6:
            n.string = f'NotoSansSC-{weight}'.encode(n.getEncoding())
    instance.save(out)
    fm.registerFont(TTFont(key, str(out)))
book = Path('docs/index.md').read_text(encoding='utf8').splitlines()[0][2:]
md = Path('docs/talks/web.md').read_text(encoding='utf8')
pages = []
for group in re.split(r'^## ', md, flags=re.M)[1:]:
    head, *slides = re.split(r'^### ', group, flags=re.M)
    for slide in slides:
        title, layout, sub, lines, take, notes, links = slide.strip().split('\n\n', 6)
        number, title = title.split(' {#')[0].split('　', 1)
        assert int(number) == len(pages)+1 and f'pdf#page={int(number)}' in links
        pairs = re.findall(r'^- \*\*(.*?)\*\*　(.+)$', lines, flags=re.M)
        pages.append((head.split(' {#')[0], title, layout.split()[2], sub, pairs,
                      take.strip('*'), links.split('[正文 · ')[1].split(']')[0]))
W,H = 1120,630
pdf = Canvas('docs/public/team-development.pdf', pagesize=(W,H), invariant=1, pageCompression=1, lang="zh-CN")
pdf.setAuthor(''); pdf.setCreator('Book • Editorial'); pdf.setTitle(pages[0][1])
pdf.setSubject(book)
pdf.setKeywords('source-'+hashlib.sha256(md.encode()).hexdigest()+'-pages-'+str(len(pages)))
ink,blue,sky,ice,slate,white,gold,red = map(C,['#092950','#1059CB','#84C3FF','#ECF4FF','#38587C','#FFFFFF','#FFD055','#BE3732'])
rule = C('#C9DDF4')

def box(x,y,w,h,col=ice,r=0):
    pdf.setFillColor(col)
    pdf.roundRect(x,H-y-h,w,h,r,fill=1,stroke=0)

def line(points,col=blue,w=2,dash=False,tip=False):
    pdf.saveState()
    pdf.setStrokeColor(col); pdf.setLineWidth(w)
    if dash: pdf.setDash([6,5])
    p=pdf.beginPath(); p.moveTo(points[0][0],H-points[0][1])
    for x,y in points[1:]: p.lineTo(x,H-y)
    pdf.drawPath(p); pdf.restoreState()
    if tip:
        a,b=points[-2]
        t=math.atan2(y-b,x-a)
        for dt in (-0.56,0.56):
            line([(x-9*math.cos(t+dt),y-9*math.sin(t+dt)),(x,y)],col,w)

def disk(x,y,r,c):
    pdf.setFillColor(c);pdf.circle(x,H-y,r,fill=1,stroke=0)

def txt(x,y,s,size=23,col=ink,b=True,side='l',limit=994):
    key='strong' if b else 'body'
    for ch in s:
        if ord(ch) not in fm.getFont(key).face.charWidths: raise ValueError((i,ch))
    size=min(size,size*limit/max(1,fm.stringWidth(s,key,size)))
    if size<13.4: raise ValueError((i,s,size))
    pdf.setFont(key,size);pdf.setFillColor(col)
    {'l':pdf.drawString,'c':pdf.drawCentredString,'r':pdf.drawRightString}[side](x,H-y,s)

def center(x,y,s,sz=23,c=ink,w=960,b=True):
    txt(x,y,s,sz,c,b,'c',w)

def wrap(x,y,s,sz,w,c=slate):
    parts=['']
    for token in re.findall(r'[a-zA-Z0-9]+|.',s):
        if fm.stringWidth(parts[-1]+token,'body',sz)>w and token not in '，。':
            parts.append('')
        parts[-1]+=token
    assert len(parts)<=2,(i,s)
    for j,part in enumerate(parts):
        center(x,y+j*32,part.strip(),sz,c,w+14,False)

def node(x,y,w,h,pair,bg=ice):
    a,b=pair
    box(x,y,w,h,bg,13)
    center(x+w/2,y+h*.37,a,26,white if bg==blue else ink,w-22)
    wrap(x+w/2,y+h*.37+39,b,20,w-29,white if bg==blue else slate)

def cover():
    box(0,0,W,H,ink)
    txt(64,76,book,19,white)
    box(65,147,64,7,gold)
    txt(61,242,title,57,white,limit=745)
    txt(64,303,sub,28,sky,False)
    for j,(a,b) in enumerate(items):
        x=65+j*216
        txt(x,428,'0'+str(j+1)+'    '+a,20,gold)
        txt(x,474,b,23,white)
    for j in range(3):
        x,y=873+j*55,205+j*92
        pdf.setLineWidth(2);pdf.setStrokeColor(sky)
        pdf.circle(x,H-y,112,stroke=1)
        disk(x,y,11,[gold,white,sky][j])
        if j:line([(x-49,y-79),(x-6,y-12)],white,2,False,True)
    txt(65,578,take,21,white,False)

def plot():
    if kind in ('flow','loop','chain','roles'):
        if kind=='roles':
            a=[items[2],items[1],items[0]]
        else: a=items
        w=(994-(len(a)-1)*49)/len(a)
        for j,p in enumerate(a):
            x=63+j*(w+49)
            node(x,235,w,148,p,blue if j==0 else ice)
            if j:
                line([(x-44,307),(x-7,307)],blue,2,False,True)
        if kind=='roles':
            center(384,210,'担任  holds',18,blue);center(736,210,'承担  role',18,blue)
            center(560,433,'任职关系不能给出独立复核结论，也不能代替授权。',20,slate)
        elif kind=='loop':
            line([(913,389),(913,431),(211,431),(211,389)],blue,2,True,True)
            box(422,410,276,35,white);center(560,436,'结果改变原有判断',19,blue)
        else:
            center(560,430,'箭头表示后一项工作需要前面的依据',18,slate)
    elif kind=='revisions':
        # Keep evaluation, build evidence and release authority separate.
        for j,(a,b) in enumerate(items):
            x=62+j*254
            box(x,241,234,134,[ice,ice,C('#E1F5F2'),C('#FFF1D6')][j],10)
            center(x+117,284,a,24,[blue,blue,C('#08766A'),C('#924300')][j],212)
            wrap(x+117,324,b,19,209)
        for x,w,label in [(62,488,'同一 PR 内的两次提交'),(570,234,'测试记录'),(824,234,'上线决定')]:
            center(x+w/2,212,label,20,ink,w-8)
            line([(x,229),(x,222),(x+w,222),(x+w,229)],slate,1.5)
        line([(179,385),(179,402),(433,402),(433,385)],blue,2,False,True)
        center(306,437,'追加提交',18,blue)
        line([(465,385),(465,402),(687,402),(687,385)],slate,2,True,True)
        center(583,437,'构建自 B',18,slate)
        center(941,425,'需另有授权',19,C('#924300'))
    elif kind=='state':
        node(64,239,280,146,items[0],blue)
        line([(345,311),(398,311),(398,234),(444,234)],blue,2,False,True)
        line([(398,311),(398,369),(444,369)],blue,2,False,True)
        for j,(a,b) in enumerate(items[1:]):
            y=234+135*j
            box(452,y-53,356,106,ice,10)
            center(630,y-8,a,22,blue)
            center(630,y+28,b,19,ink,335,False)
            line([(808,y),(854,y),(854,304),(885,304)],blue,2,False,True)
        box(893,248,165,111,ink,10)
        center(975,293,'及时阻断',22,white)
        center(975,329,'核下游实效',18,white)
        center(560,459,'箭头表示保护路径。任一路径失效或未知，暂停依赖它的动作并核查在途项。',18,red)
    elif kind=='fork':
        node(63,240,334,156,items[0],blue)
        line([(397,317),(477,317),(477,243),(556,243)],blue,2.5,False,True)
        line([(477,317),(477,392),(556,392)],blue,2.5,False,True)
        disk(477,317,7,gold)
        for j,p in enumerate(items[1:]):
            y=181+j*149
            box(567,y,491,124,ice,14)
            txt(590,y+44,p[0],24,blue,limit=448)
            txt(590,y+88,p[1],21,ink,False,limit=448)
        txt(66,439,'两条分支分别判断',17,slate)
    elif kind in ('bands','matrix','levels'):
        dy=57 if kind=='levels' else 85
        for j,(a,b) in enumerate(items):
            y=204+j*dy if dy==85 else 185+j*dy
            if kind=='matrix':
                box(63,y,318,dy-10,ink if j==0 else blue,8)
                box(390,y,668,dy-10,ice,8)
                txt(85,y+47,a,23,white,limit=272)
                txt(418,y+47,b,24,ink,False,limit=610)
            elif kind=='levels':
                box(63,y,105+j*31,48,blue if j<4 else ink,6)
                txt(83,y+33,a,23,white)
                txt(340,y+33,b,22,ink,j==4)
                line([(340,y+49),(1057,y+49)],rule,1)
            else:
                disk(86,y+28,21,ice);center(86,y+35,str(j+1),18,blue)
                txt(130,y+36,a,24,blue,limit=260)
                txt(431,y+36,b,23,ink,False,limit=623)
                line([(65,y+66),(1056,y+66)],rule,1)
    elif kind=='timeline':
        line([(85,302),(1040,302)],blue,2.6,False,True)
        for j,(a,b) in enumerate(items):
            x=212+j*346
            disk(x,302,13,blue);disk(x,302,6,gold if j==1 else white)
            center(x,259,a,28,blue,310)
            wrap(x,360,b,23,292)
    elif kind=='ratio':
        for j in range(10):
            disk(99+66*j,265,25,blue if j<6 else rule)
            center(99+66*j,272,str(j+1),17,white if j<6 else slate)
        line([(756,199),(756,408)],sky,2,True)
        center(908,285,'?',67,blue)
        for j,(a,b) in enumerate(items):
            x=[264,594,908][j]
            center(x,364,a,24,ink);center(x,405,b,21,slate,251,False)
        center(374,214,'本次观察到的十人',19,blue)
    elif kind=='owner':
        for j,(a,b) in enumerate(items[:2]):
            x=63+j*624
            box(x,188,370,163,ice,10)
            center(x+185,230,a,26,blue)
            center(x+185,275,['Human Owner 与受任的 Delegate','Chief 统筹，Worker 承担专业工作'][j],20,ink,335)
            center(x+185,318,b,18,slate,346,False)
            line([(x+185,399),(x+185,356)],slate,2,True,True)
        center(560,228,'用途与约束',17,slate);line([(444,244),(676,244)],blue,2,False,True)
        center(560,324,'专业异议',17,slate);line([(676,289),(444,289)],slate,2,True,True)
        box(63,401,994,57,ink,10)
        center(560,439,'共同结果    /    '+items[2][1],22,white)
    elif kind=='correction':
        for j, (lane, subtitle) in enumerate(items[:3]):
            x=192+298*j
            box(x,178,266,254,ice,8)
            center(x+133,209,lane,23,blue)
            center(x+133,266,subtitle,20,ink)
            box(x+8,311,250,106,C('#FFF1DC'),8)
            a,b=items[j+3]
            center(x+133,352,a,21,ink)
            center(x+133,391,b,19,ink,236,False)
            if j<2:
                for y in (258,364):
                    line([(x+252,y),(x+294,y)],blue,2,False,True)
        txt(64,266,'按约工作',20,ink)
        txt(64,367,'发现错误',20,red)
        center(560,467,'每列是一方的职责。沿箭头从左到右读交接，发现错扣时先止损。',18,slate)
    elif kind=='mandate':
        for j,(a,b) in enumerate(items):
            x=62+j*267
            box(x,235,204,110,[ice,blue,C('#FFF1DC'),ice][j],9)
            center(x+102,278,a,22,white if j==1 else ink)
            center(x+102,318,b,18,white if j==1 else slate,194,False)
        for j,label in enumerate(['许可生效','保护失效','许可终止']):
            x=266+j*267
            center(x+31,210,label,18,slate)
            line([(x+4,283),(x+58,283)],ink,2,False,True)
        line([(698,346),(698,389),(431,389),(431,349)],blue,2,True,True)
        center(564,417,'确认保护与恢复许可，才可返回',18,blue)
        center(560,462,'实线表示一种可能的经过。许可也可直接终止。虚线表示有条件恢复。',18,slate)
    elif kind=='cycle':
        for j,(a,b) in enumerate(items):
            row,col=divmod(j,3)
            x=128+308*(col if row!=1 else 2-col);y=186+90*row
            box(x,y,247,71,blue if col==0 else ice,9)
            center(x+123,y+30,'0'+str(j+1)+'   '+a,21,white if col==0 else ink)
            center(x+123,y+56,b,17,white if col==0 else slate)
            if col<2:
                x1=x+252 if row!=1 else x-5
                line([(x1,y+36),(x1+(50 if row!=1 else -50),y+36)],blue,2,False,True)
            elif row<2:
                line([(x+124,y+72),(x+124,y+90)],blue,2,False,True)
        line([(128,312),(87,312),(87,173),(560,173),(560,184)],slate,1.6,True,True)
        line([(991,401),(1035,401),(1035,161),(210,161),(210,184)],slate,1.6,True,True)
        center(560,471,'按编号顺读，依据失效时回到产生它的工作。',17,slate)
    elif kind=='org':
        for j,(a,b) in enumerate(items):
            y=218+j*87
            txt(65,y+6,a,21,ink,limit=138)
            labels=[('D1','B1 / B2','C1'),('D1','C1','C2 / C3'),('D1','B2 / B3','B1')][j]
            for k,s in enumerate(labels):
                x=268+190*k
                box(x-57,y-23,114,46,blue if k==0 else ice,7)
                center(x,y+7,s,18,white if k==0 else ink)
                if k:line([(x-128,y),(x-63,y)],blue,2,j!=1 and k==2,True)
            if j!=1: line([(268,y-24),(268,y-37),(648,y-37),(648,y-24)],blue,1.7,False,True)
            txt(735,y+7,b,18,slate,False,limit=324)
        center(560,466,'实线  委派工作       虚线  原件交给 Chief，必要时经 D1 转送',17,slate)
    elif kind=='clock':
        x=98;w=76
        for j,(a,b) in enumerate(items):
            n=int(b.split()[0])
            box(x,261,n*w,74,[ink,blue,C('#347CD8'),ink][j])
            deadline = 98 + 8*w
            label_start = deadline if x < deadline < x+n*w else x
            center((label_start+x+n*w)/2,306,a,21,white,x+n*w-label_start-8)
            center(x+n*w/2,376,b,21,slate)
            x+=n*w
        box(x,261,152,74,ice)
        center(x+76,306,'余量',21,blue);center(x+76,376,'2 分钟',21,blue)
        for n,c,label in [(8,red,'新截止  8 分钟'),(12,blue,'原截止  12 分钟')]:
            x=98+n*w
            line([(x,234),(x,348)],c,3)
            txt(x,220,label,20,c,True,'r')
        center(560,439,'合成情境    /    从风险出现算起，四段按最长耗时顺次相加',18,slate)
    else:
        raise ValueError(kind)

last=None
for i,(group,title,kind,sub,items,take,ref) in enumerate(pages,1):
    key='p'+str(i)
    pdf.bookmarkPage(key)
    if group!=last: pdf.addOutlineEntry(group,key,level=0,closed=False)
    last=group
    if kind=='cover':
        cover()
    else:
        txt(63,46,group,18,blue)
        txt(1057,46,book,16,slate,False,'r')
        txt(61,109,title,39,ink)
        txt(64,151 if kind!='cycle' else 142,sub,22 if kind!='cycle' else 19,slate,False)
        plot()
        box(62,492,996,65,ice,8)
        box(62,492,8,65,gold,3)
        txt(88,534,take,23,ink,True,'l',949)
        txt(64,597,'正文    /    '+ref,16,slate,False,limit=760)
        txt(1055,597,f'{i:02}     /     {len(pages)}',17,blue,True,'r')
        box(0,626,W*i/len(pages),4,blue)
    pdf.showPage()
pdf.save()
print('Pages',len(pages))
