"""Check the Pages tar locally, or deploy the reviewed GitHub artifact by ID."""
from hashlib import sha256
from io import BytesIO
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tarfile
import time
import urllib.request
from zipfile import ZipFile


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def manifest(stream):
    files = {}
    with tarfile.open(fileobj=stream, mode="r:") as tar:
        for item in tar:
            if item.isdir():
                continue
            name = item.name.removeprefix("./")
            require(item.isfile() and name not in files and
                    re.fullmatch(r"[\w@.-]+(?:/[\w@.-]+)*", name, re.ASCII) and
                    all(not p.startswith(".") for p in name.split("/")), "Unexpected tar member")
            files[name] = sha256(tar.extractfile(item).read()).hexdigest()
    require("index.html" in files, "Missing home page")
    return "".join(f"{files[p]}  {p}\n" for p in sorted(files)).encode()


def checked(key, pattern):
    value = os.environ[key]
    require(re.fullmatch(pattern, value), "Invalid " + key)
    return value


def deploy():
    require(os.environ.get("GITHUB_EVENT_NAME") == "workflow_dispatch" and
            os.environ.get("GITHUB_REF") == "refs/heads/main", "Manual main dispatch only")
    repo = checked("GITHUB_REPOSITORY", r"[\w.-]+/[\w.-]+")
    sha = checked("REVIEWED_SHA", "[0-9a-f]{40}")
    run_id = int(checked("BUILD_RUN", "[1-9][0-9]*"))
    artifact_id = int(checked("ARTIFACT_ID", "[1-9][0-9]*"))
    archive_hash = checked("ARTIFACT_SHA256", "[0-9a-f]{64}")
    manifest_hash = checked("MANIFEST_SHA256", "[0-9a-f]{64}")
    require(sha == os.environ["GITHUB_SHA"] ==
            subprocess.check_output(["git", "rev-parse", "HEAD"]).decode().strip(), "Wrong checkout")

    def get(endpoint, raw=False):
        data = subprocess.check_output(["gh", "api", f"repos/{repo}/{endpoint}"])
        return data if raw else json.loads(data)

    run = get(f"actions/runs/{run_id}")
    require(run["workflow_id"] == get("actions/workflows/build.yml")["id"] and
            run["event"] == "workflow_dispatch" and run["head_sha"] == sha and
            run["head_branch"] == "main" and run["conclusion"] == "success" and
            run["head_repository"]["full_name"] == repo, "Unexpected build run")
    artifact = get(f"actions/artifacts/{artifact_id}")
    require(artifact["id"] == artifact_id and artifact["name"] == "github-pages" and
            not artifact["expired"] and artifact["workflow_run"]["id"] == run_id and
            artifact["workflow_run"]["head_sha"] == sha and
            artifact["digest"] == "sha256:" + archive_hash, "Unexpected artifact")
    data = get(f"actions/artifacts/{artifact_id}/zip", raw=True)
    require(sha256(data).hexdigest() == archive_hash, "Archive digest mismatch")
    with ZipFile(BytesIO(data)) as z:
        require(z.namelist() == ["artifact.tar"], "Unexpected archive contents")
        listing = manifest(BytesIO(z.read("artifact.tar")))
    require(sha256(listing).hexdigest() == manifest_hash, "Manifest mismatch")
    require(get("git/ref/heads/main")["object"]["sha"] == sha, "Main changed since review")

    # The Pages API takes the artifact ID directly. Never repack or upload it.
    request = urllib.request.Request(os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"], headers={
        "Authorization": "Bearer " + os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"]})
    with urllib.request.urlopen(request, timeout=30) as response:
        token = json.load(response)["value"]
    payload = {"artifact_id": artifact_id, "pages_build_version": sha, "oidc_token": token}
    result = json.loads(subprocess.check_output(
        ["gh", "api", "--method", "POST", f"repos/{repo}/pages/deployments", "--input", "-"],
        input=json.dumps(payload).encode(), stderr=subprocess.DEVNULL))
    deployment = result.get("id") or result["status_url"].rstrip("/").split("/")[-1]
    print(f"Deployment {deployment}, run {run_id}, artifact {artifact_id}, commit {sha}", flush=True)
    for _ in range(90):
        state = get(f"pages/deployments/{deployment}")["status"]
        if state == "succeed":
            with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
                print("page_url=" + result["page_url"], file=output)
            return
        require(state not in {"errored", "failed", "cancelled", "canceled", "deployment_failed"},
                "Pages returned " + state)
        time.sleep(5)
    raise SystemExit("Check deployment status before retrying")


if __name__ == "__main__":
    if len(sys.argv) == 4 and sys.argv[1] == "check":
        with open(sys.argv[2], "rb") as archive:
            require(manifest(archive) == Path(sys.argv[3]).read_bytes(), "Tar differs from dist")
    elif sys.argv[1:] == ["deploy"]:
        deploy()
    else:
        raise SystemExit("Expected check TAR MANIFEST or deploy")
