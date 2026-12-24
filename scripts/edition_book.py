"""Select professional sources and assemble the 2.0 reading tree."""
from collections import defaultdict
import xml.etree.ElementTree as ET
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from pathlib import Path
import json
import re
import shutil
import sys
from hashlib import sha256
from frozen_site import mount

SOURCE = Path("src/edition-2")
OUTPUT = Path("build/edition-2")
REVIEW = Path("build/review")
TALK = Path("artifacts/editions/2.0")
REF = re.compile(r'\]\((https://[^)]+)\)')


CARD = re.compile(r'<details class="result-card" id="(aws-l(\d+))">(.*?)</details>', re.S)
LEGACY = re.compile(r'\[([^\[\]]+)\]\(https://product-agent-team\.irideas\.pro/1\.0'
                    r'(/topics/roles/[\w-]+\.html)#([\w-]+)\)')


def selected_cards(source, facts):
    """The source row identifies a result, even within the same stage and owner."""
    rows = {row[7]: row for row in facts["rows"]}
    if len(rows) != len(facts["rows"]) or len({row[6] for row in rows.values()}) != len(rows):
        raise ValueError("Duplicate source line or URL in the AWS sample")
    cards = {}
    for section in re.split(r'^## ', source, flags=re.M)[1:]:
        phase = section.partition('\n')[0]
        for group in re.split(r'^### ', section, flags=re.M)[1:]:
            owner = group.partition('\n')[0]
            for key, line, body in CARD.findall(group):
                if int(line) not in rows or key in cards:
                    raise ValueError(f"Unknown or duplicate {key}")
                stage, kind, _, primary, title, _, path, _ = rows[int(line)]
                base = facts['sourceBase']
                if (facts['phases'][stage - 1] != phase or owner != primary or
                        f'{base}AI-PDLC-linear-flow.md#L{line})' not in body or
                        f'（{kind} · [{title}]({base}{path})' not in body):
                    raise ValueError(f"{key} must identify {primary} / {kind} / {path}")
                cards[key] = phase, body
    if len(cards) != source.count('<details class="result-card"'):
        raise ValueError("A selected card is missing its ID, phase or owner")
    return cards



def read_json(p):
    return json.loads(p.read_text(encoding='utf8'))


def records(source, srcs, catalog):
    refs = source/'references'
    facts = read_json(refs/'primary-owners.json')
    shared = read_json(refs/'shared-work.json')
    roles = catalog['roles']
    en = [role[1] for role in roles]
    if len(set(en)) != 14 or en != facts['roles'] or set(shared['responsible']) != set(en):
        raise ValueError('Duplicate or missing role')
    if shared['revision'] != facts['revision'] or facts['revision'] not in facts['sourceBase']:
        raise ValueError('Wrong role source revision')
    selected = selected_cards((refs/'results.md').read_text(encoding='utf8'), facts)
    rows = {row[-1]: row for row in facts['rows']}
    if len(rows) != 286 or len(selected) != 286 or sum(r[1]=='Artifact' for r in rows.values()) != 233:
        raise ValueError('Incomplete result collection')
    owners = {n:[en.index(row[3])] if n!=199 else [] for n,row in rows.items()}
    for role,nums in shared['responsible'].items():
        for n in nums:
            if n not in rows or n == 199 or en.index(role) in owners[n]:
                raise ValueError(f'Invalid shared role on L{n}')
            owners[n].append(en.index(role))
    if sum(map(len,owners.values())) != 403:
        raise ValueError('Incomplete shared contributions')

    # A role table and a practice table are readable projections of the same relations.
    cells = {}
    matches = re.findall(r'^## ([^（\n]+)（(.+?)）\s*$',srcs['rolesT'],re.M)
    if [list(m) for m in matches] != roles:
        raise ValueError('Role title, order or identity changed')
    for i,(cn,role) in enumerate(roles):
        block = srcs['rolesT'].split('## '+cn+'（'+role+'）')[1].split('\n## ')[0]
        for row in block.splitlines():
            parts = [x.strip() for x in row.split('|')]
            if len(parts)!=6 or parts[1] not in catalog['phases']:
                continue
            phase = catalog['phases'].index(parts[1])
            if (i,phase) in cells:
                raise ValueError('Duplicated role/phase cell')
            for kind in (0,1):
                expected = {n for n,ids in owners.items() if rows[n][0]==phase+1 and
                            i in (ids[:1] if kind==0 else ids[1:])}
                actual = [int(n) for n in re.findall(r'#L(\d+)\)',parts[3+kind])]
                if sorted(expected)!=sorted(actual):
                    raise ValueError(f'Wrong responsibility {role} / {phase+1} / {kind}')
            cells[i,phase] = True
    if len(cells)!=126:
        raise ValueError('Missing role/phase route')

    links = read_json(refs/'practice-links.json')
    reverse = defaultdict(set)
    if set(links)!=set(catalog['practices']) or len(links)!=30:
        raise ValueError('Missing practice')
    for p,nums in links.items():
        for n in nums:
            if n not in rows or int(p) in reverse[n]:
                raise ValueError(f'P{p} invalid aws-l{n}')
            reverse[n].add(int(p))
    if sum(map(len,links.values()))!=425 or set(reverse)!=set(rows):
        raise ValueError('Incomplete practice relations')

    notes = read_json(refs/'interpretation.json')
    cards,acts = {},{}
    routes = read_json(refs/'issued.json')
    for line in srcs['cardset'].splitlines():
        if re.match(r'^\| P\d\d ',line):
            _,name,reason,relation,_ = line.split('|')
            code = name[2:4]
            lines = [int(x) for x in re.findall(r'L(\d+)',relation)]
            dest = catalog['practices'][code]
            if sorted(lines)!=sorted(links[code]) or dest not in srcs or int(code) in acts:
                raise ValueError(f'Check P{code} and its reference chapter')
            acts[int(code)] = dict(name=name[4:].strip(),link=dest,text=reason.strip(),lines=lines)
        if not line.startswith('| [L'):
            continue
        _,entry,typ,owner,ps,_ = line.split('|')
        n = int(entry[3:6])
        source_url = entry.split('](')[1].split(')')[0]
        stage,kind,_,_,_,_,path,_ = rows[n]
        if (n in cards or source_url!=facts['sourceBase']+path or
                typ.strip()!={'Artifact':'工作产物','Outcome':'过程结果'}[kind] or
                sorted(int(x) for x in re.findall(r'P(\d\d)',ps))!=sorted(reverse[n])):
            raise ValueError(f'Wrong result relationship L{n}')
        _,body = selected[f'aws-l{n}']
        body = body.split('</summary>',1)[1].strip()
        if not all(t in body for t in ['用途','工作依据与内容','完成条件','使用与交接','加速路径']):
            raise ValueError(f'Incomplete detail L{n}')
        people = sorted(owners[n],key=lambda i:owner.find(roles[i][0]))
        if (people and people[0]!=owners[n][0]) or any(roles[i][0] not in owner for i in people):
            raise ValueError(f'Wrong owner L{n}')
        def local_reference(match):
            label,path,anchor = match.groups()
            if not anchor.startswith('aws-l'):
                return match[0]
            target = int(anchor[5:])
            if target not in rows or not path.endswith('/'+facts['phases'][rows[target][0]-1].lower()+'.html'):
                raise ValueError('Unknown result route: '+anchor)
            return f'[{label}](#L{target})'
        body = LEGACY.sub(local_reference,body)
        legacy = LEGACY.findall(body.split('[流程表第 ')[0])
        phase_id=f'aws-{stage}-'+facts['phases'][stage-1].lower()
        if sorted((l,h,routes.get('role-'+u.split('/')[-1][:-5])) for l,u,h in legacy)!=sorted(
                (roles[i][0],phase_id,'role-'+str(i+1)) for i in people):
            raise ValueError(f'L{n} unexpected role or phase')
        # Replace legacy responsibility rows by the same-edition, stage-specific links in the theme.
        body = re.sub(r'^(?:主责|共同确认)　.*?(?=\[流程表第 )','',body,flags=re.M)
        if LEGACY.search(body):
            raise ValueError(f'Stale role link L{n}')
        cards[n] = dict(id=n,title=entry.split(']')[0][6:].strip(),type=typ.strip(),
                        stage=stage-1,people=[[i+1,roles[i][0]] for i in people],
                        pr=sorted(reverse[n]),text=body,source=source_url,note=notes.get(str(n)))
    if len(cards)!=286 or len(acts)!=30:
        raise ValueError('Card or practice index incomplete')
    return cards,acts


def read_book(source=SOURCE):
    catalog = read_json(source/'contents.json')
    ids = [k for name,section,items in catalog['groups'] for k in items]
    files = {p.stem:p for p in (source/'chapters').glob('*.md')}
    expected = {s['id'] for s in read_json(source/'references/manuscripts.json')}
    if (len(expected)!=55 or len(ids)!=len(set(ids)) or set(ids)!=set(files)
            or catalog.get('footerOnly')!=['changes'] or 'changes' in ids
            or set(files)!=expected|{'glossary','refs'} or len(set(catalog['order']))!=len(catalog['order'])
            or not set(catalog['order'])<=set(files)):
        raise ValueError('Chapter source and navigation differ')
    srcs = {k:files[k].read_text(encoding='utf8').strip() for k in sorted(files)}
    for k,v in srcs.items():
        if not v.startswith('# ') or re.search(r'library-file:|chatgpt\.com/space|Sentinel_|page_[a-f0-9]{32}|<script|<iframe|[A-Z]:\\Users\\',v,re.I):
            raise ValueError('Invalid public source: '+k)
    cards,acts = records(source,srcs,catalog)
    return dict(srcs=srcs,cards=cards,acts=acts,stages=catalog['phases'],roles=catalog['roles'],catalog=catalog)


def lecture_title():
    """A null selection never opens slide sources or the historical PDF."""
    title = read_json(SOURCE / 'publication.json')['presentation']
    if title is not None and (not isinstance(title, str) or not title.strip() or '\\n' in title):
        raise ValueError('Expected a lecture title or null')
    return title


def selected_lecture(title, drafts):
    if title is None:
        return {}
    expected = read_json(TALK/'manifest.json')
    if not slides() or manifest(drafts) != expected:
        raise ValueError('Lecture inputs or outputs changed. Remake and review the lecture.')
    return expected['files']


def slides():
    return read_json(SOURCE / 'lecture.json')


def manifest(book):
    inputs = [SOURCE/'publication.json', SOURCE/'lecture.json', SOURCE/'contents.json', Path('scripts/edition_lecture.py'),
              Path('scripts/edition_figures.cjs'), *sorted((SOURCE/'figures').glob('*.svg'))]
    if 'srcs' in book:
        book = book['srcs']
    sources = {str(p.as_posix()): sha256(p.read_bytes().replace(b'\r\n', b'\n')).hexdigest() for p in inputs}
    # Includes selected, resolved card bodies. Changes to an unrelated 1.0 file don't affect the talk.
    sources.update({p.as_posix():digest(p) for p in (SOURCE/'references').glob('*') if p.is_file()})
    sources.update({name + '.md': sha256(text.encode('utf-8')).hexdigest() for name, text in book.items()})
    paths = ['presentation.pdf', *(f'slides/{i:02}.webp' for i in range(1, len(slides())+1))]
    return {'version': '2.0', 'inputs': sources,
            'files': {file: sha256((TALK/file).read_bytes()).hexdigest() for file in paths}}


def identity():
    from datetime import datetime, timedelta, timezone
    from os import environ as env
    import subprocess
    rev = subprocess.check_output(['git','rev-parse','HEAD']).decode('ascii').strip()
    repo = 'irideas/product-agent-team-book'
    if env.get('GITHUB_ACTIONS') != 'true':
        dirty = subprocess.check_output(['git','status','--porcelain'])
        mark = ' · 含未提交改动' if dirty else ''
        return dict(edition='2.0', sha=rev, label='2.0 · 候选 '+rev[:10]+mark, anchor='candidate-'+rev)
    if not (env['GITHUB_SHA'] == rev and env['GITHUB_EVENT_NAME'] == 'workflow_dispatch'
            and env['GITHUB_REF'] == 'refs/heads/main' and env['GITHUB_REPOSITORY'] == repo
            and env['GITHUB_WORKFLOW_REF'] == repo+'/.github/workflows/build.yml@refs/heads/main'):
        raise ValueError('Select an exact main commit in the publication workflow')
    run, attempt = int(env['GITHUB_RUN_ID']), int(env['GITHUB_RUN_ATTEMPT'])
    now = datetime.now(timezone(timedelta(hours=8))).replace(microsecond=0)
    return dict(edition='2.0', sha=rev, run=run, attempt=attempt, built=now.isoformat(),
                label=f'2.0 · Build {now:%Y-%m-%d %H:%M} 北京时间 · {run}.{attempt}',
                anchor=f'build-{run}-{attempt}')


def empty_generated(folder):
    # Both names are ignored, project-owned build outputs. Never follow a redirected directory.
    if (folder not in (OUTPUT, REVIEW) or folder.resolve() != Path.cwd()/folder
            or folder.is_symlink() or getattr(folder, 'is_junction', lambda: False)()):
        raise ValueError('Unexpected build destination')
    if folder.exists():
        shutil.rmtree(folder)
    folder.mkdir(parents=True)


def digest(path):
    raw = path.read_bytes()
    return sha256(raw if path.suffix in ('.png','.pdf') else raw.replace(b'\r\n',b'\n')).hexdigest()


def inputs(book):
    """Only selected sources are dependencies. Review outputs never act as build inputs."""
    used = {p for text in book['srcs'].values() for p in re.findall(r'!\[.*?\]\(assets/([-\w.]+)\)',text)}
    diagrams = list((SOURCE/'figures/sources').glob('*.mmd'))
    if len(used)!=45 or len(diagrams)!=36:
        raise ValueError('Artwork selection changed')
    figs = [SOURCE/'figures'/p for p in sorted(used)]
    for p in figs:
        if p.suffix=='.svg':
            root = ET.parse(p).getroot()
            if not root.get('viewBox') or re.search(r'<script|\bon\w+=|(?:href|src)="(?:https?:|file:)',p.read_text(encoding='utf-8'),re.I):
                raise ValueError('Non-portable artwork: '+p.name)
    for p in diagrams:
        svg = p.parent.parent/(p.stem+'.svg')
        if svg not in figs or 'sha256:'+digest(p) not in svg.read_text(encoding='utf-8'):
            raise ValueError('Update and review drawing: '+p.stem)
    paths = figs + diagrams + [SOURCE/n for n in ('publication.json','contents.json')]
    for folder in ['references','materials','chapters','.vitepress']:
        paths.extend(p for p in (SOURCE/folder).rglob('*') if p.is_file())
    paths.extend(Path('scripts').glob('edition_*.py'))
    paths.extend(map(Path,['scripts/edition_flow.cjs','scripts/frozen_site.py','changes/2.0.md',
                           'package-lock.json','package.json']))
    return {p.as_posix():digest(p) for p in sorted(paths)},figs


def material_zip(path,book):
    files = sorted(p for p in (SOURCE/'materials').rglob('*') if p.is_file())
    if len(files)!=16:
        raise ValueError('Versioned reading material set changed')
    with ZipFile(path,'w') as package:
        for item in files:
            if digest(item) not in book['srcs']['formalSrc']:
                raise ValueError('Versioned material differs: '+item.name)
            name = item.relative_to(SOURCE/'materials').as_posix()
            info = ZipInfo(name)
            info.create_system=3
            package.writestr(info,item.read_bytes().replace(b'\r\n',b'\n'),ZIP_DEFLATED)


def stage():
    info = identity()
    book = read_book()
    sources,figs = inputs(book)
    info['sourceDigest'] = sha256(json.dumps(sources,sort_keys=True).encode('utf-8')).hexdigest()
    info['production'] = 'run' in info
    if not info['production']:
        info['label'] = '2.0 · 本地候选 '+info['sourceDigest'][:12]
        info['anchor'] = 'candidate-'+info['sourceDigest'][:12]
    info['presentation'] = lecture_title()
    files = selected_lecture(info['presentation'], book['srcs'])
    if files:
        # A selected lecture must address the current book, never a retired route.
        lesson = ['# '+info['presentation'], '[取得同版宣讲 PDF](downloads/presentation.pdf)']
        for i,(key,title,ref,question,*points) in enumerate(slides(),1):
            if ref.split('-h')[0] not in book['srcs']:
                raise ValueError('Choose an in-book lecture target: '+ref)
            lesson.extend([f'## {i:02}　{title}',f'![第 {i} 页　{title}](slides/{i:02}.webp)',
                           question, *points, f'[查阅正文](#{ref})'])
        book['srcs']['presentation']='\n\n'.join(lesson)
        book['catalog']['groups'].append(['宣讲',4,['presentation']])
        book['lecturePages']=len(slides())
    info['inputs'] = sources
    info['sources'] = read_json(SOURCE/'references/manuscripts.json')
    empty_generated(OUTPUT)
    shutil.copytree(SOURCE/'.vitepress', OUTPUT/'.vitepress')
    public = OUTPUT/'public'
    (public/'assets').mkdir(parents=True)
    for p in figs:
        shutil.copyfile(p, public/'assets'/p.name)
    material_zip(public/'versioned-reading.zip',book)
    for name in files:
        path=public/name if '/' in name else public/'downloads'/name
        path.parent.mkdir(exist_ok=True)
        shutil.copyfile(TALK/name,path)
    label,anchor,rev = info['label'],info['anchor'],info['sha']
    repo = 'https://github.com/irideas/product-agent-team-book'
    record = f'## {label}\n\n[构建基线 {rev[:10]}]({repo}/tree/{rev})'
    if 'run' in info:
        record += f"　·　[构建记录]({repo}/actions/runs/{info['run']}/attempts/{info['attempt']})"
    else:
        record += '　·　本地未发行，包含尚未合入的修改。'
    record += '\n\n构建时间只标识制作。开放范围和实际服务须另核。'
    changes = Path('changes/2.0.md').read_text(encoding='utf-8')
    book['srcs']['changes'] = changes.replace('\n\n','\n\n'+record+'\n\n',1)
    info['lecturePages']=book.get('lecturePages',0)
    (OUTPUT/'index.md').write_text('# '+book['catalog']['title']+'\n',encoding='utf8')
    for p,obj in [(OUTPUT/'prepared.json',book),(public/'build.json',info)]:
        p.write_bytes((json.dumps(obj,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
    print(label, len(book['srcs']), 'sources + references', len(figs), 'illustrations')


def prior_citations(edition):
    """Resolve issued fragments against the exact former text, outside the current reading tree."""
    history = read_json(SOURCE/'references/prior-citations.json')
    repo = 'https://github.com/irideas/product-agent-team-book/blob/' + history['revision']
    for slug, anchors in history['chapters'].items():
        path = edition / (slug + '.html')
        if path.exists():
            raise ValueError(f'Address {slug} already in use. Resolve previous citations first.')
        original = f'{repo}/src/edition-2/{slug}.md?plain=1'
        lines = ''.join(f'<li id="{key}"><a href="{original}#L{num}">{key} · 原稿第 {num} 行</a></li>'
                        for key, num in anchors.items())
        html = ('<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
                '<meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">'
                '<title>旧版引文 · 2.0</title><style>body{max-width:36em;margin:3rem auto;padding:0 1rem;'
                'font:18px/1.9 system-ui}a{color:#075e99}li:target{background:#fff3e8;outline:2px solid #a33e08}</style>'
                '<h1>此章已经退出当前读本</h1><p>原引文属于 2.0 的早期稿件。若从旧 PDF 或书签来，'
                '选中相应段落可核对当时的文字。历史原稿仅供追溯。</p>'
                f'<p><a href="/2.0/">阅读当前正文</a> · <a href="{original}">查看早期原稿</a></p>'
                f'<ul>{lines}</ul></html>')
        path.write_bytes(html.encode('utf-8'))


def issued_routes(edition):
    """Route issued 2.0 bookmarks without including superseded articles in the new edition."""
    routes = read_json(SOURCE/'references/issued.json')
    order = ['discover','define','design','plan','build','verify','launch','operate','iterate']
    for slug,chapter in routes.items():
        if slug=='index':
            continue
        page = edition/(slug+'.html')
        if page.exists():
            raise ValueError(f'Duplicate historical route {slug}')
        chapter_href='./#'+chapter
        anchor = {stage:'rr-'+chapter[5:]+'-'+str(i) for i,stage in enumerate(order)} if chapter.startswith('role-') else {}
        extra = ('<script>const h=location.hash.slice(1),sub='+json.dumps(anchor)+';'
                 'let id=/^aws-l[0-9]+$/.test(h)?"L"+h.slice(5):'
                 '/^practice-[0-9]{2}$/.test(h)?"method-P"+h.slice(-2):'
                 'Object.hasOwn(sub,h)?sub[h]:h.startsWith("build-")?h:"'+chapter+'";'
                 'location.replace("./#"+encodeURIComponent(id))</script>')
        page.write_bytes(('<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
                         '<meta name="robots" content="noindex"><title>2.0 原引文</title>'
                         f'<a href="{chapter_href}">阅读本版对应内容</a> · '
                         '<a href="https://github.com/irideas/product-agent-team-book/blob/'
                         f'7a7f053d4fcf0b2984172376852313457c171456/src/edition-2/{slug}.md">'
                         '查当时原稿</a>'+extra+'</html>').encode('utf-8'))


def finish():
    from edition_reader import export
    dist = OUTPUT/'.vitepress/dist'
    info = read_json(dist/'build.json')
    current=identity()
    if (info['inputs'] != inputs(read_book())[0] or info['sha'] != current['sha']
            or info['presentation'] != lecture_title() or info['production'] != ('run' in current)
            or any(info.get(k)!=current.get(k) for k in ('run','attempt'))):
        raise ValueError('Inputs or build mode changed during assembly')
    empty_generated(REVIEW)
    site = REVIEW/'site'
    edition = site/'2.0'
    shutil.copytree(dist,edition)
    mount(site)
    prior_citations(edition)
    issued_routes(edition)
    if info['presentation']:
        files=selected_lecture(info['presentation'],read_book()['srcs'])
        for name,expected in files.items():
            path=edition/name if '/' in name else edition/'downloads'/name
            if sha256(path.read_bytes()).hexdigest()!=expected:
                raise ValueError('Staged lecture changed: '+name)
        shutil.copyfile(TALK/'manifest.json', REVIEW/'lecture.json')
        shutil.copyfile(edition/'downloads/presentation.pdf', REVIEW/'presentation.pdf')
    elif (edition/'slides').exists() or (edition/'downloads/presentation.pdf').exists() or (edition/'presentation.html').exists():
        raise ValueError('Unselected lecture in current edition')
    export(edition,REVIEW,info)
    listing = ''.join(f'{sha256(p.read_bytes()).hexdigest()}  {p.relative_to(REVIEW).as_posix()}\n'
                      for p in sorted(REVIEW.rglob('*')) if p.is_file())
    (REVIEW/'SHA256SUMS').write_bytes(listing.encode('utf-8'))
    print('Review manifest:',len(listing.splitlines()),'files')


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1].split('=', 1)[0] == '--local':
        import os
        if os.getenv('GITHUB_ACTIONS')=='true':
            raise ValueError('Local preview only')
        flag = sys.argv.pop(1)
        name = '03' if flag == '--local' else flag.split('=', 1)[1]
        if not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,39}', name):
            raise ValueError('Expected a local run name, not a path')
        base = Path('build') / ('local-' + name)
        OUTPUT, REVIEW = base / 'edition-2', base / 'review'
        if flag != '--local' and (REVIEW.exists() or (not sys.argv[1:] and OUTPUT.exists())):
            raise ValueError('Choose another local run name to preserve earlier outputs')
    if sys.argv[1:] == ['--finish']:
        finish()
    elif not sys.argv[1:]:
        stage()
    else:
        raise SystemExit('usage: edition_book.py [--local] [--finish]')
