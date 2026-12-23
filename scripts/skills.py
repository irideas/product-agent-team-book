"""Package selected Dots skills, then project the fixed members into the reading site."""
from datetime import date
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
if len(ITEMS) != 2 or {i['id'] for i in ITEMS} != {'dots-collaboration-improvement', 'dots-delegate-collaboration'}:
    raise ValueError('Expected the two independent Dots skills')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def bundle(item, create=False):
    name = item["id"]
    published = date.fromisoformat(item["published"]).isoformat()
    source = BASE / "skills" / name
    files = {p.relative_to(source).as_posix(): p.read_bytes()
             for p in sorted(source.rglob("*"), key=lambda f: f.as_posix()) if p.is_file()}
    if item["files"][:1] != ["SKILL.md"] or len(files) != len(item["files"]) or set(item["files"]) != files.keys() or any(not n.endswith(".md") for n in files):
        raise ValueError(f"Review package contents for {name}")
    metadata = files["SKILL.md"].decode().split("---",2)[1]
    if f'name: {name}\n' not in metadata or re.search(r"^\s*version:", metadata, re.M):
        raise ValueError(f"Metadata conflict: {name}")
    out = ARCHIVE / name
    archive = out / f"{name}.zip"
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
        record = dict(id=name, published=published, file=archive.name, sha256=digest(data), bytes=len(data),
                      inputs={p: digest(b) for p,b in files.items()})
        out.mkdir(parents=True, exist_ok=True)
        for path, content in [(archive,data),(manifest,(json.dumps(record,indent=2)+"\n").encode())]:
            if not path.exists() or path.read_bytes() != content:
                path.write_bytes(content)
    record = json.loads(manifest.read_text())
    with ZipFile(archive) as z:
        if (record["id"] != name or record["published"] != published or record["file"] != archive.name or archive.stat().st_size != record["bytes"] or
                digest(archive.read_bytes()) != record["sha256"] or
                record["inputs"] != {p:digest(b) for p,b in files.items()} or
                z.namelist() != [name+"/"+rel for rel in files] or
                any(z.read(name+"/"+rel) != data for rel,data in files.items())):
            raise ValueError(f"Source and archive differ: {name}")
    return archive, record, files


def viewer(item, files):
    names = item["files"]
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
            preview = preview.replace("]("+relative+")", "](#"+ref+")").replace("](./"+relative+")", "](#"+ref+")")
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
             "两个用于 ChatGPT Dots 的协作技能。日常交流可以直接选用第一项，承担产品委托时再看第二项。两者都能独立使用。"]
    entries = [dict(text="资源", link="/resources/", id="practice-resources")]
    packages = []
    for item in ITEMS:
        archive, record, files = bundle(item)
        shutil.copyfile(archive, stage/"public/downloads"/archive.name)
        name, title = item["id"], item["title"]
        originals = {rel:files[rel].decode("utf-8") for rel in item["files"]}
        packages.append(dict(**item, filename=archive.name, size=record["bytes"],
                             sha=record["sha256"], originals=originals))
        folder = hub/name
        folder.mkdir()
        entries.append(dict(text=title, link=f"/resources/{name}/", id="skill-"+name))
        info = [item["scene"], item["result"], item["limit"], "发布日期 "+item["published"]]
        lines.extend([f"## [{title}](./{name}/index.md#skill-{name}) {{#choose-{name}}}", *info])
        article, ref = item["source"].split("#")
        body = [f"# {title} {{#skill-{name}}}", *info,
                f"`{name}`　·　ChatGPT Dots　·　[取用条件与下载](#adopt-{name})　·　[书中方法](../../{article}.md#{ref})",
                item["basis"], viewer(item,files),
                f"## 使用条件与下载 {{#adopt-{name}}}",
                f"[下载完整技能包（ZIP，{record['bytes']:,} 字节）](/downloads/{archive.name})。保留目录结构。网站不执行安装，实际可用范围取决于宿主条件与授权。",
                f"SHA-256　`{record['sha256']}`",
                "读者可在自己的项目内部使用、复制、修改和组合随书原创资料。此授权不包括对外再分发或再许可。第三方资料遵循各自许可。",
                "[返回资源](../index.md#practice-resources)"]
        (folder/"index.md").write_text("\n\n".join(body)+"\n")
    (stage/".vitepress"/"packages.json").write_text(json.dumps(packages,ensure_ascii=False))
    (hub/"index.md").write_text("\n\n".join(lines)+"\n")
    return dict(text="资源",id="resources-channel",items=[
        dict(text="资源",id="skill-guides",compact=True,items=entries)])


if __name__ == "__main__" and sys.argv[1:] == ["--package"]:
    for item in ITEMS:
        print(bundle(item, True)[0])
