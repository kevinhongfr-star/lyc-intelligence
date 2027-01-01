#!/usr/bin/env python3
"""Ship the LYC client portal to Vercel and verify it.

The free plan allows 100 API deployments a day; when that is spent Vercel answers
402 api-deployments-free-per-day and nothing can be pushed from any machine until the
reset it returns. This script uploads every file by sha1 first (uploads are not counted),
so the deploy itself is a single small POST.

    python3 deploy_prod.py            # deploy + verify
    python3 deploy_prod.py --dry      # build the manifest and stop
"""
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.request

TEAM = "team_jBiUm19QlNzR1qHSMax3qzTb"
PROJECT = "lyc-client-portal"
ROOT = os.path.dirname(os.path.abspath(__file__))
TOKFILE = os.path.expanduser("~/.lyc/vercel.token")

FILES = [
    "index.html", "vercel.json", "package.json", "lib/portal.js", "api/seed.json",
    "api/data.js", "api/wave.js", "api/feedback.js", "api/login.js", "api/me.js",
    "api/logout.js", "assets/dm-sans-latin.woff2",
    "assets/lyc-lockup.png", "assets/lyc-mark.png", "assets/lyc-wordmark.png",
    "assets/logos/pandrol.png", "assets/logos/apptimber.png", "assets/logos/cmpc.png",
    "assets/logos/mantu.png", "assets/logos/atheneum.png",
]


def token():
    if os.environ.get("VERCEL_TOKEN"):
        return os.environ["VERCEL_TOKEN"]
    with open(TOKFILE) as f:
        return f.read().strip()


TOK = token()


def call(method, path, body=None, headers=None, tries=8, raw=False):
    data = body if raw else (json.dumps(body).encode() if body is not None else None)
    h = {"Authorization": "Bearer " + TOK}
    if not raw:
        h["Content-Type"] = "application/json"
    h.update(headers or {})
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request("https://api.vercel.com" + path, method=method, data=data, headers=h)
            r = urllib.request.urlopen(req, timeout=180)
            txt = r.read().decode()
            return json.loads(txt) if txt.strip() else {}
        except urllib.error.HTTPError as e:
            txt = e.read().decode()[:400]
            if e.code in (500, 502, 503, 429):
                time.sleep(3 + 2 * i)
                last = f"{e.code} {txt}"
                continue
            return {"_status": e.code, "_body": txt}
        except Exception as e:
            time.sleep(3 + 2 * i)
            last = str(e)
    return {"_err": last}


def upload(rel):
    p = os.path.join(ROOT, rel)
    blob = open(p, "rb").read()
    sha = hashlib.sha1(blob).hexdigest()
    r = call("POST", f"/v2/files?teamId={TEAM}", blob,
             {"x-vercel-digest": sha, "Content-Type": "application/octet-stream"}, raw=True)
    if r.get("_status") or r.get("_err"):
        return sha, r.get("_body") or r.get("_err")
    return sha, None


def main():
    files = []
    for rel in FILES:
        p = os.path.join(ROOT, rel)
        if not os.path.exists(p):
            print("missing", rel)
            return 1
        sha, err = upload(rel)
        print(f"{rel:32s} {os.path.getsize(p):8d} {sha} {err or 'ok'}")
        if err:
            print("upload failed — retry later")
            return 1
        files.append({"file": rel, "size": os.path.getsize(p), "sha": sha})

    manifest = {"name": PROJECT, "target": "production", "files": files,
                "projectSettings": {"framework": None}}
    json.dump(manifest, open("/tmp/dep_latest.json", "w"))
    print("manifest", os.path.getsize("/tmp/dep_latest.json"), "bytes")
    if "--dry" in sys.argv:
        return 0

    r = call("POST", f"/v13/deployments?forceNew=1&teamId={TEAM}", manifest)
    if r.get("_status"):
        print("deploy rejected:", r["_status"], r.get("_body"))
        return 2
    dep = r.get("id") or (r.get("_err") or "")
    print("deployment", dep, r.get("url"))
    for i in range(60):
        time.sleep(5)
        s = call("GET", f"/v13/deployments/{dep}?teamId={TEAM}")
        st = s.get("readyState") or s.get("status")
        print(" state", st)
        if st in ("READY", "ERROR", "CANCELED"):
            break
    return 0 if st == "READY" else 3


if __name__ == "__main__":
    sys.exit(main())
