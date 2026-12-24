"""Create a disposable VitePress tree from author files and selected editions."""
import json
import re
import shutil
import sys
from pathlib import Path
import skills
from lookup import join_views

STAGE = Path("build/stage")
PUBLIC = STAGE / "public"
PRESENTATION = Path("artifacts/presentations/team-development")
EDITION = PRESENTATION / json.loads((PRESENTATION/"current.json").read_text())["edition"]



def check(folder):
    for path, sha in json.loads((folder/"manifest.json").read_text())["files"].items():
        if skills.digest((folder/path).read_bytes()) != sha:
            raise ValueError(f"Changed fixed file: {path}")


def check_inputs():
    """Run after chapters and generated reference sections have been assembled."""
    inputs = json.loads((EDITION/"manifest.json").read_text())["inputs"]
    required = {"src/presentations/team-development/presentation.txt", "scripts/presentation.py",
                "build/stage/.vitepress/role-appendix.json"}
    missing = required.difference(inputs)
    if missing:
        raise ValueError(f"Incomplete Presentation input list: {sorted(missing)}")
    changed = []
    for name, expected in inputs.items():
        path = Path(name)
        if not path.is_file():
            changed.append(name + " (missing)")
            continue
        data = path.read_bytes()
        if skills.digest(data) == expected:
            continue
        if path.suffix in {".md", ".txt", ".py", ".svg"}:
            lf = data.replace(b"\r\n", b"\n")
            if expected in {skills.digest(lf), skills.digest(lf.replace(b"\n", b"\r\n"))}:
                continue
        changed.append(name)
    if changed:
        raise ValueError("Review changed inputs and rebuild the Presentation:\n" + "\n".join(changed))

def write(path, text):
    output = STAGE / path
    output.parent.mkdir(exist_ok=True, parents=True)
    output.write_text(text.strip()+"\n")


def presentations():
    check(EDITION)
    # Publish only the projections in the selected edition, never adjacent work files.
    (PUBLIC/"lecture").mkdir()
    for name in json.loads((EDITION/"manifest.json").read_text())["files"]:
        if re.fullmatch(r"slides/\d+\.webp", name):
            shutil.copyfile(EDITION/name, PUBLIC/"lecture"/Path(name).name)
    shutil.copyfile(EDITION/"presentation.pdf", PUBLIC/"team-development.pdf")
    shutil.copyfile(EDITION/"presentation.pptx", PUBLIC/"downloads/lecture.pptx")
    raw = (EDITION/"web.md").read_text()
    # Both screen sizes and the offline edition follow the actual order in this edition.
    headings = list(re.finditer(r'^## (.+?) \{#([\w-]+)\}$', raw, re.M))
    sections = []
    for i, heading in enumerate(headings):
        end = headings[i + 1].start() if i + 1 < len(headings) else len(raw)
        pages = re.findall(r'^### (\d+)　', raw[heading.end():end], re.M)
        if pages:
            sections.append(dict(title=heading[1], id=heading[2], start=int(pages[0]), end=int(pages[-1])))
    write(".vitepress/sections.json", json.dumps(sections, ensure_ascii=False))
    content = raw
    write("talks/web.md", "---\nsearch: false\n---\n"+content)
    write("presentations/team-development/index.md", content.replace("](../", "](../../"))
    write("presentations/index.md", '---\nsearch: false\n---\n<span id="presentations"></span><span id="team-development"></span>\n\n'+content)
    numbers = {anchor:int(n) for n,anchor in re.findall(r"^### (\d+)　.+ \{#(slide-\d+)\}$",raw,re.M)}
    if len(numbers) != 144:
        raise ValueError("Wrong Presentation edition")
    for p in STAGE.rglob("*.md"):
        src = p.read_text()
        mapped = re.sub(r"(\[Presentation )\d+( · [^\n]*?\]\([^)]+/#(slide-\d+)\))",
                        lambda m: m[1]+str(numbers[m[3]])+m[2], src)
        if src != mapped:
            p.write_text(mapped)


def model_examples():
    """Read the teaching sources in the book, without producing a separate download."""
    root = Path("src/book/materials/versioned-reading")
    topic = STAGE / "topics/engineering/formal.md"
    marker = "<!-- versioned-reading:sources -->"
    source = topic.read_text()
    if source.count(marker) != 1:
        raise ValueError("Missing formal modelling source location")
    blocks = []
    for stem, label in [("VersionedReading", "在取得时保护"), ("VersionedReadingRace", "先选择、后绑定")]:
        for suffix in ("tla", "cfg"):
            path = root / "model" / (stem + "." + suffix)
            blocks.append(f"<details><summary>{label} · {path.name}</summary>\n\n```text\n{path.read_text().rstrip()}\n```\n\n</details>")
    for path, title in zip(sorted((root/"diagrams").glob("*.mmd")),
                            ["结构与职责", "会话状态", "阅读活动", "错误交错时序"], strict=True):
        blocks.append(f"<details><summary>{title} · Mermaid</summary>\n\n```text\n{path.read_text().rstrip()}\n```\n\n</details>")
    topic.write_text(source.replace(marker, "\n\n".join(blocks)))


if __name__ == "__main__":
    if sys.argv[1:] == ["--check-presentation-inputs"]:
        check_inputs()
        sys.exit(0)
    if sys.argv[1:]:
        sys.exit("Expected no arguments or --check-presentation-inputs")
    for folder in [STAGE, Path("build/review")]:
        if folder.resolve().parent != Path("build").absolute() or folder.is_symlink():
            raise ValueError(f"Unexpected output directory: {folder}")
        if folder.exists():
            shutil.rmtree(folder)
    shutil.copytree("src/book", STAGE, ignore=shutil.ignore_patterns("materials", "models.txt"))
    shutil.copytree("src/site/.vitepress", STAGE/".vitepress")

    (PUBLIC/"downloads").mkdir(exist_ok=True)
    model_examples()
    join_views(STAGE)
    presentations()
    index = STAGE/".vitepress/chapters.json"
    catalog = json.loads(index.read_text())
    catalog.insert(-1, skills.write(STAGE))
    index.write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+"\n")
