#!/usr/bin/env python3
"""Plan (and afterwards record) an update of the live practice app on Hostinger.

    python3 tools/deploy_plan.py dist/practice-app-update.zip            # what would change on the server
    python3 tools/deploy_plan.py dist/practice-app-update.zip --zip      # also write dist/practice-changed.zip: only the files to upload
    python3 tools/deploy_plan.py dist/practice-app-update.zip --record   # after a successful upload: remember it as live

dist/DEPLOYED.json holds the sha256 of every file that is live in public_html/practice/ (written by --record).
The plan lists the files to upload (new or changed) and STOPS (exit code 2) when something looks wrong:
  - a file that is live would disappear from the app (e.g. the Advent calendar on 9 December),
  - an entry is not under practice/, or is in config/ or var/ (server settings and learners' data),
  - the version in src/version.php is not newer than the live one.
Then ask Inga before going on. See docs/DEPLOY.md.
"""
import hashlib, json, os, re, sys, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RECORD = os.path.join(ROOT, "dist", "DEPLOYED.json")
PROTECTED = ("config/", "var/")


def manifest(zip_path):
    files, problems = {}, []
    with zipfile.ZipFile(zip_path) as z:
        for info in z.infolist():
            if info.is_dir():
                continue
            name = info.filename
            if not name.startswith("practice/"):
                problems.append(f"entry outside practice/: {name}")
                continue
            rel = name[len("practice/"):]
            if rel.startswith(PROTECTED):
                problems.append(f"entry in a protected folder (never upload it): {rel}")
                continue
            files[rel] = hashlib.sha256(z.read(info)).hexdigest()
        version = None
        if "practice/src/version.php" in z.namelist():
            m = re.search(r"'version'\s*=>\s*'([^']+)'", z.read("practice/src/version.php").decode())
            version = m.group(1) if m else None
    return files, version, problems


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    zip_path, record = sys.argv[1], "--record" in sys.argv
    files, version, problems = manifest(zip_path)
    live = {"version": None, "files": {}}
    if os.path.isfile(RECORD):
        with open(RECORD, encoding="utf-8") as fh:
            live = json.load(fh)

    if record:
        if problems:
            print("Not recorded:", *problems, sep="\n  ")
            return 2
        with open(RECORD, "w", encoding="utf-8") as fh:
            json.dump({"version": version, "zip": os.path.basename(zip_path), "files": files}, fh, indent=0, sort_keys=True)
        print(f"Recorded as live: version {version}, {len(files)} files -> {os.path.relpath(RECORD, ROOT)}")
        return 0

    new = sorted(f for f in files if f not in live["files"])
    changed = sorted(f for f in files if f in live["files"] and files[f] != live["files"][f])
    gone = sorted(f for f in live["files"] if f not in files)
    if live["version"] and version and version <= live["version"]:
        problems.append(f"version {version} is not newer than the live {live['version']}")
    if not version:
        problems.append("no version in src/version.php")
    if gone:
        problems.append(f"{len(gone)} live file(s) would disappear from the app (the server keeps the old copy, but the new code no longer has it):")
        problems += [f"    {f}" for f in gone[:25]] + ([f"    ... and {len(gone) - 25} more"] if len(gone) > 25 else [])

    print(f"Live: {live['version']}   new: {version}")
    print(f"Upload {len(new) + len(changed)} file(s) into public_html/practice/ ({len(new)} new, {len(changed)} changed):")
    order = sorted(new + changed, key=lambda f: (f in ("index.html", "card.html", "sw.js", "src/version.php"), f))
    for f in order:
        print("   ", f, "(new)" if f in new else "")
    if problems:
        print("\nSTOP, ask Inga first:", *problems, sep="\n  ")
        return 2
    big = [f for f in order if zipfile.ZipFile(zip_path).getinfo("practice/" + f).file_size > 40000]
    if big:
        print("\nToo big to pass through the Hostinger connector (over 40 KB): " + ", ".join(big))
        print("Put them in through Inga's browser from GitHub (docs/DEPLOY.md, step 4b) or with the small zip (--zip, step 4c).")
    if "--zip" in sys.argv:
        small = os.path.join(ROOT, "dist", "practice-changed.zip")
        with zipfile.ZipFile(zip_path) as zin, zipfile.ZipFile(small, "w", zipfile.ZIP_DEFLATED) as zout:
            for f in order:
                src = zin.getinfo("practice/" + f)
                entry = zipfile.ZipInfo(src.filename, src.date_time)   # rw-r--r--, never 600 (403 on Hostinger, 16 December)
                entry.compress_type, entry.external_attr = zipfile.ZIP_DEFLATED, 0o100644 << 16
                zout.writestr(entry, zin.read("practice/" + f))
        print(f"Small zip with only these files: {os.path.relpath(small, ROOT)} (top folder practice/)")
    print("\nNo problems found. Upload the files in the order above (the pages and version.php last).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
