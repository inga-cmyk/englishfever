# Updating the live app (practice.englishfever.com)

Agreed with Inga on 9 December (teacher, 9 December): when she says in the conversation *atjaunini lietotni* (or *update the app*), the agent she is working with puts the new version on the server itself, safely and correctly, following this page. Without those words from her, nobody deploys.

## Where things are on the server

- Hostinger account `u959503586`, website **englishfever.com**. Its document root `public_html/` is the **WordPress site**: never write anything there.
- The app is in **`public_html/practice/`** (served as practice.englishfever.com).
- `practice/config/` (settings, `config.php` with the keys) and `practice/var/` (learners' data, sessions) exist only on the server. **Never upload, overwrite or delete anything in them.**
- There is no Git deployment any more: the Hostinger auto-deployment from the `live` branch wrote into `public_html/` and was switched off on 9 December. Never set one up again, never push to `live`.

## What you need

The **Hostinger connector** in your session (its tools are named `Hostinger_Connector`). If it is not there, do not try any other way (no FTP, no passwords, no browser logins): package the zip and give it to Inga in the usual form; she will have it put in.

## Steps

1. **Package from the working branch as it is now** (`claude/intelligent-albattani-2e9bfi`, pulled): `python3 tools/package_practice_app.py`. It runs the tests and gates; if one fails, stop. Never package from an older checkout of `app/assets` or `app/src`.
2. **Plan:** `python3 tools/deploy_plan.py dist/practice-app-update.zip`. It compares the zip with `dist/DEPLOYED.json` (the files that are live) and lists the files to upload. If it says **STOP**, tell Inga in Latvian what it found and wait for her answer. A file that would disappear from the app is the typical warning (the zip of 9 December 07:52 had lost the Advent calendar).
3. **Tell Inga in one or two Latvian sentences what goes live** (version, what learners will notice) and go on unless she stops you.
4. **Upload** each listed file with the operation `hosting_files_upload`: `domain` = `englishfever.com`, `path` = **`practice/`** + the file's path in the zip without `practice/` (e.g. `practice/src/Engine.php`), `overwrite` = true; text files with `encoding` utf8, images and other binary files as base64. Every path must start with `practice/`; check it before each call. Upload in the order the plan prints: `index.html`, `card.html`, `sw.js` and `src/version.php` last, so that the new pages never point to files that are not there yet. Only small files go this way: the connector takes the file's content inside the call, so the plan marks every file over 40 KB (the question bank files `content/*.php` are 280-530 KB). If the plan marks any, do step 4b for the whole update instead.
4b. **Big files through Inga's browser** (when the plan marks big files and you have the Claude in Chrome tools of her side panel): commit and push first. Open hPanel → englishfever.com → Files → File Manager → *Access files of englishfever.com* (it opens the File Browser tab). In that tab, with a page script: fetch each file from `https://raw.githubusercontent.com/inga-cmyk/englishfever/<commit sha>/app/<path>` (the commit, not the branch: the branch link can be cached), check its sha256 against the zip's file, then `POST <base>/api/resources/public_html/practice/<path>?override=true` with header `X-Auth: localStorage.jwt` and the bytes as the body, and read the file back (`GET` the same path: the size must match). Check that every path starts with `public_html/practice/` and never with `config/` or `var/`. Files the package writes itself (`src/version.php`, `index.html`, `card.html` with the `?v=` fingerprints) are not in git as packaged: send the small ones through the connector, last; or, when the connector is signed out, in the same page script from the zip's bytes (base64 in the script, only these small generated files), last (12 December). Used for the first time on 9 December (17:41).
4c. **Small zip** (when neither way is open): run the plan with `--zip`; it writes `dist/practice-changed.zip`, only the changed files, under the top folder `practice/`. Commit and push it and give Inga the file (SendUserFile) and its raw link. She (or her browser agent) uploads it to `public_html/` in the File Manager and extracts it there: **Extract → go up to the home folder → folder name `public_html` → tick 'Overwrite existing files'** (an empty folder name is refused; extracting inside `practice/` would make `practice/practice/`). Then delete the zip. Continue with step 5 once she says it is done.
5. **Check:** open https://practice.englishfever.com/ (or fetch it): the footer shows the new version, every `assets/*.js|css` link in the page answers 200. If anything is wrong, tell Inga at once; the previous version of each file is in `git` and in the previous zip, so it can be put back the same way.
6. **Record:** `python3 tools/deploy_plan.py dist/practice-app-update.zip --record`, add a line to the top of `docs/CHANGELOG-practice-app.md` (*Live: version …, deployed by the agent on Inga's request, date*), commit and push both.
7. **Tell Inga** in Latvian: the version that is live, and what she has to do herself, if anything (e.g. *Prepared questions → Add all → Approve all*, or a Retire by hand). The WordPress plugin (`dist/ef-practice-sso.zip`) is still uploaded by Inga in WordPress; never touch WordPress.

## Zip file permissions (Inga, 16 December)

After the 2026-12-16 zip was extracted, practice.englishfever.com answered **403**: its files had permissions 600, because the packaging wrote them with `writestr(name, ...)`. Now:
1. `tools/package_practice_app.py` (the loop `for _z in (out, upd):`) and `tools/deploy_plan.py --zip` write each file with `ZipInfo` and `external_attr = 0o100644 << 16`; the packaging stops when a file is not rw-r--r-- or an update zip has `practice/config/` or `practice/var/`.
2. Before giving a zip to Inga, check: `unzip -Z dist/practice-changed.zip | grep '^[-?]' | awk '{print $1}' | sort | uniq -c`: every line `-rw-r--r--` (or `?rw-r--r--`). With `rw-------` the zip is not given.
3. Every file is under `practice/`; she extracts the zip in `public_html` (not in `practice/`), replacing the files.
4. After extracting, check not only the version (`api.php?r=config`) but that the start page, `card.html` and every `assets/*.js` and `*.css` answer 200: PHP can work while the rest gives 403.
5. If there is a 403 anyway: in the Hostinger terminal, `chmod 644` on the extracted files.
6. After the check, the zip in `public_html` is deleted (ask Inga first).

## Never

- write into `public_html/` outside `practice/`, or into `practice/config/` or `practice/var/`;
- delete files on the server (an old file that the new code no longer uses can stay);
- change Hostinger settings, DNS, Git deployments, databases or anything else in the account;
- deploy without Inga's words in the conversation, or go on after a STOP without her answer.
