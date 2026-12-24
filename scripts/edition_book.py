"""Select professional sources and assemble the 2.0 reading tree."""
from collections import defaultdict
from pathlib import Path
import json
import re
import shutil
import sys
from hashlib import sha256
from frozen_site import mount

from lookup import CARD, RELATIONS, card_sources, routes

SOURCE = Path("src/edition-2")
OUTPUT = Path("build/edition-2")
REVIEW = Path("build/review")
TALK = Path("artifacts/editions/2.0")
BOOK = Path("src/book")
REF = re.compile(r'\]\((https://[^)]+)\)')


def read_book():
    # Resolve author locations using registered chapter identities, never directory order.
    site = Path("src/site")
    pages = {key: BOOK / path.relative_to(site) for key, path in routes(site).items()}
    facts = json.loads((BOOK / "topics/roles/data/primary-owners.json").read_text())
    stages = [pages["roles-" + phase.lower()] for phase in facts["phases"]]
    locations = card_sources(stages, facts)
    urls = {facts["sourceBase"] + row[6]: f"aws-l{row[7]}" for row in facts["rows"]}
    methods = {}
    for page in pages.values():
        if not page.exists():
            continue
        for number, _, refs in RELATIONS.findall(page.read_text()):
            if number in methods:
                raise ValueError(f"Duplicate P{number}")
            methods[number] = set(re.findall(r'#(aws-l\d+)', refs))

    drafts = {path.stem: path.read_text() for path in sorted(SOURCE.glob("*.md"))}
    links = defaultdict(list)
    for slug, text in drafts.items():
        used = {urls[url] for url in REF.findall(text) if url in urls}
        if slug.startswith("p") and slug[1:].isdigit():
            number = slug[1:]
            if used != methods[number] or f"{{#practice-{number}}}" not in text:
                raise ValueError(f"Check P{number} against original method: {used ^ methods[number]}")
            for key in used:
                links[key].append(f"[P{number}](./{slug}.md#practice-{number})")
        elif slug == "roles":
            for row in text.splitlines():
                anchor = re.search(r'id="(design-[a-z]+)"', row)
                if anchor:
                    label = row.split("</span>")[1].split(" · ")[0]
                    for url in REF.findall(row):
                        links[urls[url]].append(f"[{label}](./roles.md#{anchor[1]})")
        elif slug == "query":
            for key in used:
                links[key].append("[界定试做范围](./query.md#define)")
        else:
            for key in used:
                links.setdefault(key, [])
        drafts[slug] = REF.sub(lambda m: f"](./cards.md#{urls[m[1]]})" if m[1] in urls else m[0], text)

    cards = {}
    phases = {}
    for phase, page in zip(facts["phases"], stages):
        def locate(m):
            text, path, key = m.groups()
            if key in links:
                return f"[{text}](#{key})"
            return f'<a href="/topics/roles/{Path(path).stem}.html#{key}" target="_blank" rel="noopener">{text}（1.0）</a>'

        for key, _, content in CARD.findall(page.read_text()):
            if key not in links:
                continue
            if page != locations[key]:
                raise ValueError(f"Incorrect reference to {key}")
            title, body = content.strip().removeprefix("<summary>").split("</summary>", 1)
            body = re.sub(r'\[([^\[\]]+)\]\((\./[\w-]+\.md)#([\w-]+)\)', locate, body.strip())
            back = "　·　".join(links[key])
            phases[key] = phase
            cards[key] = f"### {title} {{#{key}}}\n\n{body}" + (f"\n\n回到正文　{back}" if back else "")
    if len(cards) != 56:
        raise ValueError("Check current edition coverage before changing the selected cards")
    if cards.keys() != links.keys():
        raise ValueError(f"Unresolved references: {links.keys() - cards.keys()}")
    groups = []
    for phase in facts["phases"]:
        rows = [cards[k] for k in sorted(cards) if phases[k] == phase]
        if rows:
            groups.extend([f"## {phase} {{#results-{phase.lower()}}}", *rows])
    drafts["cards"] = ("# 从成果查专业依据\n\n本版沿用固定 AWS 样例的 56 份成果解读。相关方、共同承担与主责各有依据，"
                       "实际决定权须按项目另查。未迁入的配套原文定位到冻结版，英文原卡链至固定的 AWS 样例。\n\n"
                       + "\n\n".join(groups))
    return drafts


def slides():
    return json.loads((SOURCE / 'lecture.json').read_text())


def manifest(book):
    inputs = [SOURCE/'lecture.json', SOURCE/'contents.json', Path('scripts/edition_lecture.py'),
              Path('scripts/edition_figures.cjs'), *sorted((SOURCE/'figures').glob('*.svg'))]
    sources = {str(p.as_posix()): sha256(p.read_bytes().replace(b'\r\n', b'\n')).hexdigest() for p in inputs}
    # Includes selected, resolved card bodies. Changes to an unrelated 1.0 file don't affect the talk.
    sources.update({name + '.md': sha256(text.encode()).hexdigest() for name, text in book.items()})
    paths = ['lecture.pptx', 'presentation.pdf', *(f'slides/{i:02}.webp' for i in range(1, len(slides())+1))]
    return {'version': '2.0', 'inputs': sources,
            'files': {file: sha256((TALK/file).read_bytes()).hexdigest() for file in paths}}


def identity():
    from datetime import datetime, timedelta, timezone
    from os import environ as env
    import subprocess
    rev = subprocess.check_output(['git','rev-parse','HEAD']).decode().strip()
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


def presentation():
    chapters = ['# 能通知大家出发吗？',
                '2.0 · 合成教学推演。图像、讲解和原文可分别查阅。下载文件中点击一页可在线打开相应正文。',
                '<a href="/2.0/downloads/presentation.pdf" download>取得 PDF</a>　·　<a href="/2.0/downloads/lecture.pptx" download>取得 PPTX</a>　·　'
                '<a href="/2.0/downloads/reading.zip" download>取得离线读本 ZIP</a>']
    for i, (key, title, ref, question, *items) in enumerate(slides(), 1):
        slug, _, fragment = ref.partition('#')
        href = f'./{slug}.md' + ('#'+fragment if fragment else '')
        body = items if len(items) == 3 else items[:1]
        chapters += [f'## {i:02}　{title} {{#slide-{key}}}',
                     f'![第 {i} 页　{title}](/slides/{i:02}.webp)',
                     question + ' ' + ' '.join(body) + f' [查阅正文]({href})']
    return '\n\n'.join(chapters)+'\n'


def empty_generated(folder):
    # Both names are ignored, project-owned build outputs. Never follow a redirected directory.
    if (folder not in (OUTPUT, REVIEW) or folder.resolve() != Path.cwd()/folder
            or folder.is_symlink() or getattr(folder, 'is_junction', lambda: False)()):
        raise ValueError('Unexpected build destination')
    if folder.exists():
        shutil.rmtree(folder)
    folder.mkdir(parents=True)


def stage():
    info = identity()
    drafts = read_book()
    expected = json.loads((TALK/'manifest.json').read_text())
    if manifest(drafts) != expected:
        raise ValueError('Lecture inputs or outputs changed. Remake and review the lecture.')
    order = json.loads((SOURCE/'contents.json').read_text())
    ids = [slug for _, items in order for slug, _ in items]
    if len(ids) != len(set(ids)) or drafts.keys() != set(ids):
        raise ValueError('Resolve missing or repeated chapters')
    empty_generated(OUTPUT)
    shutil.copytree(SOURCE/'.vitepress', OUTPUT/'.vitepress')
    shutil.copyfile(SOURCE/'contents.json', OUTPUT/'contents.json')
    public = OUTPUT/'public'
    shutil.copytree(SOURCE/'figures', public/'figures')
    for name in expected['files']:
        dest = public/name if '/' in name else public/'downloads'/name
        dest.parent.mkdir(exist_ok=True)
        shutil.copyfile(TALK/name, dest)
    build = (json.dumps(info, ensure_ascii=False, indent=2)+'\n').encode()
    for path in [public, OUTPUT]:
        (path/'build.json').write_bytes(build)
    label, anchor, rev = info['label'], info['anchor'], info['sha']
    repo = 'https://github.com/irideas/product-agent-team-book'
    record = f'## {label} {{#{anchor}}}\n\n[构建基线 {rev[:10]}]({repo}/tree/{rev})'
    if 'run' in info:
        record += f"　·　[构建记录]({repo}/actions/runs/{info['run']}/attempts/{info['attempt']})"
    record += '\n\n构建时间只标识制作，不表示何时已开放。'
    drafts['changes'] = ('---\nsearch: false\nsidebar: false\nprev: false\nnext: false\n---\n'
                         + Path('changes/2.0.md').read_text().replace('\n\n','\n\n'+record+'\n\n',1))
    drafts['presentation'] = presentation()
    # Reserve figure space before navigating to a late fragment on a cold load.
    layout = []
    for figure in sorted((SOURCE/'figures').glob('*.svg')):
        size = re.search(r'viewBox="0 0 (\d+) (\d+)"', figure.read_text())
        if size:
            layout.append(f'.vp-doc img[src$="/figures/{figure.name}"] {{ aspect-ratio:{size[1]}/{size[2]}; }}')
    with (OUTPUT/'.vitepress/theme/style.css').open('a') as file:
        file.write('\n'.join(layout)+'\n')
    for slug, text in drafts.items():
        (OUTPUT/(slug+'.md')).write_bytes(text.replace('](./figures/', '](/figures/').encode())
    print(label, len(drafts), 'pages', len(expected['files']), 'fixed lecture outputs')


def finish():
    from edition_reader import export
    empty_generated(REVIEW)
    site = REVIEW / 'site'
    mount(site)
    shutil.copytree(OUTPUT/'.vitepress/dist', site/'2.0')
    shutil.copyfile(TALK/'manifest.json', REVIEW/'lecture.json')
    export(site, REVIEW)
    listing = ''.join(f'{sha256(p.read_bytes()).hexdigest()}  {p.relative_to(REVIEW).as_posix()}\n'
                      for p in sorted(REVIEW.rglob('*')) if p.is_file())
    (REVIEW/'SHA256SUMS').write_bytes(listing.encode())
    print('Review manifest:', len(listing.splitlines()), 'files')


if __name__ == '__main__':
    if sys.argv[1:] == ['--finish']:
        finish()
    elif not sys.argv[1:]:
        stage()
    else:
        raise SystemExit('usage: edition_book.py [--finish]')
