"""Project the reference views once into the disposable book tree."""
from collections import Counter, defaultdict
from html import escape
from posixpath import relpath
import json
import re


def insert(text, name, value):
    key = f"<!-- joint:{name} -->"
    if text.count(key) != 1:
        raise ValueError(f"Missing or ambiguous slot {key}")
    return text.replace(key, value)


def routes(stage):
    """Chapter IDs survive moving a page or changing the reading order."""
    pages = {}

    def visit(nodes):
        for node in nodes:
            if "link" in node and not node.get("anchor"):
                key, path = node["id"], node["link"].lstrip("/")
                if key in pages:
                    raise ValueError(f"Duplicate chapter: {key}")
                pages[key] = stage / (path + ("index" if path.endswith("/") else "") + ".md")
            visit(node.get("items", []))
            visit(node.get("pages", []))

    visit(json.loads((stage / ".vitepress/chapters.json").read_text()))
    return pages


def href(src, target):
    path = relpath(target.as_posix(), src.parent.as_posix())
    return path if path.startswith("../") else "./" + path


def role_summaries(overview, names, totals):
    """Read each role's own anchor. Never infer a role from its position."""
    people = {}
    for section in re.split(r"^## ", overview.read_text(), flags=re.M)[1:]:
        heading, _, content = section.partition("\n\n")
        match = re.fullmatch(r"(.+?)（(.+?)） \{#role-overview-([1-9]\d*)\}", heading)
        if not match:
            if "role-overview-" in heading:
                raise ValueError(f"Invalid role heading: {heading}")
            continue
        i = int(match[3])
        summary = content.partition("\n\n")[0].strip()
        if i in people or i > len(names) or names[i-1] != match[1]:
            raise ValueError(f"Duplicate or incorrect role identity: {heading}")
        if not summary or summary.startswith("["):
            raise ValueError(f"Missing summary for role-overview-{i}")
        # The printed A counts are an assertion in the prose, not a second source.
        links = re.findall(r'（(\d+)）\]\([^)]*?#p(\d+)-r(\d+)\)', content)
        shown = sorted((int(j), int(role), int(n)) for n, j, role in links)
        expected = sorted((j, i, n) for (name, j), n in totals.items() if name == match[1])
        if shown != expected:
            raise ValueError(f"Phase counts or links disagree for role-overview-{i}")
        people[i] = (match[1], match[2], summary)
    missing = set(range(1, len(names)+1)) - people.keys()
    if missing:
        raise ValueError(f"Missing role summaries: {sorted(missing)}")
    return people


def join_views(stage):
    pages = routes(stage)
    facts = json.loads((stage / "topics/roles/data/primary-owners.json").read_text())
    overview, joint = pages["role-overviews"], pages["role-reference"]
    # These are the phase and role numbers of the fixed sample, not navigation indices.
    phases = facts["phases"]
    stages = [pages["roles-" + phase.lower()] for phase in phases]
    counts = Counter((row[3], row[0]) for row in facts["rows"])
    people = role_summaries(overview, facts["roles"], counts)
    totals = Counter(row[0] for row in facts["rows"])
    cells = ['<div class="responsibility-map" role="region" tabindex="0" aria-label="专业角色与阶段主责，窄屏可横向滚动">',
             '<table><caption><span>各专业角色主责的成果卡数</span></caption><thead><tr><th scope="col">专业角色</th>']
    phase_links, profiles = [], []
    for j, phase in enumerate(phases, 1):
        path = href(joint, stages[j-1])[:-3]
        cells.append(f'<th scope="col"><a href="{path}.html#roles-{phase.lower()}">{phase}</a></th>')
        phase_links.append(f'[{phase}（{totals[j]}）]({path}.md#roles-{phase.lower()})')
    cells.append('<th scope="col">合计</th></tr></thead><tbody>')
    appendix = {"overview": overview.relative_to(stage).with_suffix("").as_posix(),
                "stages": {j: [name, p.relative_to(stage).as_posix()]
                           for j, (name, p) in enumerate(zip(phases, stages), 1)},
                "roles": {}}
    for i, name in enumerate([*facts["roles"], "All roles"], 1):
        title = people[i][1] if name != "All roles" else "共同签认"
        caption = re.sub(r'(设计师|客户成功专业)$', r'<span style="white-space:nowrap">\1</span>', escape(title))
        label = f'{escape(name)}<small>{caption}</small>'
        if name != "All roles":
            key = f"role-path-{i}"
            profile = pages[key]
            summary = people[i][2]
            if not profile.read_text().startswith(f"# {title}的跨阶段工作 {{#{key}}}"):
                raise ValueError(f"Wrong role profile: {key} in {profile}")
            profile.write_text(insert(profile.read_text(), f"role-overview-{i}", summary))
            profiles.append(f'[{title}]({href(joint, profile)}#{key})')
            url = href(joint, overview.with_suffix(".html"))
            label = f'<a href="{url}#role-overview-{i}">{label}</a>'
            appendix["roles"][i] = {"name": f"{name}（{title}）", "summary": summary,
                                    "counts": {j: counts[name, j] for j in range(1, len(phases)+1) if counts[name, j]}}
        cells.append(f'<tr><th scope="row">{label}</th>')
        total = 0
        for j, phase in enumerate(phases, 1):
            n = counts[name, j]
            total += n
            value = (f'<a class="heat-{min(n,8)}" aria-label="{title} · {phase} · {n} 项主责" '
                     f'href="{href(joint, stages[j-1].with_suffix(".html"))}#p{j}-r{i}">{n}</a>') if n else "0"
            cells.append(f'<td>{value}</td>')
        cells.append(f'<td>{total}</td></tr>')
    cells.append('<tr><th scope="row">合计</th>')
    cells.extend(f'<td>{totals[j]}</td>' for j in range(1,len(phases)+1))
    cells.append(f'<td>{sum(totals.values())}</td></tr></tbody></table></div>')
    text = insert(joint.read_text(), 'matrix', ''.join(cells))
    text = insert(text, 'profiles', '　·　'.join(profiles))
    joint.write_text(insert(text, 'phases', '　·　'.join(phase_links)))
    (stage / ".vitepress/role-appendix.json").write_bytes(
        (json.dumps(appendix, ensure_ascii=False, indent=2) + "\n").encode())
    practices(pages, stages, facts)


CARD = re.compile(r'<details class="result-card" id="(aws-l(\d+))">(.*?)</details>', re.S)
GROUP = re.compile(r'^## ([A-H])　([^\n]+?) \{#practices-([a-h])\}$', re.M)
METHOD = re.compile(r'^#{2,6} (\d\d)　([^\n]+?) \{#practice-\1\}$', re.M)
RELATIONS = re.compile(r'<details id="aws-p(\d\d)" data-group="([A-H])">\n'
                       r'<summary>.*?</summary>\n(.*?)</details>', re.S)


def card_sources(stages, facts):
    """Each card belongs to its own source row, independently of the practice links."""
    cards = {}
    rows = {row[7]: row for row in facts["rows"]}
    if len(rows) != len(facts["rows"]):
        raise ValueError("Duplicate source line in the fixed AWS sample")
    for j, page in enumerate(stages, 1):
        for section in re.split(r'^## ', page.read_text(), flags=re.M):
            heading = section.partition('\n')[0]
            for card in CARD.finditer(section):
                key, line, content = card.groups()
                row = rows.pop(int(line), None)
                if row is None:
                    raise ValueError(f"Unknown or duplicate {key} in {page}")
                phase, kind, _, owner, title, _, path, _ = row
                source = f'{facts["sourceBase"]}AI-PDLC-linear-flow.md#L{line})'
                target = f'（{kind} · [{title}]({facts["sourceBase"]}{path})'
                if (phase != j or heading.split('（', 1)[0].split(' · ', 1)[0] != owner or
                        source not in content or target not in content):
                    raise ValueError(f"{key} in {page} must identify {owner} / {kind} / {path}")
                cards[key] = page
    if rows:
        raise ValueError(f"Missing result cards: {sorted(rows)}")
    return cards


def practices(pages, stages, facts):
    """Keep each association with the method, irrespective of its host chapter."""
    main, index = pages["practices"], pages["practice-reference"]
    cards = card_sources(stages, facts)
    groups, methods, links = {}, {}, defaultdict(list)
    for page in pages.values():
        if not page.exists():  # Presentation is assembled after the authored pages.
            continue
        source = page.read_text()
        for letter, title, anchor in GROUP.findall(source):
            if letter in groups or anchor != letter.lower():
                raise ValueError(f"Duplicate or inconsistent group {letter} in {page}")
            groups[letter] = title
        if "{#practice-" not in source and 'id="aws-p' not in source:
            continue
        headings = list(METHOD.finditer(source))
        if not len(headings) == len(RELATIONS.findall(source)) == source.count('<details id="aws-p'):
            raise ValueError(f"Check method headings and relations in {page}")
        for m in headings:
            number, name = m.groups()
            start = m.end()
            end = re.search(r"^#{1,6} ", source[start:], re.M)
            body = source[start:start+end.start()] if end else source[start:]
            goal = re.match(r"\n\n\*\*目的与适用。\*\* (.+?。)", body)
            sections = list(RELATIONS.finditer(body))
            if (number in methods or not goal or len(sections) != 1 or sections[0][1] != number):
                raise ValueError(f"Duplicate or inconsistent P{number} in {page}")
            section, = sections
            methods[number] = (section[2], page, name, goal[1], section[3])
        if headings:
            def jump_to_results(part):
                number = part[1]
                count = part[3].count("#aws-l")
                return (f'<span id="aws-p{number}" data-relocated></span>\n\n'
                        f'[查阅关联成果（{count} 项）]({href(page, index)}#aws-p{number})')
            page.write_text(RELATIONS.sub(jump_to_results, source))
    bad_groups = set(groups) ^ set("ABCDEFGH")
    bad_methods = set(methods) ^ {f"{i:02}" for i in range(1, 31)}
    if bad_groups or bad_methods:
        raise ValueError(f"Missing or unexpected groups/practices: {bad_groups}, {bad_methods}")

    view, nav, moved = [], [], []
    for letter, title in sorted(groups.items()):
        anchor = 'practice-index-' + letter.lower()
        nav.append(f'[{letter}　{title}](#{anchor})')
        view.append(f'## {letter}　{title} {{#{anchor}}}')
        for number, (group, page, name, goal, detail) in sorted(methods.items()):
            if group != letter:
                continue
            seen = set()

            def link(match):
                key = match[1]
                if key not in cards or key in seen:
                    raise ValueError(f"Unknown or duplicate {key} in P{number}")
                seen.add(key)
                target = cards[key]
                links[key].append(f'[P{number} {name}]({href(target, index)}#aws-p{number})')
                return f']({href(index, target)}#{key})'

            detail = re.sub(r'\]\([^()#\n]*#(aws-l\d+)\)', link, detail.strip())
            if not seen or len(seen) != detail.count('#aws-l'):
                raise ValueError(f"Check card references in P{number}")
            view.extend([f'### {number}　{name} {{#aws-p{number}}}',
                         f'{goal}　[方法与实例]({href(index, page)}#practice-{number})',
                         f'<details class="practice-results">\n<summary>关联成果 · {len(seen)} 项</summary>\n\n{detail}\n\n</details>'])
            if page != main:
                for key, dest in [(f"practice-{number}", page), (f"aws-p{number}", index)]:
                    moved.append(f'<a id="{key}" data-relocated href="{href(main,dest.with_suffix(".html"))}#{key}"></a>')
    if sum(map(len, links.values())) != 425:
        raise ValueError("Unexpected practice associations")
    if moved:
        main.write_text(main.read_text().rstrip() + '\n\n' + '\n'.join(moved) + '\n')
    index.write_text(insert(index.read_text(), 'practices', '\n\n'.join(['　·　'.join(nav), *view])))

    def back(m):
        refs = links.pop(m[1])
        return m[0][:-len('</details>')].rstrip() + '\n\n**相关实践**　' + '　·　'.join(refs) + '\n\n</details>'

    for page in stages:
        page.write_text(CARD.sub(back, page.read_text()))
