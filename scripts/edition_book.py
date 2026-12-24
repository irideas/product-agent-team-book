"""Select professional sources and assemble the 2.0 reading tree."""
from collections import defaultdict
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



def add_professional_routes(refs, facts, cards, drafts, links):
    """A is maintained on the original card, R on the role sheet. Neither grants authority."""
    shared = json.loads((refs / "shared-work.json").read_text())
    joint, phases, roles = shared["responsible"], facts["phases"], facts["roles"]
    rows = {r[7]: r for r in facts["rows"]}
    if (shared['revision'] != facts['revision'] or set(joint) != set(roles)
            or any(len(r) != len(set(r)) or set(r) - rows.keys() for r in joint.values())):
        raise ValueError('Unknown, duplicated or differently sourced shared responsibility')

    # A chapter's title identifies the original professional role. Paths and display order may change.
    profiles = {}
    for slug, source in drafts.items():
        title = re.match(r'^# (.+?)（(.+?)） \{#professional-role\}$', source, re.M)
        if title:
            role, name = title.groups()
            if role in profiles or role not in roles:
                raise ValueError(f'Invalid professional role {role}')
            profiles[role] = (slug, name)
    if set(profiles) != set(roles):
        raise ValueError(f'Missing professional roles {set(roles) - profiles.keys()}')

    # Keep the frozen source intact. Link the responsibility line and the
    # return path to the same role and phase, even if its article moves.
    by_card = defaultdict(dict)
    column_names = ['发现','定义','设计','规划','建设','验证与确认','开放','运行','改进']
    table = ['| 专业角色 | ' + ' | '.join(column_names) + ' |',
             '|---|' + '---:|' * len(phases)]
    for role in roles:
        slug, name = profiles[role]
        article = drafts[slug]
        original = re.search(re.escape(facts["sourceBase"]) + r'roles/([a-z-]+)\.md\)', article)
        if not original:
            raise ValueError(f'Missing role source for {role}')
        cells = [f'[{name}](./{slug}.md#professional-role)']
        for stage, phase in enumerate(phases, 1):
            anchor = phase.lower()
            marker = f"<!-- role-work {phase} -->"
            chunk = re.search(rf'^## [^\n]+ {phase} \{{#{anchor}\}}$(.*?)(?=^## |\Z)', article, re.M | re.S)
            if not chunk or marker not in chunk[1] or article.count(marker) != 1:
                raise ValueError(f'Check contribution section {role} / {phase}')
            primary = [n for n,r in rows.items() if r[0] == stage and r[3] == role]
            other = [n for n in joint[role] if rows[n][0] == stage]
            if set(primary) & set(other) or len(primary) != facts['matrix'][role][stage-1]:
                raise ValueError(f'Check primary and shared work {role} / {phase}')
            cells.append(f'[{len(primary)} / {len(other)}](./{slug}.md#{anchor})')
            parts = []
            for duty, numbers in [('主责', primary), ('共同承担', other)]:
                if not numbers:
                    continue
                targets = []
                for n in sorted(numbers):
                    key = f'aws-l{n}'
                    label = cards[key][1].split('<summary>')[1].split('</summary>')[0].split('　·')[0]
                    targets.append(f'[{label}](./cards.md#{key})')
                    prior = (f"/topics/roles/{original[1]}.html", f"aws-{stage}-{anchor}")
                    target = f"./{slug}.md#{anchor}"
                    by_card[key][prior] = (duty, target)
                    links[key].append(f'[{name}（{duty}）]({target})')
                parts.append(f'**{duty}**　' + '、'.join(targets) + '。')
            article = article.replace(marker, '\n\n'.join(parts))
        drafts[slug] = article
        table.append('| ' + ' | '.join(cells) + ' |')
    for key, (phase, body) in cards.items():
        expected = by_card[key].copy()
        duties = []

        def link_member(match):
            label, path, anchor = match.groups()
            if not re.fullmatch(r'aws-\d+-[a-z-]+', anchor):
                return match[0]  # a related card, resolved in read_book
            if (path, anchor) not in expected:
                raise ValueError(f'{key} has unexpected role or phase: {path}#{anchor}')
            duty, target = expected.pop((path, anchor))
            duties.append(duty)
            return f'[{label}]({target})'

        cards[key] = (phase, LEGACY.sub(link_member, body))
        if expected or (duties and duties[0] != '主责'):
            raise ValueError(f'{key} must give the primary and shared roles for this phase')

    marker = '<!-- role-distribution -->'
    if drafts['contributions'].count(marker) != 1:
        raise ValueError('Check contribution table location')
    drafts['contributions'] = drafts['contributions'].replace(marker, '\n'.join(table))


def read_book(source=SOURCE):
    refs = source / "references"
    facts = json.loads((refs / "primary-owners.json").read_text())
    cards = selected_cards((refs / "results.md").read_text(), facts)
    urls = {facts["sourceBase"] + row[6]: f"aws-l{row[7]}" for row in facts["rows"]}
    methods = json.loads((refs / "practice-links.json").read_text())
    expected = {}
    known = set(urls.values())
    for number, lines in methods.items():
        targets = {f"aws-l{n}" for n in lines}
        if len(targets) != len(lines) or targets - known:
            raise ValueError(f"Check P{number} targets: {targets - known}")
        expected[number] = targets

    drafts = {path.stem: path.read_text() for path in sorted(source.glob("*.md"))}
    links = defaultdict(list)
    in_use = set()
    for slug, text in drafts.items():
        used = {urls[url] for url in REF.findall(text) if url in urls}
        method = re.search(r'^# .*?\{#practice-(\d\d)\}$', text, re.M)
        if method:
            number = method[1]
            if number in in_use or number not in expected or used != expected[number]:
                raise ValueError(f"Check P{number} against original method: {used ^ expected.get(number, set())}")
            in_use.add(number)
            for key in used:
                links[key].append(f"[P{number}](./{slug}.md#practice-{number})")
        elif slug == "roles":
            anchors = set()
            part = None
            for row in text.splitlines():
                heading = re.search(r'^## (.+?) \{#([\w-]+)\}$', row)
                if heading:
                    part = heading.groups()
                anchor = re.search(r'id="(design-[a-z]+)"', row)
                if anchor:
                    label = row.split("</span>")[1].split(" · ")[0]
                    if anchor[1] in anchors or label not in facts["roles"]:
                        raise ValueError(f"Duplicate anchor or unknown role: {anchor[1]} ({label})")
                    anchors.add(anchor[1])
                    for url in REF.findall(row):
                        links[urls[url]].append(f"[{label}](./roles.md#{anchor[1]})")
                elif part:
                    for url in REF.findall(row):
                        if url in urls:
                            links[urls[url]].append(f"[{part[0]}](./roles.md#{part[1]})")
        else:
            for key in used:
                links.setdefault(key, [])
        drafts[slug] = REF.sub(lambda m: f"](./cards.md#{urls[m[1]]})" if m[1] in urls else m[0], text)

    add_professional_routes(refs, facts, cards, drafts, links)

    def locate(m):
        text, path, key = m.groups()
        if key in links:
            return f"[{text}](#{key})"
        return f'<a href="/1.0{path}#{key}" target="_blank" rel="noopener">{text}（1.0）</a>'

    rendered = {}
    for key, (_, content) in cards.items():
        title, body = content.strip().removeprefix("<summary>").split("</summary>", 1)
        body = LEGACY.sub(locate, body.strip())
        back = "　·　".join(links.get(key, []))
        rendered[key] = f"### {title} {{#{key}}}\n\n{body}" + (f"\n\n回到正文　{back}" if back else "")
    if cards.keys() != links.keys():
        raise ValueError(f"Check the edition selection: {links.keys() ^ cards.keys()}")
    groups = []
    for phase in facts["phases"]:
        rows = [rendered[k] for k in sorted(cards) if cards[k][0] == phase]
        if rows:
            groups.extend([f"## {phase} {{#results-{phase.lower()}}}", *rows])
    drafts["cards"] = (f"# 从成果查专业依据\n\n本版沿用固定 AWS 样例的 {len(cards)} 份成果解读。相关方、共同承担与主责各有依据，"
                       "从[角色与阶段](./contributions.md#distribution)对照专业分工。实际决定权须按项目另查。英文原卡链至固定的 AWS 样例。\n\n"
                       + "\n\n".join(groups))
    return drafts


def lecture_title():
    """A null selection never opens slide sources or the historical PDF."""
    title = json.loads((SOURCE / 'publication.json').read_text())['presentation']
    if title is not None and (not isinstance(title, str) or not title.strip() or '\\n' in title):
        raise ValueError('Expected a lecture title or null')
    return title


def selected_lecture(title, drafts):
    if title is None:
        return {}
    expected = json.loads((TALK/'manifest.json').read_text())
    if not slides() or manifest(drafts) != expected:
        raise ValueError('Lecture inputs or outputs changed. Remake and review the lecture.')
    return expected['files']


def slides():
    return json.loads((SOURCE / 'lecture.json').read_text())


def manifest(book):
    inputs = [SOURCE/'publication.json', SOURCE/'lecture.json', SOURCE/'contents.json', Path('scripts/edition_lecture.py'),
              Path('scripts/edition_figures.cjs'), *sorted((SOURCE/'figures').glob('*.svg'))]
    sources = {str(p.as_posix()): sha256(p.read_bytes().replace(b'\r\n', b'\n')).hexdigest() for p in inputs}
    # Includes selected, resolved card bodies. Changes to an unrelated 1.0 file don't affect the talk.
    sources.update({name + '.md': sha256(text.encode()).hexdigest() for name, text in book.items()})
    paths = ['presentation.pdf', *(f'slides/{i:02}.webp' for i in range(1, len(slides())+1))]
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


def presentation(title):
    chapters = ['# '+title,
                '2.0 · 图像、讲解和原文可分别查阅。在 PDF 中点击任意一页可在线打开相应正文。',
                '<a href="/2.0/downloads/presentation.pdf" download>取得 PDF</a>　·　'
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
    info['presentation'] = lecture_title()
    files = selected_lecture(info['presentation'], drafts)
    order = json.loads((SOURCE/'contents.json').read_text())
    ids = [slug for _, items in order for slug, _ in items]
    if len(ids) != len(set(ids)) or drafts.keys() != set(ids):
        raise ValueError('Resolve missing or repeated chapters')
    empty_generated(OUTPUT)
    shutil.copytree(SOURCE/'.vitepress', OUTPUT/'.vitepress')
    shutil.copyfile(SOURCE/'contents.json', OUTPUT/'contents.json')
    public = OUTPUT/'public'
    shutil.copytree(SOURCE/'figures', public/'figures')
    for name in files:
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
    if files:
        drafts['presentation'] = presentation(info['presentation'])
    # Reserve figure space before navigating to a late fragment on a cold load.
    layout = []
    for figure in sorted((SOURCE/'figures').glob('*.svg')):
        size = re.search(r'viewBox="0 0 (\d+) (\d+)"', figure.read_text())
        if size:
            layout.append(f'.vp-doc img[src$="/figures/{figure.name}"] {{ aspect-ratio:{size[1]}/{size[2]}; }}')
    with (OUTPUT/'.vitepress/theme/style.css').open('a') as file:
        file.write('\n'.join(layout)+'\n')
    in_use = set()
    for slug, text in drafts.items():
        (OUTPUT/(slug+'.md')).write_bytes(text.replace('](./figures/', '](/figures/').encode())
    print(label, len(drafts), 'pages', len(files), 'fixed lecture outputs')


def prior_citations(edition):
    """Resolve issued fragments against the exact former text, outside the current reading tree."""
    history = json.loads((SOURCE/'references/prior-citations.json').read_text())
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
        path.write_bytes(html.encode())


def finish():
    from edition_reader import export
    empty_generated(REVIEW)
    site = REVIEW / 'site'
    shutil.copytree(OUTPUT/'.vitepress/dist', site/'2.0')
    mount(site)
    edition = site/'2.0'
    prior_citations(edition)
    title = json.loads((edition/'build.json').read_text())['presentation']
    if title != lecture_title():
        raise ValueError('Selection changed between preparation and export')
    if title is not None:
        for name, digest in selected_lecture(title, read_book()).items():
            path = edition/name if '/' in name else edition/'downloads'/name
            if sha256(path.read_bytes()).hexdigest() != digest:
                raise ValueError('Staged lecture changed: '+name)
        shutil.copyfile(TALK/'manifest.json', REVIEW/'lecture.json')
    elif (edition/'slides').exists() or (edition/'downloads/presentation.pdf').exists() or (edition/'presentation.html').exists():
        raise ValueError('Unselected lecture in current edition')
    (edition/'downloads').mkdir(exist_ok=True)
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
