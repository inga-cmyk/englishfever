#!/usr/bin/env python3
"""Blind check of tasks (docs/BLIND-CHECK.md).
    python3 tools/blind_check.py export NAME [--src FILE.csv ...] [--keys KEYFILE] [--limit N]
    python3 tools/blind_check.py compare NAME
    python3 tools/blind_check.py record NAME [--ids ID ...]   (records every task without an open flag, or only the ids given)
Tasks are read as the importer reads them (tools/dump_items.php). --src adds draft files that are not served yet (copied next to
the prepared files for the dump only). --keys: a file with one gate key per line (app/tests/item_gates_test.py key()).
"""
import hashlib, json, os, random, re, shutil, subprocess, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "docs", "review", "blind")
REC = os.path.join(OUT, "records.json")
sys.path.insert(0, os.path.join(ROOT, "app", "tests"))
from item_gates_test import key, task_hash   # noqa: E402

# Draft topics that the app does not have yet -> a known topic, for the dump only (the readers never see the topic).
DRAFT_TOPIC = {"Advanced present simple and continuous": "Narrative tenses with past perfect continuous"}   # any topic with B2.2 (C1 is read as B2.2)
C1_DRAFTS = set()   # copies of draft files whose tasks are C1: the readers see C1


def dump(extra=()):
    tmp = tempfile.mkdtemp(); out = os.path.join(tmp, "items.json"); copies = []
    try:
        for f in extra:
            dst = os.path.join(ROOT, "docs", "task-drafts", "zz-blind-" + os.path.basename(f)); shutil.copy(f, dst); copies.append(dst)
            if DRAFT_TOPIC:   # C1 drafts (22 November): their topic is not in the app yet; the importer needs a known one for the dump only
                txt = open(dst, encoding="utf-8-sig").read()
                if ",C1," in txt: C1_DRAFTS.add(os.path.basename(dst))
                for t in DRAFT_TOPIC: txt = txt.replace('"' + t + '"', '"' + DRAFT_TOPIC[t] + '"').replace("\n" + t + ",", "\n" + DRAFT_TOPIC[t] + ",")
                open(dst, "w", encoding="utf-8").write(txt)
        r = subprocess.run(["php", os.path.join(ROOT, "tools", "dump_items.php"), out], capture_output=True, text=True, env=dict(os.environ, EF_DEV="1"))
        if r.returncode: sys.exit(r.stdout + r.stderr)
        return json.load(open(out, encoding="utf-8"))
    finally:
        for c in copies: os.remove(c)


def as_learner(i, rnd):
    """The task as the learner sees it: no key, no explanation; options and cards shuffled."""
    keep_c1 = str(i.get("src", "")).split(":")[0] in C1_DRAFTS   # a new C1 draft is read as C1; older tasks marked C1 are served as B2.2
    t = {"id": None, "level": "C1" if keep_c1 else ("B2.2" if str(i["level"]).startswith("C1.") else i["level"]),   # "C1" is the real C1 level (22 November)
         "kind": i["kind"], "instruction_and_task": i["q"]}
    if i.get("talk"): t["character_says_first"] = i["talk"]["who"] + ": " + i["talk"]["says"]; t["note_dialogue"] = "a character speaks first; the task is the learner's reply"   # dialogue tasks (9 December)
    if i["kind"] == "mcq":
        opts = [i["correct"]] + list(i["wrong"]); rnd.shuffle(opts); t["options"] = opts
    elif i["kind"] == "gap" and i.get("bank"):
        chips = list(i["bank"]); rnd.shuffle(chips); t["word_cards"] = chips; t["note"] = "the learner drags one card into each gap"
    elif i["kind"] == "gap":
        t["note"] = "the learner types the missing word(s); several gaps: one answer per gap"
    elif i["kind"] == "order":
        w = i["sentence"].split() + list(i.get("extra") or []); rnd.shuffle(w); t["word_cards"] = w
        t["note"] = "the learner puts the cards in order; some cards are not needed" if i.get("extra") else "the learner puts all the cards in order"
    elif i["kind"] == "match":
        left = [p[0] for p in i["pairs"]]; right = [p[1] for p in i["pairs"]]; rnd.shuffle(right); t["left"] = left; t["right"] = right
    elif i["kind"] == "text":
        t["note"] = "the learner types a whole sentence"
    elif i["kind"] == "write":
        t["note"] = "open writing; the app checks that some forms are used"
    return t


def the_key(i):
    k = {"kind": i["kind"]}
    if i["kind"] == "mcq": k["correct"] = i["correct"]; k["wrong"] = i["wrong"]
    elif i["kind"] in ("gap", "text"): k["accepted"] = i["answers"]
    elif i["kind"] == "order": k["sentence"] = i["sentence"]; k["also"] = i.get("also") or [a for a in (i.get("answers") or [[]])[0] if a != i["sentence"]]   # the importer keeps the other orders in answers
    elif i["kind"] == "match": k["pairs"] = i["pairs"]
    elif i["kind"] == "write": k["model"] = i.get("model"); k["must"] = [m[1] for m in i.get("must", [])]
    return k


def norm(s):
    s = str(s).lower().replace("’", "'").replace("*", "")
    s = re.sub(r"[.!?,]", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def export(name, src, keys_file, limit):
    items = dump(src)
    want = None
    if keys_file and keys_file != "unchecked": want = set(l.rstrip("\n") for l in open(keys_file, encoding="utf-8") if l.strip())
    if keys_file == "unchecked":   # every task the blind gate stops: not in the records and not in the debt of the gate's start
        from item_gates_test import BLIND, BLIND_DEBT
        want = {key(i) for i in items if task_hash(i) not in BLIND and task_hash(i) not in BLIND_DEBT}
    names = {"zz-blind-" + os.path.basename(f) for f in src}
    sel = [i for i in items if (want is not None and key(i) in want) or i["src"].split(":")[0] in names or (want is None and not src)]
    if limit: sel = sel[:limit]
    rnd = random.Random(14112026)
    tasks, keyout = [], {}
    for n, i in enumerate(sel, 1):
        tid = f"{name}-{n:03d}"
        t = as_learner(i, rnd); t["id"] = tid; tasks.append(t)
        keyout[tid] = {"hash": task_hash(i), "gate_key": key(i), "src": i["src"], "point": i.get("point"), "key": the_key(i), "item": i}
    os.makedirs(OUT, exist_ok=True)
    json.dump(tasks, open(os.path.join(OUT, name + "-tasks.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(keyout, open(os.path.join(OUT, name + "-key.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(tasks)} tasks: {OUT}/{name}-tasks.json (for the readers), {name}-key.json (not for the readers)")


def accepted(k, ans):
    """Is a reader's answer accepted by the key (roughly as the grader does)?"""
    if ans is None: return False
    a = ans if isinstance(ans, list) else [ans]
    if k["kind"] == "mcq": return norm(a[0]) == norm(k["correct"])
    if k["kind"] in ("gap", "text"):
        if len(k["accepted"]) == 1 and len(a) == 1: return any(norm(a[0]) == norm(x) for x in k["accepted"][0])
        if len(a) != len(k["accepted"]): a = [x for x in re.split(r"\s*/\s*", " / ".join(map(str, a)))]
        return len(a) == len(k["accepted"]) and all(any(norm(x) == norm(y) for y in alts) for x, alts in zip(a, k["accepted"]))
    if k["kind"] == "order": return norm(a[0]) in [norm(k["sentence"])] + [norm(x) for x in k.get("also", [])]
    if k["kind"] == "match":
        mine = {norm(p[0]): norm(p[1]) for p in a if isinstance(p, (list, tuple)) and len(p) == 2}
        return all(mine.get(norm(l)) == norm(r) for l, r in k["pairs"])
    return True   # open writing: no fixed answer


def grade_all(pairs):
    """[(item, answer)] -> [bool], with the app's grader (tools/grade_items.php)."""
    if not pairs: return []
    tmp = tempfile.mkdtemp(); a = os.path.join(tmp, "in.json"); b = os.path.join(tmp, "out.json")
    json.dump([{"item": i, "answer": x} for i, x in pairs], open(a, "w", encoding="utf-8"), ensure_ascii=False)
    subprocess.run(["php", os.path.join(ROOT, "tools", "grade_items.php"), a, b], check=True)
    return json.load(open(b))


NOT_ENTERABLE = re.compile(r"not (offered|a card|among|in the options|an option)", re.I)


def enterable(item, ans):
    """A typed task takes any answer; in a choice or with cards the learner can only give what is offered."""
    if item["kind"] in ("gap", "text") and not item.get("bank"): return True
    if item["kind"] == "order": return True
    return False


def compare(name):
    keyd = json.load(open(os.path.join(OUT, name + "-key.json"), encoding="utf-8"))
    tasks = {t["id"]: t for t in json.load(open(os.path.join(OUT, name + "-tasks.json"), encoding="utf-8"))}
    readers = []
    for r in (1, 2):
        p = os.path.join(OUT, f"{name}-reader{r}.json")
        if os.path.isfile(p): readers.append({x["id"]: x for x in json.load(open(p, encoding="utf-8"))})
    lines = [f"# Blind check {name}: flags for the judge", "", f"{len(keyd)} tasks, {len(readers)} readers.", ""]
    flags = {}
    todo = []   # every answer a reader gave or listed, graded once by the app's grader
    for tid, k in keyd.items():
        for r in readers:
            x = r.get(tid) or {}
            oc = x.get("other_correct")
            for a in [x.get("answer")] + (oc if isinstance(oc, list) else ([oc] if oc else [])):
                if a not in (None, "", "none") and k["item"]["kind"] in ("gap", "text", "order"): todo.append((tid, a))
    one = lambda t, a: a[0] if keyd[t]["item"]["kind"] == "order" and isinstance(a, list) and len(a) == 1 and isinstance(a[0], str) else a   # an order answer written as ["sentence"] (26 November)
    card = lambda t, a: (lambda a: re.sub(r"\s*,\s*", " ", a) if keyd[t]["item"]["kind"] == "order" and isinstance(a, str) else a)(one(t, a))   # word cards carry no commas
    res = grade_all([(keyd[t]["item"], card(t, a)) for t, a in todo])
    graded = {(t, json.dumps(a, ensure_ascii=False)): ok for (t, a), ok in zip(todo, res)}

    def ok_of(k, a):
        if a in (None, ""): return False
        tid = next(t for t, v in keyd.items() if v is k)
        g = graded.get((tid, json.dumps(a, ensure_ascii=False)))
        return g if g is not None else accepted(k["key"], a)

    for tid, k in keyd.items():
        why = []
        answers = []
        for n, r in enumerate(readers, 1):
            x = r.get(tid)
            if not x: why.append(f"reader {n}: no answer"); continue
            answers.append(norm(json.dumps(x.get("answer"), ensure_ascii=False)))
            if not ok_of(k, x.get("answer")): why.append(f"reader {n}: answer not accepted: {x.get('answer')}")
            oc = x.get("other_correct")
            if oc and oc not in ("none", "no", [], ""):
                rest = [o for o in (oc if isinstance(oc, list) else [oc]) if isinstance(o, (str, list)) and not NOT_ENTERABLE.search(json.dumps(o))
                        and enterable(k["item"], o) and not ok_of(k, o)]   # what the grader accepts, or what cannot be entered, is no flag
                if rest: why.append(f"reader {n}: another correct answer, not accepted: {rest}")
            for f, label in (("wrong_options_that_fit", "a wrong option that fits"),
                             ("instruction_problem", "instruction"), ("level_problem", "level"), ("sense_problem", "sense")):
                v = x.get(f)
                if v and v not in ("none", "no", [], ""): why.append(f"reader {n}: {label}: {v}")
        oks = [ok_of(k, r.get(tid, {}).get("answer")) for r in readers]
        if len(set(answers)) > 1 and k["key"]["kind"] != "write" and not all(oks): why.append("the readers disagree")
        if why: flags[tid] = why
    for tid, why in flags.items():
        t = tasks[tid]; k = keyd[tid]
        lines += [f"## {tid} · {t['level']} · {t['kind']} · {k['src']}", "", "Task: " + t["instruction_and_task"]]
        for f in ("options", "word_cards", "left", "right"):
            if f in t: lines.append(f"{f}: " + " | ".join(map(str, t[f])))
        lines += ["Key: " + json.dumps(k["key"], ensure_ascii=False)] + ["- " + w for w in why] + [""]
    open(os.path.join(OUT, name + "-flags.md"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
    json.dump(sorted(flags), open(os.path.join(OUT, name + "-flagged.json"), "w"), indent=0)
    print(f"{len(flags)} of {len(keyd)} flagged: {OUT}/{name}-flags.md")


def record(name, ids):
    keyd = json.load(open(os.path.join(OUT, name + "-key.json"), encoding="utf-8"))
    flagged = set(json.load(open(os.path.join(OUT, name + "-flagged.json")))) if os.path.isfile(os.path.join(OUT, name + "-flagged.json")) else set()
    rec = json.load(open(REC, encoding="utf-8")) if os.path.isfile(REC) else {}
    n = 0
    for tid, k in keyd.items():
        if ids and tid not in ids: continue
        if not ids and tid in flagged: continue
        rec[k["hash"]] = {"round": name, "task": tid, "gate_key": k["gate_key"]}; n += 1
    json.dump(rec, open(REC, "w", encoding="utf-8"), ensure_ascii=False, indent=0, sort_keys=True)
    print(f"{n} records written ({len(rec)} in all)")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    cmd, name = a[0], a[1]
    opt = lambda f: [a[i + 1] for i, x in enumerate(a) if x == f]
    if cmd == "export": export(name, opt("--src"), (opt("--keys") or [None])[0], int((opt("--limit") or [0])[0]))
    elif cmd == "compare": compare(name)
    elif cmd == "record-current":   # the tasks the gate stops now, after a change that only added accepted answers (docs/BLIND-CHECK.md)
        from item_gates_test import BLIND, BLIND_DEBT
        rec = json.load(open(REC, encoding="utf-8")) if os.path.isfile(REC) else {}
        n = 0
        for i in dump([]):
            h = task_hash(i)
            if h not in BLIND and h not in BLIND_DEBT: rec[h] = {"round": name, "task": "answers added", "gate_key": key(i)}; n += 1; print("recorded:", key(i)[:90])
        json.dump(rec, open(REC, "w", encoding="utf-8"), ensure_ascii=False, indent=0, sort_keys=True); print(n, "records")
    elif cmd == "record": record(name, set(a[a.index("--ids") + 1:]) if "--ids" in a else set())
    else: sys.exit(__doc__)
