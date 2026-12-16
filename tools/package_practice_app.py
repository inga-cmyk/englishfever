#!/usr/bin/env python3
"""Build the two files you upload:
    dist/practice-app.zip         the whole practice app (first install)
    dist/practice-app-update.zip  the same without config/ and var/ (use this to update a running app)
    dist/ef-practice-sso.zip   the WordPress plugin (Plugins > Add New > Upload)

    python3 tools/package_practice_app.py
Runs the content build and the grading test first, so a broken question bank is never packaged.
"""
import tempfile, os, subprocess, sys, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "app")
DIST = os.path.join(ROOT, "dist")

subprocess.run([sys.executable, os.path.join(APP, "authoring", "build.py")], check=True, stdout=subprocess.DEVNULL)
env = dict(os.environ, EF_DEV="1")
subprocess.run([sys.executable, os.path.join(APP, "tests", "bank_integrity_test.py")], check=True)
subprocess.run(["php", os.path.join(APP, "tests", "grader_test.php")], check=True, env=env)
subprocess.run(["php", os.path.join(APP, "tests", "bank_update_test.php")], check=True, env=env)
subprocess.run(["php", os.path.join(APP, "tests", "map_followup_test.php")], check=True, env=env)   # the grammar map after a mistake (14 November, C2)
subprocess.run(["php", os.path.join(APP, "tests", "path_map_test.php")], check=True, env=env)   # My learning path follows the map (14 November, C3)
_dump = os.path.join(tempfile.mkdtemp(), "items.json")   # every named word in an instruction is in italics (teacher, 14 November)
subprocess.run(["php", os.path.join(ROOT, "tools", "dump_items.php"), _dump], check=True, env=env, stdout=subprocess.DEVNULL)
subprocess.run(["node", os.path.join(APP, "tests", "instr_italics_test.js"), _dump], check=True)
subprocess.run([sys.executable, os.path.join(APP, "tests", "item_gates_test.py")], check=True, env=env, stdout=subprocess.DEVNULL)   # the task-writing gates: a new task that breaks a rule is never packaged

EXCLUDE_DIRS = {"authoring", "tests", "wp-plugin", "__pycache__", ".git", "examples", "fixtures", "scripts", ".github"}   # the last four: inside vendor/ (the Anthropic SDK), not needed on the server
EXCLUDE_FILES = {"composer.json", "composer.lock", "config/config.php", "config/config.local.php", "sso-demo.php", "README.md", "content/items.json", "content/meta.json", "content/retired.json", "content/map.json"}
# the Anthropic SDK for the AI writing check: installed from composer.lock, not kept in git
if not os.path.isfile(os.path.join(APP, "vendor", "autoload.php")):
    subprocess.run(["composer", "install", "--no-dev", "--optimize-autoloader", "--no-interaction", "-d", APP], check=True)
with open(os.path.join(APP, "vendor", ".htaccess"), "w") as fh:
    fh.write("Require all denied\n")
# Speed (9 December): every assets/*.js|css link in the pages gets ?v=<fingerprint of that file>, so the browser can keep the
# file for a year (assets/.htaccess) and still sees a changed file at once. Nobody has to raise ?v= by hand any more.
import hashlib, re
def _fingerprinted(html_bytes):
    def _rep(m):
        f = os.path.join(APP, "assets", m.group(1))
        return "assets/" + m.group(1) + "?v=" + hashlib.sha256(open(f, "rb").read()).hexdigest()[:10]
    return re.sub(r'assets/([A-Za-z0-9_\-]+\.(?:js|css))(?:\?v=[A-Za-z0-9]+)?', _rep, html_bytes.decode("utf-8")).encode("utf-8")
PAGES = {"index.html", "card.html"}

os.makedirs(DIST, exist_ok=True)
out = os.path.join(DIST, "practice-app.zip")
n = 0
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for base, dirs, files in os.walk(APP):
        rel_base = os.path.relpath(base, APP)
        dirs[:] = sorted(d for d in dirs if d not in EXCLUDE_DIRS)
        if rel_base == "var":
            dirs[:] = []
        for f in sorted(files):
            rel = os.path.normpath(os.path.join(rel_base, f))
            if rel in EXCLUDE_FILES or f.endswith((".sqlite", ".sqlite-wal", ".sqlite-shm", ".pyc")):
                continue
            if rel_base == "var" and f not in (".htaccess",):
                continue
            if rel in PAGES:
                z.writestr(rel, _fingerprinted(open(os.path.join(base, f), "rb").read()))
            else:
                z.write(os.path.join(base, f), rel)
            n += 1
    # the prepared question drafts, so the Questions page can add them all with one button
    import glob as _glob
    for f in sorted(_glob.glob(os.path.join(APP, "..", "docs", "task-drafts", "*.csv"))):
        z.write(f, "content/drafts/" + os.path.basename(f)); n += 1
    # an empty writable folder for PHP sessions, protected by .htaccess
    z.writestr("var/sessions/.keep", "")
    # which package is live (shown in the footer of the app)
    import time
    os.environ["TZ"] = "Europe/Riga"; time.tzset()   # the version in Riga time, as the teacher reads it (it was UTC, two hours behind)
    stamp = time.strftime("%Y-%m-%d %H:%M")
    z.writestr("src/version.php", "<?php\nreturn ['version' => '" + stamp + "'];\n")
    n += 1
print(f"{out}: {n} files, version {stamp}")

# The update zip: the same code without config/ and var/ (they already exist on the server), so extracting it over a running
# app creates no duplicate folders and cannot touch the settings or the data.
upd = os.path.join(DIST, "practice-app-update.zip")
with zipfile.ZipFile(out) as zin, zipfile.ZipFile(upd, "w", zipfile.ZIP_DEFLATED) as zout:
    for name in zin.namelist():
        if name.startswith(("config/", "var/")) or name == ".gitignore":
            continue
        zout.writestr(name, zin.read(name))
print(f"{upd}: update only (no config/, no var/)")

# Every zip the teacher uploads has the top folder practice/ (she extracts it in public_html). A flat zip extracted in
# public_html overwrote the WordPress .htaccess and broke englishfever.com (3 December). Re-wrap both zips.
for _z in (out, upd):
    _tmp = _z + ".tmp"
    with zipfile.ZipFile(_z) as zin, zipfile.ZipFile(_tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for info in zin.infolist():
            # rw-r--r-- on every file: writestr(name, ...) gives 600, and after extracting such a zip Hostinger answered 403 (16 December)
            entry = zipfile.ZipInfo("practice/" + info.filename, info.date_time)
            entry.compress_type, entry.external_attr = zipfile.ZIP_DEFLATED, 0o100644 << 16
            zout.writestr(entry, zin.read(info.filename))
    os.replace(_tmp, _z)
    with zipfile.ZipFile(_z) as zchk:
        assert all(n.startswith("practice/") for n in zchk.namelist()), _z
        assert not any(n.startswith(("practice/config/", "practice/var/")) for n in zchk.namelist()) or _z == out, _z + ": config/ or var/ in an update zip"
        bad = [i.filename for i in zchk.infolist() if (i.external_attr >> 16) & 0o777 != 0o644]
        assert not bad, _z + ": files without rw-r--r--: " + ", ".join(bad[:5])
print("both zips: every entry under practice/, every file rw-r--r--")

plug = os.path.join(DIST, "ef-practice-sso.zip")
src = os.path.join(APP, "wp-plugin", "ef-practice-sso")
with zipfile.ZipFile(plug, "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(src)):
        z.write(os.path.join(src, f), os.path.join("ef-practice-sso", f))
print(plug)
