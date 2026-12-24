"""Assemble the isolated 2.0 reading sample. This is not a publishing command."""
from collections import defaultdict
from functools import cache
from pathlib import Path
import json
import re
import shutil
import subprocess

from lookup import CARD, RELATIONS, card_sources, routes

SOURCE = Path("src/edition-2")
OUTPUT = Path("build/trial-vp")
BOOK = Path("src/book")
FROZEN = "https://github.com/irideas/product-agent-team-book/blob/v1.0/"
REF = re.compile(r'\]\((https://[^)]+)\)')


@cache
def frozen_lines(path):
    """GitHub shows source lines but does not provide VitePress's custom anchors."""
    text = subprocess.check_output(["git", "show", f"v1.0:{path}"], encoding="utf-8")
    return {key: i for i, line in enumerate(text.splitlines(), 1)
            for key in re.findall(r'(?:\{#|\bid=")([\w-]+)', line)}


def read_sample():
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
            for key in used:
                links[key].append("[角色与预算](./roles.md#budget)")
        elif slug == "query":
            for key in used:
                links[key].append("[界定试做范围](./query.md#define)")
        else:
            for key in used:
                links.setdefault(key, [])
        drafts[slug] = REF.sub(lambda m: f"](./cards.md#{urls[m[1]]})" if m[1] in urls else m[0], text)

    cards = {}
    for page in stages:
        def locate(m):
            path, key = m.groups()
            if key in links:
                return f"](#{key})"
            src = (page.parent / path).as_posix()
            return f"]({FROZEN}{src}#L{frozen_lines(src)[key]})"

        for key, _, content in CARD.findall(page.read_text()):
            if key not in links:
                continue
            if page != locations[key]:
                raise ValueError(f"Incorrect reference to {key}")
            title, body = content.strip().removeprefix("<summary>").split("</summary>", 1)
            body = re.sub(r'\]\((\./[\w-]+\.md)#([\w-]+)\)', locate, body.strip())
            back = "　·　".join(links[key])
            cards[key] = f"## {title} {{#{key}}}\n\n{body}" + (f"\n\n回到正文　{back}" if back else "")
    if cards.keys() != links.keys():
        raise ValueError(f"Unresolved references: {links.keys() - cards.keys()}")
    drafts["cards"] = ("# 从成果查专业依据\n\n摘录自 1.0 的专业成果。相关方、共同承担与主责各有依据，"
                       "实际决定权须按项目另查。未迁入的配套原文定位到冻结版，英文原卡链至固定的 AWS 样例。\n\n"
                       + "\n\n".join(cards[key] for key in sorted(cards)))
    return drafts


if __name__ == "__main__":
    drafts = read_sample()
    OUTPUT.mkdir(parents=True, exist_ok=True)
    shutil.copytree(SOURCE / "figures", OUTPUT / "public/figures", dirs_exist_ok=True)
    shutil.copytree(SOURCE / ".vitepress", OUTPUT / ".vitepress", dirs_exist_ok=True)
    for name, text in drafts.items():
        (OUTPUT / f"{name}.md").write_bytes((text.replace("(./figures/", "(/figures/").rstrip()+"\n").encode())
    print(f"Prepared {len(drafts)} reading samples in {OUTPUT}")
