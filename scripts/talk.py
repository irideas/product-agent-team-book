"""Render the editable deck once for print and for the VitePress reader."""
import collections.abc
import hashlib
import re
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import urlsplit

import fitz
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE
from PIL import Image

def keys(k,a,b):return [k+str(i) for i in range(a,b+1)]
parts=[
('从一份可试的原型开始','我们把什么交出去了，又接回了什么？',keys('起',1,4)),
('谁能代表人，谁作专业判断','从个人协作到团队分工',keys('组',1,10)),
('值得做什么，怎样交给团队','Discover 到 Plan 的四个问题',['地图','续5','续6','样本','投入','续7','隐私','续8','续9','续10']),
('方法怎样进入这次保存','项目采用、岗位胜任与 Build',keys('工',1,6)+['续11','续12']+keys('工',7,13)),
('让创作者真正用得上','Web 实践与 Verify',keys('工',14,20)+['续13','续14','独立','例外']),
('把依据留给接手的人','工作空间、Launch 与在途交接',keys('工',21,25)+['续15','续16','工26']),
('恢复到哪一步才算数','Operate 与 Iterate',['续17','续18','补救','结果','续19','续20','工27','续21']),
('可以放心交出去多少','渐进自主、监督与接管',keys('自',1,12)),
('两轮返工，从哪里改起','回到开场的真实经历',keys('回',1,3)),
('附页 · 十四种专业角色','按贡献和接手关系查阅',keys('角',1,8))]
order=['封面','目录']+sum([k for _,_,k in parts],[])
num={k:i for i,k in enumerate(order,1)}
assert len(num)==len(order)==91

def allsh(shapes):
 for shape in shapes:
  if shape.shape_type==MSO_SHAPE_TYPE.GROUP:yield from allsh(shape.shapes)
  else:yield shape


title='探索 Personal Agent 组织 Agent Team 开展自主产品开发'

src = Path("production/lecture.pptx")
tmp = tempfile.TemporaryDirectory()
D = Path(tmp.name)
subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(D), str(src)],check=True)
q=fitz.open(D/"lecture.pdf")
r=Presentation(src)
assert len(r.slides)==len(q)==len(order)
hds=[title]+[sh.shapes[3].text for sh in list(r.slides)[1:]]
sections={k:(j+1,h) for j,(h,desc,ks) in enumerate(parts) for k in ks}
toc=[[1,title,1],[1,'目录',2]]
for i,p in enumerate(q,1):
 def dest(x,y,w,h,n):
  p.insert_link({'kind':fitz.LINK_GOTO,'from':fitz.Rect(x,y,x+w,y+h),'page':n-1,'to':fitz.Point(0,0)})
 if i==1:dest(43,85,854,245,2)
 if i==2:
  for j,(h,b,ks) in enumerate(parts):
   dest(44+(j//5)*451.5,165+63.75*(j%5),428,61,num[ks[0]])
 if i>2:
  j,h=sections[order[i-1]]
  if num[parts[j-1][2][0]]==i:toc.append([1,h,i])
  toc.append([2,hds[i-1],i]);dest(680,14,53,34,2)
  if i!=84:dest(735,14,83,34,84)
 if i==84:
  for x in range(7):dest(45+435*(x%2),165+(x//2)*43.5,425,40,85+x)
 if i==17:
  for x,n in enumerate([18,22,24,26,33,49,58,61,65]):dest(45+304.5*(x%3),159+80.25*(x//3),257,68,n)
q.set_toc(toc)

def sha(data):
 return hashlib.sha256(data).hexdigest()

def label(i):
 return f'{i:02d}'

def jump(i):
 return f'[{i:02d}　{hds[i-1]}](#slide-{i:02d})'

def references(s):
 links = {}
 for sh in allsh(s.shapes):
  if not sh.has_text_frame:continue
  for h in sh._element.xpath('.//a:hlinkClick'):
   rid=h.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')
   if rid and s.part.rels[rid].is_external:
    target=s.part.rels[rid].target_ref
    assert target.startswith('https://')
    links[target]=sh.text.strip()
 return links

def local(url):
 u=urlsplit(url)
 if u.hostname!='product-agent-team.irideas.pro':return url
 return '..'+(u.path if u.path!='/' else '/index.html').replace('.html','.md')+'#'+(u.fragment or 'overview')

# Old links to topic anchors follow the same subject across editions.
aliases={18:'talk-discover',22:'talk-define',24:'web-evidence',26:'talk-plan',
 33:'talk-build',49:'web-proof',58:'talk-launch',65:'talk-iterate'}
heads=['web-intent','talk-organization','talk-map','talk-methods','talk-web-practice',
 'talk-continuity','talk-operate','web-autonomy','talk-return','talk-roles']
extra={1:'./introduction.md#introduction',2:'./index.md#routes',3:'./introduction.md#intro-benefits',
 4:'./introduction.md#intro-foundation',5:'./development/design.md#prototype-divergence',6:'./introduction.md#intro-next'}
web=['# 从想法到实际使用　逐页讲稿 {#talk-web}',
'这份宣讲配合《'+title+'》。开头和结尾回看两轮真实的产品试做。中间的《潮汐》用来推演一位创作者怎样跨设备接着写，作品、数字与故障均为教学设定。',
'可以[从开场读起](#slide-03)，也可以[查十四种专业角色](#slide-84)或打开[完整 PDF 投影版](/team-development.pdf)。',
'## 按问题选读 {#talk-contents}']
for j,(h,desc,ks) in enumerate(parts):
 web+=['- ['+h+'](#'+heads[j]+')　'+desc+'（第 '+str(num[ks[0]])+'–'+str(num[ks[-1]])+' 页）']
web=web[:4]+['\n'.join(web[4:])]
figures=Path('docs/public/lecture')
figures.mkdir(exist_ok=True)
assets=hashlib.sha256()
for i,(s,page) in enumerate(zip(r.slides,q),1):
 k=order[i-1]
 if i>=3:
  j,section=sections[k]
  group=parts[j-1][2]
  if k==group[0]:
   web+=['## '+section+' {#'+heads[j-1]+'}', '　·　'.join(jump(num[g]) for g in group)]
 if i in aliases:web+=['<span id="'+aliases[i]+'"></span>']
 web+=[f'### {i:02d}　{hds[i-1]} {{#slide-{i:02d}}}']
 lead=s.shapes[4].text.strip() if i>=3 else ''
 if lead:web+=[lead]
 # A single page can load on demand. The PDF remains the vector alternative.
 pix=page.get_pixmap(matrix=fitz.Matrix(2,2),alpha=False)
 dest=figures/f'{i:02d}.webp'
 Image.frombytes('RGB',(pix.width,pix.height),pix.samples).save(dest,lossless=True,method=3)
 assets.update(dest.read_bytes())
 web+=[f'![第 {i} 页投影，{hds[i-1]}](../public/lecture/{i:02d}.webp)']
 if i==17:web+=['　·　'.join(jump(n) for n in [18,22,24,26,33,49,58,61,65])]
 if i>=85:
  for group in s.shapes:
   if group.shape_type!=MSO_SHAPE_TYPE.GROUP:continue
   t=[x.text.strip() for x in allsh(group.shapes) if x.has_text_frame and x.text.strip()]
   if len(t)>=12:web+=['**'+t[0]+'**　'+''.join(t[1:3]),'　·　'.join(t[3:])]
 note=s.notes_slide.notes_text_frame.text.strip().splitlines()[0]
 assert note and 'https://' not in note
 if i>=3:
  take=''.join(x.text.strip() for x in s.shapes if x.has_text_frame and 590<=x.top/9525<660)
  if take:
   if note.endswith(take):note=note[:-len(take)]
   web+=['**'+take+'**']
 if note:web+=[note]
 links=references(s)
 assert set(links)=={x['uri'] for x in page.get_links() if 'uri' in x},i
 refs=[f'[{nm}]({local(url)})' for url,nm in links.items()]
 if i in extra:refs.append('[回到正文](.'+extra[i]+')')
 if refs:web+=['参阅　'+'　·　'.join(refs)]
 nav=([f'[上一页](#slide-{i-1:02d})'] if i>1 else [])+['[宣讲目录](#talk-contents)',f'[PDF 第 {i} 页](/team-development.pdf#page={i})']
 if i<len(q):nav+=[f'[下一页](#slide-{i+1:02d})']
 web+=['　·　'.join(nav)]

data=('\n\n'.join(web)+'\n').encode()
Path('docs/talks/web.md').write_bytes(data)
stamp=f'source-{sha(data)}-pages-{len(q)} deck-{sha(src.read_bytes())} assets-{assets.hexdigest()}'
q.set_metadata({'title':title,'subject':'从想法到实际使用 · 随书宣讲','keywords':stamp})
q.save('docs/public/team-development.pdf',garbage=4,deflate=True)
q.close()
tmp.cleanup()
print(stamp)

