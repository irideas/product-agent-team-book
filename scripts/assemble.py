"""Create a disposable VitePress tree from author files and selected editions."""
import json
import re
import shutil
from pathlib import Path
import skills

STAGE = Path("build/stage")
PUBLIC = STAGE / "public"
EDITION = Path("artifacts/presentations/team-development/c4d2210")
LEGACY = skills.ARCHIVE / "legacy-0.1"


def check(folder):
    for path, sha in json.loads((folder/"manifest.json").read_text())["files"].items():
        if skills.digest((folder/path).read_bytes()) != sha:
            raise ValueError(f"Changed fixed file: {path}")


def write(path, text):
    output = STAGE / path
    output.parent.mkdir(exist_ok=True, parents=True)
    output.write_text(text.strip()+"\n")


def presentations():
    check(EDITION)
    shutil.copytree(EDITION/"slides", PUBLIC/"lecture")
    shutil.copyfile(EDITION/"presentation.pdf", PUBLIC/"team-development.pdf")
    shutil.copyfile(EDITION/"presentation.pptx", PUBLIC/"downloads/lecture.pptx")
    raw = (EDITION/"web.md").read_text()
    content = raw.replace("../resources/index.md#practice-resources","../resources/archive/index.md#resource-archive").replace("宣讲", "Presentation").replace("随书实践资料", "原版随件")
    intro = "本版保留 144 页原投影及页码。原版随件仍可按旧链接取得。现行[资源](../resources/index.md#practice-resources)按工作目的选择。"
    content = content.replace("\n\n", "\n\n"+intro+"\n\n",1)
    write("talks/web.md", "---\nsearch: false\n---\n"+content)
    write("presentations/team-development/index.md", content.replace("](../", "](../../"))
    numbers = {anchor:int(n) for n,anchor in re.findall(r"^### (\d+)　.+ \{#(slide-\d+)\}$",raw,re.M)}
    if len(numbers) != 144:
        raise ValueError("Wrong Presentation edition")
    for p in STAGE.rglob("*.md"):
        src = p.read_text()
        mapped = re.sub(r"(\[Presentation )\d+( · [^\n]*?\]\([^)]+/#(slide-\d+)\))",
                        lambda m: m[1]+str(numbers[m[3]])+m[2], src)
        if src != mapped:
            p.write_text(mapped)


def history():
    check(LEGACY)
    lines = ["# 原版随件与现行去向 {#resource-archive}",
             "这里保留原版 0.1 的九份文件，供对照旧书和已有项目。使用新技能请前往[资源](../../resources/index.md#practice-resources)。原版的教学资料、工作页和未实施样件仅按原有用途保留。",
             "读者可以在自己的项目内部使用、复制、修改和组合随书原创资料。此项授权不包括对外再分发或再许可。第三方资料仍遵循各自许可。"]
    groups = iter(["skills","engineering-tools","worksheets"])
    previous = None
    for item in json.loads((LEGACY/"catalog.json").read_text()):
        if previous != item["group"]:
            previous = item["group"]
            lines.append("## "+previous+" {#archive-"+next(groups)+"}")
        name = item["id"]
        path = LEGACY/(name+"-0.1.zip")
        shutil.copy(path,PUBLIC/"downloads")
        chapter, anchor = item["source"].split("#")
        lines.extend([f"### {item['title']} {{#archive-kit-{name}}}", item["use"]+item["limits"],
                      f"[对应书章](../../{chapter}.md#{anchor})　·　[原件 0.1（ZIP）](/downloads/{path.name})"])
        successor = {"lint-adoption":"design-and-adopt-lint-rule", "query-terms":"clarify-product-requirements"}.get(name,name)
        if any(i["id"]==successor for i in skills.ITEMS):
            lines.append(f"[阅读现行技能](../../{skills.CHANNEL}/{successor}/index.md#skill-{successor})")
    lines.extend(["## Presentations {#archive-resource-slides}", "[查看 Presentation](../../presentations/index.md#presentations)"])
    write("resources/archive/index.md", "---\nsearch: false\n---\n"+"\n\n".join(lines))


if __name__ == "__main__":
    for folder in [STAGE, Path("build/review")]:
        if folder.resolve().parent != Path("build").absolute() or folder.is_symlink():
            raise ValueError(f"Unexpected output directory: {folder}")
        if folder.exists():
            shutil.rmtree(folder)
    shutil.copytree("src/book", STAGE, ignore=shutil.ignore_patterns("materials", "models.txt"))
    shutil.copytree("src/site/.vitepress", STAGE/".vitepress")
    shutil.copytree("src/presentations/pages", STAGE/"presentations")
    (PUBLIC/"downloads").mkdir(exist_ok=True)
    history()
    presentations()
    index = STAGE/".vitepress/chapters.json"
    catalog = json.loads(index.read_text())
    catalog.insert(-2, skills.write(STAGE))
    index.write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+"\n")
