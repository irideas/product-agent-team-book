"""Preview the selected site, including root and versioned links, on loopback."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Preview(ThreadingHTTPServer):
    # The cover and /2.0/ can request fonts, styles, SVG and JS concurrently.
    request_queue_size = 128


if __name__ == "__main__":
    path = Path("build/review/site")
    if not (path / "index.html").is_file():
        raise SystemExit("Build the review site first")
    with Preview(("127.0.0.1", 4173), partial(SimpleHTTPRequestHandler, directory=str(path))) as server:
        print("Local review: http://127.0.0.1:4173/", flush=True)
        server.serve_forever()
