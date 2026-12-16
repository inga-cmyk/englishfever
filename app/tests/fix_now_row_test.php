<?php
// Fix it now (teacher, 16 December): in a practice the wrong answers come back at the end of the same session.
//   php tests/fix_now_row_test.php
putenv('EF_DEV=1');
chdir(__DIR__ . '/..');
require 'src/Auth.php';
spl_autoload_register(function ($c) { $f = 'src/' . $c . '.php'; if (is_file($f)) require_once $f; });
Config::load();
Db::connect(['driver' => 'sqlite', 'sqlite' => ':memory:']); Db::migrate();
$n = 0; $bad = 0;
function check($c, $m) { global $n, $bad; $n++; if (!$c) { $bad++; echo "FAIL $m\n"; } }
function right(array $it) {
    switch ($it['kind']) {
        case 'mcq': return $it['correct'];
        case 'gap': return array_map(fn($a) => $a[0], $it['answers']);
        case 'text': return $it['answers'][0][0];
        case 'order': return explode(' ', $it['sentence']);
        case 'match': return array_map(fn($p) => $p[1], $it['pairs']);
        default: return $it['model'] ?? '';
    }
}
function wrong(array $it) { return $it['kind'] === 'mcq' ? $it['wrong'][0] : (in_array($it['kind'], ['gap', 'order', 'match'], true) ? ['zzz'] : 'zzz'); }
$now = time();
Db::insert('users', ['id' => 1, 'provider' => 'guest', 'nickname' => 'Fixer', 'nickname_key' => 'fixer', 'created_at' => $now]);
$r = Engine::start(1, 'practice', ['present_simple'], 'A2.1', 10);
$sid = $r['session']['id']; $cur = $r['item']['id'];
// main part: questions 3 and 7 wrong, question 5 skipped, the rest right
$plan = [1 => 'r', 2 => 'r', 3 => 'w', 4 => 'r', 5 => 's', 6 => 'r', 7 => 'w', 8 => 'r', 9 => 'r', 10 => 'r'];
$wrongIds = []; $xpWrong = null;
foreach ($plan as $q => $what) {
    $it = Content::item($cur);
    if ($what === 'w') $wrongIds[] = $cur;
    $res = Engine::answer(1, $sid, $cur, $what === 'r' ? right($it) : ($what === 'w' ? wrong($it) : null), 3000, $what === 's');
    if ($what === 'w') $xpWrong = $res['result']['xp'];
    if ($q < 10) { check(!$res['done'], "question $q does not end the session"); $cur = $res['next']['id']; }
}
check($xpWrong === 0, 'a wrong answer gives 0 XP (was +2)');
check(!$res['done'], 'after question 10 with two mistakes the session goes on');
$fr = $res['session']['fixrow'];
check($fr && $fr['fixing'], 'the fix part has started');
check(array_column($fr['fix'], 'n') === [2, 6], 'questions 3 and 7 are at the end of the row, in order: ' . json_encode(array_column($fr['fix'], 'n')));
check(count(array_filter($fr['main'], fn($m) => $m['r'] === 's')) === 1, 'the skipped question keeps its place and does not go to the end');
check($res['next']['id'] === $wrongIds[0], 'the first fix is question 3, the same sentence (no twin written yet)');
// fix 1: question 3 wrong once -> it goes behind question 7
$cur = $res['next']['id'];
$res = Engine::answer(1, $sid, $cur, wrong(Content::item($cur)), 2000);
check($res['result']['xp'] === 0 && !$res['done'], 'a wrong fix: 0 XP, the session goes on');
check($res['next']['id'] === $wrongIds[1], 'question 7 comes next: the two mistakes alternate');
// fix 2: question 7 right at the first try: +5
$cur = $res['next']['id'];
$res = Engine::answer(1, $sid, $cur, right(Content::item($cur)), 2000);
check($res['result']['xp'] === 5, 'fixed at the first try: +5 XP, got ' . $res['result']['xp']);
check($res['next']['id'] === $wrongIds[0], 'question 3 is back for its second try');
// fix 3: question 3 wrong again -> two tries used: back tomorrow, the session ends
$cur = $res['next']['id'];
$res = Engine::answer(1, $sid, $cur, wrong(Content::item($cur)), 2000);
check($res['done'], 'after the second wrong try the session ends');
$st = array_column($res['summary']['fixrow']['fix'], 'st', 'n');
check(($st[6] ?? '') === 'fixed' && ($st[2] ?? '') === 'tomorrow', 'summary row: 7 fixed, 3 back tomorrow: ' . json_encode($st));
check($res['summary']['correct'] === 7 && $res['summary']['n'] === 10 && (int) $res['summary']['accuracy'] === 70, 'the summary counts the main answers only: 7 of 10, 70%: ' . json_encode([$res['summary']['correct'], $res['summary']['n'], $res['summary']['accuracy']]));
// the fixes are memory, not evidence
$fixRows = (int) Db::val("SELECT COUNT(1) FROM attempts WHERE psession_id = ? AND served_why = 'fix_same_session'", [$sid]);
check($fixRows === 3, 'three fix answers are stored as fix_same_session');
$m = Mistakes::scan(1);
Db::q("UPDATE attempts SET user_id = 99 WHERE served_why = 'fix_same_session'");
$m0 = Mistakes::scan(1);
Db::q("UPDATE attempts SET user_id = 1 WHERE user_id = 99");
check(array_keys($m['open']) === array_keys($m0['open']) && $m['fixed'] === $m0['fixed'], 'the fixes change nothing in the mistakes (Second Chance tomorrow): ' . json_encode([array_keys($m['open']), array_keys($m0['open'])]));
$pm = Path::forUser(1); Db::q("UPDATE attempts SET user_id = 99 WHERE served_why = 'fix_same_session'"); $pm0 = Path::forUser(1); Db::q("UPDATE attempts SET user_id = 1 WHERE user_id = 99");
check(json_encode($pm) === json_encode($pm0), 'the fixes change nothing on My learning path (Learned)');
// a fix after a right answer the same day: the fixed values, never double
check((int) Db::val('SELECT xp FROM psessions WHERE id = ?', [$sid]) === (int) Db::val('SELECT SUM(xp) FROM attempts WHERE psession_id = ?', [$sid]), 'session XP = sum of the answers');
// Back to skipped: a list of the one skipped task
$b = Engine::startSkipped(1, $sid);
check($b['session']['length'] === 1, 'Back to skipped starts a session with the skipped task');
// a session with no mistakes ends after question 10 as before
$r = Engine::start(1, 'practice', ['present_simple'], 'A2.1', 3);
$sid = $r['session']['id']; $cur = $r['item']['id'];
for ($q = 1; $q <= 30; $q++) { $res = Engine::answer(1, $sid, $cur, right(Content::item($cur)), 2000); if ($res['done']) break; $cur = $res['next']['id']; }
check($res["done"] && $q === $r['session']['length'] && empty($res["summary"]["fixrow"]["fix"] ?? []), "no mistakes: the session ends after the last question: " . json_encode([$res["done"], $q]));
// Second Chance and the level test are not changed
$p = Engine::start(1, 'placement', [], null, 12);
$res = Engine::answer(1, $p['session']['id'], $p['item']['id'], wrong(Content::item($p['item']['id'])), 2000);
check(empty($res['session']['fixrow']), 'the level test has no fix row');
echo $bad ? "SOME FAILED ($bad of $n)\n" : "ALL PASS: $n fix-now checks\n";
exit($bad ? 1 : 0);
