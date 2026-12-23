"""Project the reference views once into the disposable book tree."""
from collections import Counter, defaultdict
from html import escape
import json
import re


def insert(text, name, value):
    key = f"<!-- joint:{name} -->"
    if text.count(key) != 1:
        raise ValueError(f"Missing or ambiguous slot {key}")
    return text.replace(key, value)


def join_views(stage):
    source = stage / "topics/roles"
    dest = stage / "lookup"
    facts = json.loads((source / "data/primary-owners.json").read_text())
    # The Presentation uses the same first paragraph in each overview section.
    sections = (source / "overview.md").read_text().split("\n## ")[1:]
    people, summaries = [], []
    for i, section in enumerate(sections, 1):
        heading, _, content = section.partition("\n\n")
        match = re.fullmatch(r"(.+?)（(.+?)） \{#role-overview-(\d+)\}", heading)
        summary = content.partition("\n\n")[0].strip()
        if not match or int(match[3]) != i or not summary or summary.startswith("["):
            raise ValueError(f"Missing or misplaced role summary {i}")
        people.append((match[1], match[2]))
        summaries.append(summary)
    if [name for name, _ in people] != facts["roles"]:
        raise ValueError("Role names disagree with original classifications")
    tree = json.loads((stage / ".vitepress/chapters.json").read_text())
    group, = (g for t in tree if t["id"] == "reference-channel" for g in t["items"] if g["id"] == "role-guide")
    sections = {c["id"]:c for c in group["items"]}
    paths = sections["role-overviews"]["pages"]
    stages = sections["role-phases"]["pages"]
    if len(paths) != len(people):
        raise ValueError("Role profiles disagree with the overview")
    phases = facts["phases"]
    if [page["id"] for page in stages] != ["roles-"+phase.lower() for phase in phases]:
        raise ValueError("Phase routes disagree with the original cards")
    counts = Counter((row[3], row[0]) for row in facts["rows"])
    totals = Counter(row[0] for row in facts["rows"])
    cells = ['<div class="responsibility-map" role="region" tabindex="0" aria-label="专业角色与阶段主责，窄屏可横向滚动">',
             '<table><caption><span>各专业角色主责的成果卡数</span></caption><thead><tr><th scope="col">专业角色</th>']
    phase_links, profiles = [], []
    for j, phase in enumerate(phases, 1):
        path = ".." + stages[j-1]["link"]
        cells.append(f'<th scope="col"><a href="{path}.html#roles-{phase.lower()}">{phase}</a></th>')
        phase_links.append(f'[{phase}（{totals[j]}）]({path}.md#roles-{phase.lower()})')
    cells.append('<th scope="col">合计</th></tr></thead><tbody>')
    for i, (name, title) in enumerate([*people, ("All roles", "共同签认")], 1):
        # Keep occupational names together when a narrow row label wraps.
        caption = re.sub(r'(设计师|客户成功专业)$', r'<span style="white-space:nowrap">\1</span>', escape(title))
        label = f'{escape(name)}<small>{caption}</small>'
        if name != "All roles":
            p = paths[i-1]
            if p["id"] != f"role-path-{i}" or p["text"] != title + "的跨阶段工作":
                raise ValueError("Unexpected profile order")
            profile = stage / (p["link"].lstrip("/") + ".md")
            rendered = insert(profile.read_text(), f"role-overview-{i}", summaries[i-1])
            profile.write_text(rendered)
            profiles.append(f'[{title}](..{p["link"]}.md#{p["id"]})')
            label = f'<a href="../topics/roles/overview.html#role-overview-{i}">{label}</a>'
        cells.append(f'<tr><th scope="row">{label}</th>')
        total = 0
        for j, phase in enumerate(phases, 1):
            n = counts[name, j]
            total += n
            value = (f'<a class="heat-{min(n,8)}" aria-label="{title} · {phase} · {n} 项主责" '
                     f'href="..{stages[j-1]["link"]}.html#p{j}-r{i}">{n}</a>') if n else "0"
            cells.append(f'<td>{value}</td>')
        cells.append(f'<td>{total}</td></tr>')
    cells.append('<tr><th scope="row">合计</th>')
    cells.extend(f'<td>{totals[j]}</td>' for j in range(1,len(phases)+1))
    cells.append(f'<td>{sum(totals.values())}</td></tr></tbody></table></div>')
    joint = dest / 'roles.md'
    text = insert(joint.read_text(), 'matrix', ''.join(cells))
    text = insert(text, 'profiles', '　·　'.join(profiles))
    joint.write_text(insert(text, 'phases', '　·　'.join(phase_links)))
    practices(stage, phases)


def practices(stage, phases):
    """Keep the association beside its authored practice. Project it only once."""
    main = stage / "development/practices.md"
    index = stage / "lookup/practices.md"
    source = main.read_text()
    view, groups, links = [], [], defaultdict(list)
    pattern = re.compile(r'^## ([A-H])　([^\n]+?) \{#practices-[a-h]\}$|'
                         r'^### (\d\d)　([^\n]+?) \{#practice-\3\}\n\n\*\*目的与适用。\*\* (.+?。).*?'
                         r'(<details id="aws-p\3">\n<summary>.*?</summary>\n(.*?)</details>)', re.M | re.S)

    def project(m):
        letter, title, number, name, goal, block, detail = m.groups()
        if letter:
            anchor = 'practice-index-' + letter.lower()
            groups.append(f'[{letter}　{title}](#{anchor})')
            view.append(f'## {letter}　{title} {{#{anchor}}}')
            return m[0]
        cards = re.findall(r'\.\./topics/roles/([a-z]+)\.md#(aws-l\d+)', detail)
        if not cards or len(set(cards)) != len(cards):
            raise ValueError(f"Missing or duplicate cards in practice {number}")
        for key in cards:
            links[key].append(f'[P{number} {name}](../../lookup/practices.md#aws-p{number})')
        view.extend([f'### {number}　{name} {{#aws-p{number}}}',
                     f'{goal}　[方法与实例](../development/practices.md#practice-{number})',
                     f'<details class="practice-results">\n<summary>关联成果 · {len(cards)} 项</summary>\n\n{detail.strip()}\n\n</details>'])
        jump = f'<span id="aws-p{number}" data-relocated></span>\n\n[查阅关联成果（{len(cards)} 项）](../lookup/practices.md#aws-p{number})'
        return m[0].replace(block, jump)

    main.write_text(pattern.sub(project, source))
    if len(groups) != 8 or sum(map(len,links.values())) != 425:
        raise ValueError("Unexpected practice associations")
    index.write_text(insert(index.read_text(),'practices','\n\n'.join(['　·　'.join(groups), *view])))
    for phase in phases:
        path = stage / f'topics/roles/{phase.lower()}.md'

        def back(m):
            refs = links.pop((phase.lower(),m[2]))
            return m[1].rstrip() + '\n\n**相关实践**　' + '　·　'.join(refs) + '\n\n</details>'

        path.write_text(re.sub(r'(<details class="result-card" id="(aws-l\d+)">.*?)</details>',
                               back, path.read_text(), flags=re.S))
    if links:
        raise ValueError("Practice refers to missing card")
