"""Draw the five editorial maps and the state/sequence views from their accepted labels.
Run at repository root. Publication uses the reviewed SVGs, without graphics dependencies.
"""
import re
from pathlib import Path
from html import escape as esc
from hashlib import sha256

DIR = Path('src/edition-2/figures')
BLUE, TEAL, AMBER, PLUM = '#335e9c','#126b66','#93500e','#72578c'
ink = '#213749'
paper = {BLUE:'#edf4ff',TEAL:'#e5f6f1',AMBER:'#fff3df',PLUM:'#f5effb'}
font = 'Microsoft YaHei, PingFang SC, Noto Sans CJK SC, sans-serif'


class Page:
    def __init__(self, key, width, height, title, desc):
        self.key = key
        self.w, self.h = width,height
        self.xml = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-labelledby="title desc">',
                    f'<title id="title">{esc(title)}</title><desc id="desc">{esc(desc)}</desc>',
                    '<defs>']
        for col in paper:
            self.xml.append(f'<marker id="tip{col[1:]}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="{col}"/></marker>')
        self.xml += ['</defs>', f'<rect width="{width}" height="{height}" fill="white" rx="14"/>',
                     f'<g font-family="{font}" text-anchor="middle" fill="{ink}">']
        self.text(width/2,34,title,22,ink,700)
        self.line(f'M24 59H{width-24}','#dce4ef',1)
        self.tags = []

    def text(self,x,y,s,size=17,col=ink,weight=500):
        z=s.split('|')
        for j,t in enumerate(z):
            by=y+size*.35+(j-(len(z)-1)/2)*(size+6)
            self.xml.append(f'<text x="{x}" y="{by:g}" font-size="{size}" font-weight="{weight}" fill="{col}">{esc(t)}</text>')

    def box(self,x,y,w,h,c,fill,rad=10):
        self.xml.append(f'<rect x="{x-w/2:g}" y="{y-h/2:g}" width="{w}" height="{h}" rx="{rad}" fill="{fill}" stroke="{c}" stroke-width="1.6"/>')

    def node(self,key,x,y,w,h,label,c=BLUE,diamond=False):
        self.xml.append(f'<g id="n-{key}">')
        if diamond:
            self.xml.append(f'<path d="M{x} {y-h/2}l{w/2} {h/2}l{-w/2} {h/2}l{-w/2} {-h/2}Z" stroke="{c}" stroke-width="2" fill="{paper[c]}"/>')
        else:
            self.box(x,y,w,h,c,paper[c],min(14,h/4))
        if key in ('H','PA') and self.key in ('core-1','core-3'):
            # The symbols distinguish the human and the agent even without colour.
            self.xml.append(f'<g transform="translate({x-w/2+13} {y-h/2+2})" stroke="{c}" stroke-width="1.7" fill="white">')
            self.xml.append(f'<circle r="13" stroke-width="1.2" stroke="{c}"/>')
            if key=='H':
                self.xml.append('<circle cy="-4" r="3.2"/><path d="M-6 6Q-6 -3 0 0Q6 -3 6 6Z"/>')
            else:
                self.xml.append(f'<rect x="-7" y="-5" width="14" height="11" rx="3"/><path d="M0 -5V-9M-3 -1V2M3 -1V2" stroke="{c}"/>')
            self.xml.append('</g>')
        self.text(x,y,label,17,c,650)
        self.xml.append('</g>')

    def frame(self,k,x,y,w,h,t,c):
        self.xml.append(f'<g id="group-{k}">')
        self.box(x,y,w,h,c,'#fbfcff',16)
        self.text(x,y-h/2+24,t,17,c,700)
        self.xml.append('</g>')

    def line(self,d,col=BLUE,sw=2.2,arrow=False,dash=False):
        props = (' marker-end="url(#tip'+col[1:]+')"' if arrow else '')+(' stroke-dasharray="7 5"' if dash else '')
        self.xml.append(f'<path d="{d}" stroke="{col}" stroke-linejoin="round" fill="none" stroke-width="{sw}"{props}/>')

    def edge(self,name,d,lab='',x=0,y=0,back=False,c=None):
        c=c or (TEAL if back else BLUE)
        self.xml.append(f'<g id="edge-{name}">')
        self.line(d,c,2.1,True,back)
        self.xml.append('</g>')
        if lab:self.tags.append((x,y,lab,c))

    def labels(self):
        for x,y,s,c in self.tags:
            w=round(max(sum(.61 if ord(t)<128 else 1 for t in l) for l in s.split('|'))*15.5)+12
            h=20*len(s.split('|'))+4
            self.box(x,y,w,h,'none','white',5)
            self.text(x,y,s,15,c,550)
        self.tags=[]

    def save(self,legend):
        self.labels()
        self.line(f'M24 {self.h-52}H{self.w-24}','#dce4ef',1)
        self.text(self.w/2,self.h-27,legend,15,'#435775')
        data=(DIR/'sources'/(self.key+'.mmd')).read_bytes().replace(b'\r\n',b'\n')
        self.xml.append('</g><metadata>sha256:'+sha256(data).hexdigest()+'</metadata></svg>')
        (DIR/(self.key+'.svg')).write_text('\n'.join(self.xml)+'\n',encoding='utf8',newline='\n')


def core(i,height):
    key='core-'+str(i)
    t=(DIR/'sources'/(key+'.mmd')).read_text(encoding='utf8')
    return Page(key,800,height,*[re.search(tag+r': (.*)',t)[1] for tag in ('accTitle','accDescr')])


def overview():
    g=core(1,1000)
    g.node('H',215,127,262,84,'人类负责人 Human Owner|调查困难与替代办法')
    g.node('PA',585,127,262,84,'个人智能体|Personal Agent',TEAL)
    g.edge('PA-H','M454 127H347','协助查证',400,127,True)
    g.node('POT',488,290,372,100,'产品负责团队 Product Owner Team|人类负责人与代理人小组|共同承担产品责任')
    g.edge('H-POT','M261 169V196H360V240','委任并共同履责',327,197)
    g.edge('PA-POT','M585 169V240','有效受任 Delegate 时',590,204)
    g.node('D',347,437,292,118,'是否继续投入',AMBER,True)
    g.edge('H-D','M150 169V437H200','本人直接履责',150,304)
    g.edge('POT-D','M347 340V378','依权源取舍',347,359)
    g.node('S',621,437,206,70,'条件不成立或收益不足|停止或缩小投入',AMBER)
    g.edge('D-S','M493 437H517','',612,383)
    g.node('O',157,595,200,74,'团队的组建和赋能',PLUM)
    g.node('T',507,595,354,100,'产品智能体团队 Product Agent Team|Chief 统筹 · Worker 分工',PLUM)
    g.edge('D-T','M347 496V545','明确目标与范围',347,520)
    g.edge('T-D','M473 545V479L430 463','说明可行性和代价',531,502,True)
    g.edge('O-T','M257 595H330','落实任职|与接续',294,595)
    g.node('E',157,761,200,74,'通用工程体系',TEAL)
    g.node('A',507,761,316,88,'具体软件产品的开发与经营|沿 PDLC 持续改进',TEAL)
    g.edge('E-A','M257 761H349','可用方法|与资产',300,761)
    g.edge('T-A','M507 645V717','组织受托专业工作',507,682)
    g.node('U',400,899,356,64,'用户所得、受阻与未结义务',AMBER)
    g.edge('A-U','M507 805V867','提供产品与持续服务',507,835)
    g.edge('U-D','M222 899H27V469H279','调整承诺与投入',119,898,True)
    g.edge('U-T','M578 899H762V595H684','纠正实现与支持',673,898,True)
    g.save('实线表示责任、决定与采用方向　·　虚线表示依据与反馈，不能自行改变授权')


def purposes():
    g=core(2,874)
    for j,t in enumerate(['取得有用结果|也能及时止损','把专业工作|可靠地托付出去','换人能接续|换产品能复用','让专业知识可理解|可采用、可改进']):
        x=112+192*j
        g.node('ABCD'[j],x,131,176,90,t)
        g.edge('ABCD'[j]+'-Q',f'M{x} 176V206L{275+j*84} 247')
    g.node('Q',400,280,384,66,'能独立使用，也能一起工作',AMBER)
    g.node('E',218,441,272,88,'独立建设、维护和采用|通用工程体系',TEAL)
    g.node('O',582,441,272,88,'组建和赋能专业团队',PLUM)
    g.edge('Q-E','M272 313L218 397','研究建设和维护',219,356)
    g.edge('Q-O','M528 313L582 397','研究组建和赋能',582,356)
    g.edge('Q-P','M400 313V568','研究投入、|履约和纠偏',400,361)
    g.node('P',400,609,384,82,'在具体软件产品上持续开发和经营')
    g.edge('E-P','M218 485L259 568','提供可选用的依据与方法',227,529)
    g.edge('O-P','M582 485L541 568','提供可组织的专业能力',578,529)
    g.node('F',400,759,280,64,'实际使用与后果',AMBER)
    g.edge('P-F','M331 650V727','沿 PDLC 持续取证',300,688)
    g.edge('F-P','M470 727V650','重估原选择',481,688,True)
    g.edge('F-E','M260 759H37V441H82','反馈方法缺口',147,759,True)
    g.edge('F-O','M540 759H763V441H718','反馈组织与能力缺口',653,759,True)
    g.save('四个目的共同引出三个研究问题　·　前两项可独立建设　·　虚线表示实践反馈')


def teams():
    g=core(3,1100)
    g.node('PA',587,107,350,58,'个人智能体 Personal Agent 等适任主体',TEAL)
    g.frame('POT',400,377,676,400,'产品负责团队 Product Owner Team  ·  持续承担产品责任',BLUE)
    g.node('H',215,312,232,82,'人类负责人 Human Owner|保留约定事项')
    g.node('D',592,312,210,82,'代理人 Delegate 岗|实际任职者')
    g.edge('PA-D','M587 136V171H720V241H592V271','依有效任职承担代理职责',539,243)
    g.edge('H-D1','M331 286H487','委任职责及期间',404,286)
    g.edge('H-D2','M331 322H487','另明代表权及限制',405,322)
    g.edge('D-H','M487 343L450 381H352L319 353','报告影响，交还保留事项',403,381,True)
    g.node('M',400,484,370,145,'这项委托或接收|应由谁决定',AMBER,True)
    g.edge('H-M','M149 353V484H215','明确投入|与保留事项',148,418)
    g.edge('D-M','M659 353V484H585','仅在权源内代表',654,418)
    g.frame('PAT',401,756,482,250,'产品智能体团队 Product Agent Team  ·  专业交付',PLUM)
    g.node('C',401,708,208,60,'Chief 岗任职者',PLUM)
    g.node('W',401,837,208,60,'Worker 岗任职者',PLUM)
    g.edge('M-C','M320 516V620H172V670H320V678','目标、条件和委托边界',282,602)
    g.edge('C-M','M484 678V670H624V620H484V516','承接范围、方案、限制与成果',522,602,True)
    g.edge('C-W','M345 738V807','独立任务与共同条件',273,773)
    g.edge('W-C','M457 807V738','证据、判断与异议',530,773,True)
    g.node('F',82,708,128,76,'工程体系|维护方',TEAL)
    g.node('B',718,708,128,76,'组织能力|建设者',TEAL)
    g.edge('F-C','M146 708H297','方法与边界',215,708)
    g.edge('B-C','M654 708H505','角色与胜任依据',578,708)
    g.node('S',400,970,318,68,'在服产品与实际使用',AMBER)
    g.edge('C-S','M297 730H191V970H241','组织交付与支持',208,911)
    g.edge('S-F','M310 1004V1020H81V746','反复出现的方法缺口',184,1020,True)
    g.edge('S-B','M491 1004V1020H719V746','履责和接替困难',606,1020,True)
    g.edge('S-M','M559 970H792V511H519','用户所得与|未结责任',672,511,True)
    g.save('菱形指向实际决定权人　·　箭头不授予或转授权力　·　虚线返回意见与证据')

def knowledge():
    g=core(4,955)
    g.node('Q',400,113,424,68,'共同问题 · 怎样协作，谁可代表谁',AMBER)
    for i,(k,y,label,l,r,col) in enumerate([
        ('ENG',300,'工程  ·  独立建设、维护和采用通用工程体系','方法与规范、资产与判据','决定、信息、工作管理|与工程交付',TEAL),
        ('ORG',547,'组织  ·  组建和赋能专业团队','职责、任职、角色与胜任','协作、自主范围|监督与接替',PLUM),
        ('PROD',788,'产品  ·  在具体软件产品上持续开发和经营','服务、价值、战略|与产品约定','设计、实现、交付|运行与退出',BLUE)]):
        g.frame(k,400,y,546,156,label,col)
        a,b='EOP'[i],'GRA'[i]
        g.node(a,255,y+16,222,78,l,col)
        g.node(b,545,y+16,222,78,r,col)
        g.edge(a+'-'+b,f'M366 {y+16}H434','指导' if i==2 else '支撑',399,y+16,c=col)
    g.edge('Q-E','M215 147V193H165V277','明确方法由谁采用',213,185)
    g.edge('Q-O','M188 113H87V563H143','明确职责|与委任',85,421)
    g.edge('Q-P','M188 96H25V804H143','明确谁对|产品负责',57,677)
    g.edge('E-O','M205 355V524','提出能力要求',236,422)
    g.edge('R-G','M595 524V355','由适任者采用',520,422)
    g.edge('G-A','M656 316H714V804H657','提供可选用|的工程方法',713,433)
    g.edge('R-A','M607 602V765','分工与接续安排',545,667)
    g.edge('A-O','M570 765V682H155V602','反馈履责缺口',243,682,True)
    g.edge('A-E','M603 843V893H778V269H283V277','反馈共用方法缺口',624,893,True)
    g.save('框内按知识归属组织　·　各研究可跨域取用　·　虚线表示从实际后果追溯缺口')


def worldview():
    g=core(5,1000)
    for i,(k,top,bottom,label,lab,col) in enumerate([
        ('EL','通用工程体系','本产品采用的规范、|方法与工程基线','选用、裁剪并明确|生效依据','做法、判据与例外',TEAL),
        ('OT','岗位要求与胜任依据','实际产品智能体团队|本次任职与承担者','组建、任职、|补足能力','专业判断与责任',PLUM),
        ('RW','身份、资料、工具和容量','实际工作环境','按本次操作落实|可用条件','支持获准操作',BLUE)]):
        x=165+i*235
        g.node(k[0],x,156,205,70,top,col)
        g.node(k[1],x,303,205,84,bottom,col)
        g.edge(k[0]+'-'+k[1],f'M{x} 191V261',label,x,225,c=col)
        g.edge(k[1]+'-A',f'M{x} 345V412L{360+i*139} 455',lab,x,380,c=col)
    g.node('A',509,501,347,92,'具体产品 PDLC 中的专业活动|需要时按项目组织')
    g.node('B',160,501,196,92,'产品负责方|目标、有效委托|与保留权',AMBER)
    g.edge('B-A','M258 501H335','限定可|做之事',294,501,c=AMBER)
    g.node('X',510,637,346,78,'工作产物 Artifact|与过程结果 Outcome',TEAL)
    g.edge('A-X','M510 547V598','形成或查明',510,573)
    g.node('S',510,762,285,66,'产品及服务')
    g.edge('X-S','M510 676V729','按约采用并实际提供',510,703)
    g.node('U',510,887,388,76,'使用效果、受阻与尚欠的补救',AMBER)
    g.edge('S-U','M510 795V849','向使用者查明',510,822)
    g.edge('U-B','M316 887H160V547','复估承诺|纠正本产品的做法',160,723,True)
    g.edge('U-E','M395 925V936H23V156H62','反馈查实的共用缺陷',155,936,True)
    g.edge('U-O','M704 887H774V89H400V121','反馈选人或接替条件',592,89,True)
    g.save('方法、实际团队与环境共同支撑获准的工作　·　环境是条件　·　虚线表示反馈')


def machine():
    g=Page('arch-3',760,526,'阅读会话的有效期','拒绝不会建立会话。读取或续用保持原版本，结束后不再享有保护。')
    g.xml.append('<circle cx="278" cy="95" r="8"/>')
    g.line('M278 103V142',BLUE,2,True)
    for i,(k,v) in enumerate([('New','尚未建立'),('Active','有效，绑定选定版本'),('Ended','已结束')]):
        y=170+118*i
        g.node(k,278,y,216,56,v,[BLUE,TEAL,PLUM][i])
        if i==2:continue
        g.edge(k+'-loop',f'M365 {y-28}C720 {y-105} 720 {y+105} 365 {y+28}',
               ('明确拒绝或确认未建立','读取或合法续用原版')[i],607,y,c=TEAL)
        g.edge(k+'-out',f'M278 {y+28}V{y+90}',('确认取得版本保护','关闭生效、合法到期或有效取消')[i],278,y+60)
    g.line('M278 434V447',BLUE,2,True)
    g.xml.append('<circle cx="278" cy="458" r="10" fill="white" stroke="#19314a" stroke-width="2"/><circle cx="278" cy="458" r="6"/>')
    g.save('实心圆标记起点　·　双圆标记终点　·　回环表示仍处于原状态')


def sequence(p):
    s=p.read_text(encoding='utf8')
    names=dict(re.findall(r'participant (\w+) as (.*)',s))
    w=max(790,220*(len(names)-1)+126)
    xx={k:88+i*(w-176)/(len(names)-1) for i,k in enumerate(names)}
    actions=[x.strip() for x in s.splitlines()[1:] if x.strip() and not x.strip().startswith('participant')]
    titles={'interaction':'两笔请求的答复先后到达','webuse':'跨设备查证同一笔申请','support':'支持跟进与专业接手','arch':'未登记保护时，旧版可能先被回收','vendor':'从更正生效到用户可见','req':'服务时限从哪一刻算起'}
    h=210+len(actions)*78
    g=Page(p.stem,w,h,titles[p.stem.split('-')[0]],'从上向下读时间。'+ '；'.join(actions))
    for k,x in xx.items():
        g.node(k,x,104,156,48,names[k])
        g.line(f'M{x} 128V{h-70}','#849ab0',1.5,False,True)
    for i,t in enumerate(actions):
        y=184+i*78
        if t.startswith(('alt ','else ')):
            if t.startswith('alt '):g.box(w/2,(y-38+h-110)/2,w-44,h-110-(y-38),AMBER,'none')
            else:g.line(f'M22 {y-38}H{w-22}',AMBER,1.7,False,True)
            g.box(w/2,y-6,w-50,44,'none',paper[AMBER])
            g.text(w/2,y-6,('条件 A　' if t.startswith('alt ') else '条件 B　')+t.split(' ',1)[1],17,AMBER,650)
        elif t=='end':
            g.text(w/2,y+12,'两种情形分别处理',16,AMBER)
        elif t.startswith('Note over'):
            loc,msg=t[10:].split(': ',1)
            xs=[xx[v] for v in loc.split(',')]
            size=max(len(msg)*17+34,264)
            x=max(size/2+20,min((max(xs)+min(xs))/2,w-size/2-20))
            g.box(x,y,size,42,AMBER,paper[AMBER],5)
            g.text(x,y,msg,17,AMBER)
        else:
            a,arrow,b,msg=re.fullmatch(r'(\w+)(-->>|->>|--x)(\w+): (.*)',t).groups()
            x,z=xx[a],xx[b]
            fail=arrow=='--x'
            c=AMBER if fail else (TEAL if arrow=='-->>' else BLUE)
            path=f'M{x} {y+10}H{z}' if x!=z else f'M{x} {y+4}h96v24H{x}'
            g.line(path,c,2.3,not fail,arrow.startswith('--'))
            if fail:g.line(f'M{z-7} {y+3}l14 14m0 -14l-14 14',c,3)
            width=17*len(msg)+10
            x=max(width/2+30,min((x+z)/2,w-width/2-30))
            g.box(x,y-14,width,27,'none','white',2)
            g.text(x,y-14,msg,17,c)
    g.save('时间从上往下　·　实线箭头表示发出　·　虚线箭头表示答复　·　叉号表示未送达')


if __name__ == '__main__':
    overview()
    purposes()
    teams()
    knowledge()
    worldview()
    machine()
    for path in sorted((DIR/'sources').glob('*.mmd')):
        if path.read_text(encoding='utf8').startswith('sequenceDiagram'):
            sequence(path)
