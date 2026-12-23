"""Render one talk from production/talk.txt and the cited book figures.
Run at the repository root. Requires Noto Sans CJK SC, librsvg and libcairo.
Section rows are @name|fragment. Other rows are stable ID, heading, chapter,
claim, SVG basename or illustrated comparisons, and speaker notes.
"""
from pathlib import Path as P
import hashlib, re, io, ctypes as ct, ctypes.util, tempfile, zipfile, html
from collections import OrderedDict
import fitz
from PIL import Image
from fontTools.ttLib import TTFont
from pptx import Presentation
from pptx.util import Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, MSO_AUTO_SIZE

D=P("docs")
assets=D/"public"
sha=lambda b:hashlib.sha256(b).hexdigest()
base="https://product-agent-team.irideas.pro/"
sections=OrderedDict()
pages=[]
def add(k,title,ref,claim,fig,note,counts=None):
    f,frag=ref.split("#")
    src=(D/(f+".md")).read_text()
    assert ('id="'+frag+'"' in src or '{#'+frag+'}' in src),ref
    name=src.splitlines()[0].split(' {#')[0].strip('# ').replace('　',' ')
    pages.append(dict(k=int(k),title=title,ref=ref,claim=claim,fig=fig,note=note,group=g,num=len(pages)+1,name=name,counts=counts))
for row in P('production/talk.txt').read_text().splitlines():
    if not row.strip():continue
    if row[0]=='@':
        g,anchor=row[1:].split('|')
        sections[g]=(len(pages)+1,anchor)
    else:add(*row.split('|'))
# The appendix reads the same role profiles and links as the book.
last=pages.pop()
roles=(D/'topics/roles/overview.md').read_text()
for i,part in enumerate(roles.split('\n## ')[1:15],1):
    name=part.split(' {#')[0]
    counts=[(int(a),int(b)) for b,a in re.findall(r'（(\d+)）\]\(\./[^)]*?#p(\d+)-r\d+\)',part)]
    note=part.split('\n\n')[1].strip()
    add(84+i if i<=7 else 92+i,name,'topics/roles/overview#role-overview-'+str(i),note,'roles','本图只统计样例中列为主责的成果。某阶段没有主责卡，该专业仍可能参与研究、协作、评议或使用其他人交付的结果。',dict(counts))
last['num']=len(pages)+1
pages.append(last)
assert sum(len(a['counts'] or {}) for a in pages)==86
assert sum(sum((a['counts'] or {}).values()) for a in pages)==285
ids={a['k']:a['num'] for a in pages}
assert sorted(ids)==list(range(1,len(pages)+1))
for a in pages:
    a['id']='slide-'+str(a['k']).zfill(2)
    a['url']=base+a['ref'].replace('/index#','/#').replace('#','.html#').replace('/.html#','/#')
    if a['fig'] in ('cover','contents','roles'):a['desc']=''
    elif ':' in a['fig']:
        a['rows']=[t.split(':',1) for t in a['fig'].split('/')]
        a['desc']='　'.join(h+'。'+v for h,v in a['rows'])
    else:
        svg=(assets/(a['fig']+'.svg')).read_text()
        a['desc']=re.search(r'<desc[^>]*>(.*?)</desc>',svg,re.S)[1].strip()
# Original source links included with the chapter entry.
refs={}
for file in ('introduction','lookup/sources','topics/roles/overview','evolution/autonomy','development/design','organization/team'):
    for link in re.findall(r'\]\((https://[^)]+)\)',(D/(file+'.md')).read_text()):
        for match,label in [('w3.org/TR/vocab-org','W3C ORG'),('w3.org/TR/WCAG22','WCAG 2.2'),('modern-web-guidance-src','Google Modern Web Guidance'),('OpenSpec/blob','OpenSpec'),('cursor/plugins','PSTACK'),('obra/superpowers','Superpowers'),('deepseek-harness','DeepSeek Harness'),('maturity-assessment.md','AWS · 采用评估'),('the-14-roles','AWS · 角色说明'),('openclaw.ai/blog','OpenClaw'),('nousresearch','Hermes Agent'),('sfia-online','SFIA'),('saemobilus','SAE J3016'),('interactive-prototype.md','AWS · 交互原型'),('making-prototypes','GOV.UK'),('pull-request-reviews','GitHub'),('introducing-dots','OpenAI Dots'),('bringing-dots-to-more-people-in-chatgpt','Dots 更新')]:
            if match in link:refs.setdefault(label,link)
direct={3:['OpenClaw','Hermes Agent','OpenAI Dots','Dots 更新'],7:['OpenAI Dots'],12:['W3C ORG'],24:['AWS · 交互原型','GOV.UK'],36:['OpenSpec','DeepSeek Harness'],42:['PSTACK','Superpowers'],39:['GitHub'],43:['Google Modern Web Guidance'],44:['Google Modern Web Guidance'],45:['WCAG 2.2'],46:['WCAG 2.2'],79:['AWS · 采用评估'],99:['SFIA','SAE J3016'],84:['AWS · 角色说明']}
refs.update({
    'DORA 2025':'https://dora.dev/research/2025/dora-report/',
    'SRE 复盘':'https://sre.google/sre-book/postmortem-culture/',
    'WebDX Baseline':'https://web.dev/baseline',
    'Web Vitals':'https://web.dev/articles/vitals',
    'OWASP ASVS':'https://owasp.org/projects/ASVS',
    'RFC 9110':'https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3',
    'A2A Task':'https://a2a-protocol.org/v1.0.1/specification/',
    'SRE 指标':'https://sre.google/workbook/implementing-slos/',
    '构建记录':'https://github.com/irideas/product-agent-team-book/actions/runs/51076688171',
    '部署记录':'https://github.com/irideas/product-agent-team-book/actions/runs/51076903671',
    'Kubernetes':'https://kubernetes.io/docs/concepts/configuration/configmap/',
    'Essence':'https://www.omg.org/spec/Essence/1.2/PDF',
    'SPEM':'https://www.omg.org/spec/SPEM/2.0/PDF/',
})
direct.update({108:['OpenAI Dots'],111:['SRE 复盘'],112:['DORA 2025'],115:['Kubernetes'],116:['Essence','SPEM'],
    118:['WebDX Baseline'],119:['RFC 9110'],120:['OWASP ASVS'],121:['Web Vitals'],125:['W3C ORG'],
    128:['A2A Task'],131:['构建记录','部署记录'],134:['SRE 指标']})
assert all(t in refs for group in direct.values() for t in group)
print('External references:',sorted(refs),flush=True)
for a in pages:a['links']={k:refs[k] for k in direct.get(a['k'],['AWS · 角色说明'] if a['counts'] else []) if k in refs}

def fn(lib,name,res,*args):
    f=getattr(lib,name);f.restype=res;f.argtypes=args;return f
v=ct.c_void_p;c=ct.c_char_p;i=ct.c_int
rs=ct.CDLL(ct.util.find_library('rsvg-2'));ca=ct.CDLL(ct.util.find_library('cairo'))
def raster(file):
    data=file.read_bytes()
    w,h=map(int,re.search(rb'viewBox="0 0 (\d+) (\d+)"',data).groups())
    data=re.sub(rb'font-family:[^;}"\']+',b'font-family:Noto Sans CJK SC',data)
    data=re.sub(rb'font-family="[^"]+"',b'font-family="Noto Sans CJK SC"',data)
    obj=fn(rs,'rsvg_handle_new_from_data',v,c,ct.c_size_t,v)(data,len(data),None)
    assert obj,file
    W=1950;H=round(W*h/w)
    surface=fn(ca,'cairo_image_surface_create',v,i,i,i)(0,W,H)
    ctx=fn(ca,'cairo_create',v,v)(surface)
    rect=(ct.c_double*4)(0,0,W,H)
    assert fn(rs,'rsvg_handle_render_document',i,v,v,v,v)(obj,ctx,ct.byref(rect),None)
    with tempfile.TemporaryDirectory() as t:
        p=P(t)/'fig.png'
        assert not fn(ca,'cairo_surface_write_to_png',i,v,c)(surface,str(p).encode())
        out=p.read_bytes()
    fn(ca,'cairo_destroy',None,v)(ctx)
    fn(ca,'cairo_surface_destroy',None,v)(surface)
    fn(rs,'g_object_unref',None,v)(obj)
    return out,w/h

fonts=[]
for w in ['Regular','Bold']:
    b=io.BytesIO()
    ft=TTFont('/usr/share/fonts/opentype/noto/NotoSansCJK-'+w+'.ttc',fontNumber=2)
    from fontTools import subset
    opt=subset.Options()
    opt.layout_features=[]
    opt.retain_gids=True
    opt.desubroutinize=True
    sub=subset.Subsetter(options=opt)
    sub.populate(text=str(pages)+P(__file__).read_text()+str(sections))
    sub.subset(ft)
    ft.save(b)
    fonts.append(fitz.Font(fontbuffer=b.getvalue()))
pdf=fitz.open()
ppt=Presentation()
ppt.slide_width=Pt(960);ppt.slide_height=Pt(540)
ppt.core_properties.title='从产品构想到可用的 Web 软件产品'
ppt.core_properties.author='Product Agent Team'
def u(n):return Pt(n*.75)
ink='112C45';blue='1664A8';pale='EAF4FE';mute='39566C';orange='A94817';gold='FFF0DC';line='C9DFEE';teal='006B65'
def rgb(s):return tuple(x/255 for x in bytes.fromhex(s))
def box(x,y,w,h,col):
    page.draw_rect((x,y,x+w,y+h),fill=rgb(col),color=None)
    q=slide.shapes.add_shape(MSO_SHAPE.RECTANGLE,u(x),u(y),u(w),u(h))
    q.fill.solid();q.fill.fore_color.rgb=RGBColor.from_string(col);q.line.fill.background()
    q.shadow.inherit=False
def lines(s,w,size,b):
    result=[]
    for para in s.split('\n'):
        row=''
        for word in re.findall(r'[A-Za-z0-9.%-]+|.',para):
            if row and fonts[b].text_length(row+word,size)>w-6:
                if word in '，。！？、）”》；：％」' and len(row)>1:
                    result.append(row[:-1]);row=row[-1:]
                elif row[-1] in '（“《「':result.append(row[:-1]);row=row[-1:]
                else:result.append(row);row=''
            row+=word
        result.append(row.strip())
    return result
def tx(x,y,w,h,s,sz=25,b=0,col=ink,url=None,limit=16,lh=1.38):
    while True:
        arr=lines(s,w,sz,b)
        if (len(arr)-1)*sz*lh+sz*1.1<=h:break
        sz-=0.5
        if sz<limit:raise Exception((num,h,s,sz))
    for j,l in enumerate(arr):
        top=y+j*sz*lh
        page.insert_text((x,top+sz),l,fontname='BoldSC' if b else 'RegularSC',fontsize=sz,color=rgb(col))
        q=slide.shapes.add_textbox(u(x),u(top),u(w+4),u(sz*1.4))
        tf=q.text_frame;tf.word_wrap=False;tf.auto_size=MSO_AUTO_SIZE.NONE
        tf.margin_top=tf.margin_bottom=tf.margin_right=tf.margin_left=0;tf.vertical_anchor=MSO_ANCHOR.TOP
        par=tf.paragraphs[0];par.line_spacing=1.0;run=par.add_run();run.text=l
        f=run.font;f.name='Noto Sans CJK SC';f.size=u(sz);f.bold=bool(b);f.color.rgb=RGBColor.from_string(col)
        if url:
            if isinstance(url,str):q.click_action.hyperlink.address=url
            else:q.click_action.target_slide=ppt.slides[url-1]
            links.append((num,(x,top,x+min(w,fonts[b].text_length(l,sz)+10),top+sz*1.27),url))
    return y+len(arr)*sz*lh
for a in pages:ppt.slides.add_slide(ppt.slide_layouts[6])
links=[];toc=[]
stages=['Discover','Define','Design','Plan','Build','Verify','Launch','Operate','Iterate']
sections_list=list(sections)
for a in pages:
    num=a['num'];key=a['k'];title=a['title'];group=a['group'];fig=a['fig']
    page=pdf.new_page(width=1280,height=720);slide=ppt.slides[num-1]
    for n,f in enumerate(fonts):page.insert_font(fontname='BoldSC' if n else 'RegularSC',fontbuffer=f.buffer)
    if sections[group][0]==num:toc.append([1,group,num])
    toc.append([2,title,num])
    section=sections_list.index(group)+1
    slide.notes_slide.notes_text_frame.text=a['note']+'\n'+a['url']
    box(0,0,1280,720,'FCFDFE')
    box(53,37,8,19,'F18B44')
    tx(73,32,720,28,f'{section:02}   /   '+group if num>2 else '个人智能体与产品开发',19,1,blue)
    tag='出版记录' if key==131 else '实践回顾' if key in [8,93,4,5,94,95,96,110,112,121] else '教学推演' if key in [136,137,139,140,141,142,143,12,13,113,125,126,127,128,129,130,134,74,76] or (group in sections_list[4:9] and key not in [17,36,42,43,118,120,132,122,64,67,68]) else '专业查阅' if group=='专业角色与专题查阅' else '随书宣讲'
    tx(1109,32,120,27,tag,18,1,orange if tag=='实践回顾' else mute)
    if key==1:
        tx(56,128,1170,101,title,66,1,limit=52)
        tx(62,277,770,145,a['claim'],35,1,blue)
        tx(62,464,680,125,'个人与智能体持续协作，专业团队共同交付，最终由用户的实际体验检验成果。',29,0,mute)
        data,ratio=raster(assets/'mark.svg')
        w=min(234,234*ratio);h=w/ratio
        r=fitz.Rect(1050-w/2,401-h/2,1050+w/2,401+h/2)
        page.insert_image(r,stream=data)
        slide.shapes.add_picture(io.BytesIO(data),u(r.x0),u(r.y0),u(w),u(h))
    else:
        tx(53,68,1180,66,title,43,1,ink,limit=31)
        if key==2:
            tx(56,143,1168,62,a['claim'],24,0,mute)
            for j,(s,(n,_)) in enumerate(sections.items()):
                x=55+(j//6)*600;y=214+j%6*71
                box(x,y+57,546,1,line);tx(x,y,57,42,f'{j+1:02}',26,1,blue,n)
                tx(x+67,y,405,45,s,26,1,ink,n);tx(x+486,y,65,44,str(n),24,1,orange,n)
        elif fig=='roles':
            tx(56,151,1172,183,a['claim'],26,0,mute,limit=21)
            tx(57,359,1100,37,'AWS 样例   /   各阶段主责成果卡数',21,1,blue)
            high=max(a['counts'].values())
            for j,s in enumerate(stages):
                x=55+j*131;n=a['counts'].get(j+1,0);h=n*112/high
                if n:box(x+2,553-h,93,h,'93CCF6')
                tx(x+2,516-h,85,34,str(n) if n else '—',22,1,blue if n else mute)
                tx(x+2,558,126,36,s,19,1,ink)
            tx(56,610,1168,33,'— 表示该阶段没有单列的主责卡，仍可参与。各图按本角色峰值绘制，跨页请比较数字。',18,0,mute)
        elif 'rows' in a:
            tx(55,147,1165,96,a['claim'],29,0,mute)
            rows=a['rows'];wide=key in (47,4,69,50,74,21,6,92,98,27,56,38,45,63,13,49,77,97,20,37,67,79,7,108,110,111,112,114,115,116,117,118,120,122,130,135,83,136,137,138,139,140,141,144)
            if key in (7,108):
                tx(55,580,1150,60,'协作收益   /   '+('把不完整的想法变成可以比较、可以纠正的选择。' if key==7 else '让适任的专业成员接手工作，减少人反复督促和协调的负担。'),24,1,teal)
            if key==83:
                # Project the research limit from the final two sentences of the shared notes.
                limit_note=a['note'].partition('。')[2]
                assert limit_note
                tx(55,572,1167,73,limit_note,23,1,teal,limit=20)
            if wide:
                w=1190/len(rows)
                for j,(head,body) in enumerate(rows):
                    x=56+w*j;color=[blue,teal,orange][j]
                    box(x,275,w-36,4,[blue,'4DAEA1','F18B44'][j])
                    tx(x,297,w-34,72,head,29,1,color)
                    tx(x,380,w-39,239,body,26,0,ink,limit=22,lh=1.48)
            else:
                box(72,304,3,229,line)
                for j,(head,body) in enumerate(rows):
                    y=267+123*j
                    box(53,y+5,42,42,pale if j<2 else gold)
                    tx(61,y+10,37,33,f'{j+1:02}',20,1,blue if j<2 else orange)
                    tx(117,y+5,269,86,head,26,1,blue if j<2 else orange)
                    tx(402,y+4,813,104,body,26,0,ink,limit=21)
                    if j<2:box(115,y+103,1106,1,line)
        else:
            data,ratio=raster(assets/(fig+'.svg'))
            w=min(841 if key in (109,119,125,126,127,128,129,131,132,133,134) else 798,498*ratio);h=w/ratio
            x=1220-w
            r=fitz.Rect(x,392-h/2,x+w,392+h/2)
            page.insert_image(r,stream=data)
            slide.shapes.add_picture(io.BytesIO(data),u(r.x0),u(r.y0),u(w),u(h))
            left=x-88
            box(55,166,47,5,'F18B44')
            end=tx(55,193,left,196,a['claim'],29,1,ink,limit=21)
            tx(55,max(end+23,333),left,630-max(end+23,333),a['note'],22,0,mute,limit=17)
    box(55,655,1170,1,line)
    tx(56,671,550,31,('专题' if a['ref'].startswith('topics/') else '资料库' if a['ref'].startswith(('resources/','lookup/')) else '主线')+'   /   '+a['name'],17,1,blue,a['url'],limit=13)
    x=548 if key==3 else 632
    for label,url in a['links'].items():
        tx(x,671,min(380,1030-x),30,label,16,0,blue,url,limit=14)
        x+=fonts[0].text_length(label,16)+25
    tx(1040,670,90,29,'目录 ↗',17,1,blue,2)
    tx(1140,670,100,28,f'{num:02} / {len(pages)}',17,1,mute)
for n,r,url in links:
    pdf[n-1].insert_link(dict(kind=fitz.LINK_URI,uri=url,**{'from':fitz.Rect(r)}) if isinstance(url,str) else dict(kind=fitz.LINK_GOTO,page=url-1,to=fitz.Point(0,0),**{'from':fitz.Rect(r)}))
pdf.set_toc(toc)
ppt.core_properties.last_modified_by='Product Agent Team'
src=P('production/lecture.pptx')
ppt.save(src)
print('Rendered',len(pages),flush=True)

images=assets/'lecture'
images.mkdir(exist_ok=True)
digest=hashlib.sha256()
sections2=list(sections.items())
web=['# 从产品构想到可用的 Web 软件产品　逐页讲稿 {#talk-web}',
     '《探索 Personal Agent 组织 Agent Team 开展自主产品开发》随书宣讲。开场回顾实际研发经历。会议室预约、计费和接管时间用于教学推演。出版记录展示本书一次真实发布的依据。网页保留每页图文说明、讲解和正文依据。',
     '[从封面开始](#slide-01)　·　[专业角色附页](#slide-84)　·　[PDF 投影版](/team-development.pdf)　·　<a href="/downloads/lecture.pptx" download="lecture.pptx">同版 PPTX</a>',
     '## 按主题选读 {#talk-contents}',
     '\n'.join(f'- [{g}](#{anchor})　{n}–{sections2[j+1][1][0]-1 if j+1<len(sections2) else len(pages)}' for j,(g,(n,anchor)) in enumerate(sections2))]
aliases={18:'talk-discover',21:'talk-define',24:'web-evidence',26:'talk-plan',47:'web-proof',52:'talk-launch',65:'talk-iterate'}
for a in pages:
    num=a['num'];key=a['k'];title=a['title'];g=a['group']
    if num==sections[g][0]:web+=['## '+g+' {#'+sections[g][1]+'}']
    if key in aliases:web+=['<span id="'+aliases[key]+'"></span>']
    dest=images/f'{num:02}.webp'
    pix=pdf[num-1].get_pixmap(matrix=fitz.Matrix(1.5,1.5),alpha=False)
    Image.frombytes('RGB',(pix.width,pix.height),pix.samples).save(dest,lossless=True,method=2)
    digest.update(dest.read_bytes())
    web+=['### '+f'{num:02}　'+title+' {#'+a['id']+'}',f'![第 {num} 页投影，{title}](../public/lecture/{num:02}.webp)',a['claim']]
    if 'rows' in a:web+=['\n'.join('- **'+x+'**　'+y for x,y in a['rows'])]
    if key in (7,108):
        web+=['协作收益　'+('把不完整的想法变成可以比较、可以纠正的选择。' if key==7 else '让适任的专业成员接手工作，减少人反复督促和协调的负担。')]
    if a['counts']:
        n=int(a['ref'].split('-')[-1])
        web+=['主责成果　'+'　·　'.join(f'[{stages[j-1]}（{value}）](../topics/roles/{stages[j-1].lower()}.md#p{j}-r{n})' for j,value in a['counts'].items())]
    elif 'rows' not in a and a['desc']:web+=['读图　'+a['desc']]
    web+=[a['note']]
    links=['['+a['name']+'](../'+a['ref'].replace('#','.md#')+')']+['['+label+']('+url+')' for label,url in a['links'].items()]
    web+=['参阅　'+'　·　'.join(links)]
    nav=([f"[上一页](#{pages[num-2]['id']})"] if num>1 else [])+['[宣讲目录](#talk-contents)',f'[PDF 第 {num} 页](/team-development.pdf#page={num})']
    if num<len(pages):nav+=[f"[下一页](#{pages[num]['id']})"]
    web+=['　·　'.join(nav)]
data=('\n\n'.join(web)+'\n').encode()
(D/'talks/web.md').write_bytes(data)
stamp=f'source-{sha(data)}-pages-{len(pages)} deck-{sha(src.read_bytes())} assets-{digest.hexdigest()}'
pdf.set_metadata({'title':'从产品构想到可用的 Web 软件产品','subject':'探索 Personal Agent 组织 Agent Team 开展自主产品开发','keywords':stamp})
pdf.save(str(assets/'team-development.pdf'),garbage=4,deflate=True)
pdf.close()
with fitz.open(assets/'team-development.pdf') as check:
    clean=lambda s:re.sub(r'\s+','',s)
    for a,p in zip(pages,check,strict=True):
        text=clean(p.get_text())
        assert clean(a['title']) in text and clean(a['claim']) in text and '�' not in text, (a['num'],text)
print(stamp)

# Page numbers change with composition. The stable source ids never change.
numbers={a['id']:a['num'] for a in pages}
for md in D.rglob('*.md'):
    if '.vitepress' in md.parts:continue
    old=md.read_text()
    new=re.sub(r'(\[宣讲\s+)\d+(\s*·[^\]\n]*\]\([^\n)]*talks/web\.md#(slide-\d+)\))',lambda m:m[1]+str(numbers[m[3]])+m[2],old)
    if old!=new:md.write_text(new)
