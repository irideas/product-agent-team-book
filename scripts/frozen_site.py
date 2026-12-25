"""Install the independent 1.0 distribution and route surviving citations."""
from hashlib import sha256
from io import BytesIO
import json
import re
import subprocess
from zipfile import ZipFile


# Pinned publication input, never a mutable author tree or a branch tip.
EDITION = "4aa21aa4f42780fff1c5b1c9256879fa6d32e909"
ARCHIVE = "117838716a856f4d948b2fd0eba0c043e7a3be7262ea1bb1f5b388d8f0d11982"

# These names belong only to the frozen edition. Keep all chapter redirects.
FROZEN_ONLY = frozenset({
    "downloads/dots-collaboration-improvement.zip",
    "downloads/dots-delegate-collaboration.zip",
    "downloads/lecture.ppt", "downloads/lecture.pptx", "team-development.pdf",
    *(f"lecture/{n:02}.webp" for n in range(1, 145)),
})


def old_link(path):
    """GitHub Pages cannot see a fragment. Carry the original reference in the browser."""
    target = "/1.0/" + path
    return ('<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>原版引文 · 1.0</title><script>location.replace("'
            + target + '"+location.search+location.hash)</script>'
            '<p><a href="' + target + '">阅读 1.0 原文</a> · '
            '<a href="/2.0/">阅读 2.0</a></p></html>').encode()


def mount(site):
    if subprocess.run(["git", "cat-file", "-e", EDITION + ":site.zip"],
                      stderr=subprocess.DEVNULL).returncode:
        raise ValueError(f"Missing 1.0 distribution. Run git fetch --no-tags origin {EDITION}")
    data = subprocess.check_output(["git", "show", EDITION + ":site.zip"])
    if sha256(data).hexdigest() != ARCHIVE:
        raise ValueError("Unexpected 1.0 distribution")
    with ZipFile(BytesIO(data)) as archive:
        for name in archive.namelist():
            if not re.fullmatch(r"[\w@.-]+(?:/[\w@.-]+)*", name, re.ASCII) or any(
                    part.startswith(".") for part in name.split("/")):
                raise ValueError(f"Unexpected path in 1.0: {name!r}")
            body = archive.read(name)
            target = site / "1.0" / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(body)
            # Preserve issued public citations only. No second app, bundles or search at root.
            if name in {"index.html", "404.html"} or name in FROZEN_ONLY:
                continue
            if name.endswith(".html"):
                body = old_link(name.removesuffix("index.html") if name.endswith("/index.html") else name)
            elif not name.endswith((".svg", ".zip", ".pdf", ".pptx", ".webp")):
                continue
            previous = site / name
            previous.parent.mkdir(parents=True, exist_ok=True)
            previous.write_bytes(body)

    # Serve actual current content even without JS. Keep the established canonical
    # /2.0/ links in issued PDFs, search results, chapter routes and offline readers.
    current = (site / "2.0/index.html").read_text(encoding="utf-8")
    original = (site / "1.0/index.html").read_text(encoding="utf-8")
    old_ids = set(re.findall(r'<a class="book-legacy" id="([\w-]+)"', original))
    old_ids -= set(re.findall(r'\bid="([\w-]+)"', current))
    # The historical cover also supplied redirects for bookmarks into the book map.
    routes = ('<base href="/2.0/"><script>'
              'if(location.search==="?edition=1.0"||'
              + json.dumps(sorted(old_ids)) + '.includes(location.hash.slice(1)))'
              'location.replace("/1.0/"+location.hash);'
              'else location.replace("/2.0/"+location.search+location.hash)'
              '</script>')
    if current.count("<head>") != 1:
        raise ValueError("Unexpected current homepage")
    (site / "index.html").write_text(current.replace("<head>", "<head>" + routes),
                                    encoding="utf-8", newline="\n")
    (site / "404.html").write_bytes((site / "2.0/404.html").read_bytes())
