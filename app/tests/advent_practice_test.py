#!/usr/bin/env python3
"""Advent (teacher, 15 December): any practice with 7 of the last 10 right unlocks the next closed door; when every door up to today is
already open or unlocked, the summary says so (and names doors still waiting), so the learner does not think the practice was lost.
Run against the dev server (SQLite):  php -S 127.0.0.1:8099 -t app ;  python3 app/tests/advent_practice_test.py"""
import os, sys, sqlite3, datetime
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "comeback_test.py")).read()
exec(compile(src.split("def run(")[0], "helpers", "exec"), globals())
today = datetime.date.today()
if today.month != 12 or today.day > 26:
    print("SKIP: outside the Advent season"); raise SystemExit(0)
db = sqlite3.connect(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../var/ef.sqlite"))


def practise(c, right):
    s = c.api("session/start", {"mode": "smart", "length": 10, "source": "surprise"})
    sid, item, i, a = s["session"]["id"], s["item"], 0, None
    while item:
        it = ITEMS[item["id"]]
        a = c.api("session/answer", {"session_id": sid, "item_id": it["id"], "answer": correct(it) if right(i) else wrong(it), "time_ms": 3000}); i += 1
        if "done" not in a: print(a); raise SystemExit(1)
        if a["done"]: break
        item = a["next"]
    return a["summary"]


import time
xid = str(20000 + int(time.time()) % 50000)
c = login(int(xid), "Advent Practice")
uid = db.execute("SELECT id FROM users WHERE external_id = ?", (xid,)).fetchone()[0]
db.execute("DELETE FROM kv WHERE k LIKE ?", (f"advent_%:{uid}:%",)); db.commit()
sm1 = practise(c, lambda i: i != 3)
sm2 = practise(c, lambda i: True)   # the last 10 answers count across practices
doors = sm1.get("advent_doors", []) + sm2.get("advent_doors", [])
check("the last 10 answers with 7+ right unlock today's door", any(d["day"] == min(today.day, 24) for d in doors), doors)
# every earlier door unlocked as well: nothing left for practice to open
y = today.year
db.execute("DELETE FROM kv WHERE k = ?", (f"advent_unlocked:{uid}:{y}",))
db.execute("INSERT INTO kv (k, v) VALUES (?, ?)", (f"advent_unlocked:{uid}:{y}", ",".join(str(d) for d in range(1, min(today.day, 24) + 1)))); db.commit()
sm = practise(c, lambda i: True)
al = sm.get("advent_left") or {}
check("all doors up to today unlocked: the summary says so", al.get("all_done") is True and not sm.get("advent_doors"), sm.get("advent_left"))
check("and names the doors still waiting in the calendar", min(today.day, 24) in al.get("waiting", []), al.get("waiting"))
print("\nALL PASS" if ok else "\nSOME FAILED")
raise SystemExit(0 if ok else 1)
