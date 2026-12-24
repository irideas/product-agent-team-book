"""Mount the reviewed Pages snapshot. Reuse its selected lecture rather than duplicating it."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

HERE = Path("artifacts/editions/1.0")
SLIDES = Path("artifacts/presentations/team-development/edition-f94361759c9a")
MANIFEST = "2e3d1f768140fd30d30ad0722423324bea8372c353d6f085ae5311bb1ebca3d3"


def mount(site):
    listing = (HERE / "SHA256SUMS").read_bytes()
    if sha256(listing).hexdigest() != MANIFEST:
        raise ValueError("Unexpected 1.0 manifest")
    expected = {line[66:]: line[:64] for line in listing.decode().splitlines()}
    with ZipFile(HERE / "site.zip") as z:
        for name, checksum in expected.items():
            if name == "downloads/lecture.pptx":
                data = (SLIDES / "presentation.pptx").read_bytes()
            elif name == "team-development.pdf":
                data = (SLIDES / "presentation.pdf").read_bytes()
            elif name.startswith("lecture/"):
                data = (SLIDES / "slides" / Path(name).name).read_bytes()
            else:
                data = z.read(name)
            if sha256(data).hexdigest() != checksum:
                raise ValueError("Frozen 1.0 mismatch: " + name)
            target = site / name
            if name == "index.html":
                # Only the shared entry needs routing. The original HTML stays in site.zip.
                # Existing fragment links and explicit /index.html still select the frozen cover.
                route = b"""<script>if(location.pathname==='/'&&!location.search&&!location.hash)location.replace('/2.0/')</script>"""
                data = data.replace(b"</head>", route + b"</head>", 1)
                data = data.replace(b"</body>", '<noscript><a href="/2.0/">阅读本书 2.0</a></noscript></body>'.encode(), 1)
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("xb") as file:
                file.write(data)
    print(f"1.0: checked {len(expected)} selected files, routed root entry")
