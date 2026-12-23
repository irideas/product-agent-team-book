"""Build a version once, then project the fixed members into the reading site."""
import hashlib
import html
import io
import json
import re
import posixpath
import shutil
import sys
from pathlib import Path
from zipfile import ZipFile, ZipInfo

CHANNEL = "resources"
BASE = Path("src", CHANNEL)
ARCHIVE = Path("artifacts", CHANNEL)
ITEMS = json.loads((BASE / "catalog.json").read_text())
ORDER = ("SKILL.md", "README.md", "assets/handoff.md", "references/example.md")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def bundle(item, create=False):
    name, version = item["id"], item["version"]
    source = BASE / "skills" / name
    files = {p.relative_to(source).as_posix(): p.read_bytes()
             for p in sorted(source.rglob("*"), key=lambda f: f.as_posix()) if p.is_file()}
    if set(item.get("files", ORDER)) != files.keys() or any(not n.endswith(".md") for n in files):
        raise ValueError(f"Review package contents for {name}")
    metadata = files["SKILL.md"].decode().split("---",2)[1]
    if f'name: {name}\n' not in metadata or f'version: "{version}"' not in metadata:
        raise ValueError(f"Metadata conflict: {name}")
    out = ARCHIVE / name / version
    archive = out / f"{name}-{version}.zip"
    manifest = out / "manifest.json"
    if create:
        target = io.BytesIO()
        with ZipFile(target, "w") as z:
            for rel, data in files.items():
                entry = ZipInfo(f"{name}/{rel}")
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                z.writestr(entry, data)
        data = target.getvalue()
        record = dict(version=version, file=archive.name, sha256=digest(data), bytes=len(data),
                      inputs={p: digest(b) for p,b in files.items()})
        out.mkdir(parents=True, exist_ok=True)
        for path, content in [(archive,data),(manifest,(json.dumps(record,indent=2)+"\n").encode())]:
            if not path.exists():
                path.write_bytes(content)
            elif content != path.read_bytes():
                raise ValueError(f"Use a new version for {name}")
    record = json.loads(manifest.read_text())
    with ZipFile(archive) as z:
        if (digest(archive.read_bytes()) != record["sha256"] or
                record["inputs"] != {p:digest(b) for p,b in files.items()} or
                z.namelist() != [name+"/"+rel for rel in files] or
                any(z.read(name+"/"+rel) != data for rel,data in files.items())):
            raise ValueError(f"Source and archive differ: {name}")
    return archive, record, files


def viewer(item, files):
    names = item.get("files", ORDER)
    ids = {p: f'{item["id"]}-file-{i}' for i,p in enumerate(names)}
    tree, panes = [], []
    parent = ""
    for name in names:
        folder, _, label = name.rpartition("/")
        if folder and parent != folder:
            tree.append(f'<span>{html.escape(folder)}/</span>')
        parent = folder
        kind = "nested" if folder else "top"
        anchor = ids[name]
        tree.append(f'<a class="{kind}" href="#{anchor}">{html.escape(label)}</a>')
        raw = files[name].decode()
        if re.search(r"<[a-zA-Z!/]|\{\{|^:::", raw, re.M):
            raise ValueError(f"Review active markup: {name}")
        preview = re.sub(r"\A---\n[\s\S]*?\n---\n", "", raw)
        for path,ref in ids.items():
            relative = posixpath.relpath(path, posixpath.dirname(name) or ".")
            preview = preview.replace("]("+relative+")", "](#"+ref+")")
        lines = []
        for i,line in enumerate(preview.splitlines()):
            if line.startswith("#"):
                line = "##"+line+" {#"+anchor+"-"+str(i)+"}"
            lines.append(line)
        panes.extend([f'<div class="skill-file" id="{anchor}" data-filename="{html.escape(name)}">',
                      '<div class="skill-preview">', "\n".join(lines), "</div>",
                      f'<details class="skill-plain"><summary>{html.escape(name)} 原文</summary><pre class="skill-original" v-pre><code>{html.escape(raw,quote=False).replace(chr(10),"&#10;")}</code></pre></details>', "</div>"])
    return "\n\n".join(['<div class="skill-browser">',
        '<nav class="skill-tree" aria-label="技能包文件"><details open><summary>包内文件</summary>'+"".join(tree)+'</details></nav>',
        '<div class="skill-content">',
        '<div class="skill-tools" hidden><strong></strong><button type="button" data-raw="no">阅读</button><button type="button" data-raw="yes">源码</button><button type="button">复制原文</button><output aria-live="polite"></output></div>',
        *panes, '</div>', '</div>'])


def write(stage):
    hub = stage / CHANNEL
    hub.mkdir(exist_ok=True)
    lines = ["# 资源 {#practice-resources}",
             "选择当前要完成的工作。每项技能可独立使用，打开详情可阅读完整文件、复制原文并取得整包。请先核对方法所需的事实、权限和工作条件。"]
    sections = {
        "协作与接续": ("skills-collaboration", "与个人智能体协作和接续工作", "确认行动范围、向团队交接委托、排除阻碍各有不同的工作前提。"),
        "工程决定与约束": ("skills-engineering", "维护工程决定与约束", "先弄清哪些工程决定对当前范围仍有效。适合静态判断的部分，才考虑如何转为检查规则。"),
        "产品定义与系统设计": ("skills-design", "澄清产品需求与设计系统行为", "需求澄清确定使用者应获得的结果。系统设计说明哪些参与方和系统需要怎样配合才能实现这些结果。")
    }
    groups = {}
    for item in ITEMS:
        group = item.get("group", "协作与接续")
        heading, desc, purpose = sections[group]
        if group not in groups:
            groups[group] = []
            lines.extend([f"## {desc} {{#{heading}}}", purpose])
        entries = groups[group]
        if group == "协作与接续" and not entries:
            entries.append(dict(text="资源",link="/"+CHANNEL+"/",id="practice-resources"))
        archive, record, files = bundle(item)
        shutil.copyfile(archive, stage/"public/downloads"/archive.name)
        name, title = item["id"], item["title"]
        folder = hub/name
        folder.mkdir()
        entries.append(dict(text=title, link=f"/{CHANNEL}/{name}/", id="skill-"+name))
        lines.extend([f"### [{item['label']}](./{name}/index.md#skill-{name}) {{#choose-{name}}}",
                      f"**{title}**　{item['scene']}\n\n适合{item['who']}。可交付{item['result']}"])
        article, ref = item["source"].split("#")
        body = [f"# {title} {{#skill-{name}}}",
                f"**{item['who']}**　{item['scene']}用这项技能形成{item['result']}",
                f"`{name}`　·　{item['version']}　·　中文指令型技能包　·　[取用条件与下载](#adopt-{name})　·　[书中方法](../../{article}.md#{ref})",
                "可按文件操作，也可将完整目录交给支持 Agent Skills 和相对路径的宿主。仅使用项目允许读取的输入。技能不授予操作权限，未证明在特定宿主中自动触发或产生实际收益。",
                viewer(item,files),
                f"## 带回项目 {{#adopt-{name}}}",
                f"[下载完整技能包（ZIP，{record['bytes']:,} 字节）](/downloads/{archive.name})。保留目录结构，先读 README.md，再根据项目条件采用所需随件。",
                f"SHA-256　`{record['sha256']}`",
                "读者可在自己的项目内部使用、复制、修改和组合随书原创资料。此授权不包括对外再分发或再许可。第三方资料遵循各自许可。",
                f"[选择其他技能包](../index.md#{heading})"]
        (folder/"index.md").write_text("\n\n".join(body)+"\n")
    lines.extend(["## 原版随件与其他入口 {#resource-history}",
                  "[按原名查找 0.1 版文件及适用说明](./archive/index.md#resource-archive)。原版附件保留其版本、用途与权利边界。"])
    old = json.loads((ARCHIVE/"legacy-0.1/catalog.json").read_text())
    for key,group in zip(["skills","engineering-tools","worksheets"],dict.fromkeys(i["group"] for i in old)):
        links = []
        for i in old:
            if i["group"] != group:
                continue
            anchor = "kit-"+i["id"]
            links.append(f'<a id="{anchor}" href="./archive/index.html#archive-{anchor}">{i["title"]}</a>')
        lines.append(f'<div class="legacy-resources" id="{key}"><strong>{group} · 0.1</strong>　'+"　·　".join(links)+"</div>")
    lines.append('<span id="resource-slides"></span>\n\n[前往 Presentations](../presentations/index.md#presentations)')
    (hub/"index.md").write_text("\n\n".join(lines)+"\n")
    return dict(text="资源",id="resources-channel",items=[
        dict(text=group, id="skill-guides" if i == 0 else sections[group][0]+"-nav",
             compact=True,items=items) for i,(group,items) in enumerate(groups.items())])


if __name__ == "__main__" and sys.argv[1:] == ["--package"]:
    for item in ITEMS:
        print(bundle(item, True)[0])
