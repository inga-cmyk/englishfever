<?php
// php tests/mastery_sticky_test.php: Learned is kept after one wrong answer, lost under 60% of the last 12; a topic with fewer than
// 10 tasks at its levels is learned when all of them are right (teacher, 17 December, after the adaptivity study on real data)
putenv('EF_DEV=1');
chdir(__DIR__ . '/..');
require 'src/Auth.php';
spl_autoload_register(function ($c) { $f = 'src/' . $c . '.php'; if (is_file($f)) require_once $f; });
Config::load(); Db::connect(['driver' => 'sqlite', 'sqlite' => ':memory:']); Db::migrate();
$bad = 0; function check($n, $c, $x = null) { global $bad; if (!$c) $bad++; echo ($c ? 'PASS ' : 'FAIL ') . "$n" . ($c || $x === null ? '' : ' ' . json_encode($x)) . "\n"; }
$add = function (array $it, int $at, int $ok) { Db::insert('attempts', ['user_id' => 1, 'psession_id' => 1, 'item_id' => $it['id'], 'skill' => $it['skill'], 'level' => $it['level'], 'bloom' => (int) $it['bloom'], 'correct' => $ok, 'answer' => '', 'created_at' => $at]); };
// the topic and level with the most evidence tasks
$by = [];
foreach (Content::items() as $it) if (Content::role($it) !== 'learn' && $it['kind'] !== 'order') $by[$it['skill'] . '|' . $it['level']][Content::sentenceKey($it)] = $it;
uasort($by, fn($a, $b) => count($b) <=> count($a));
$k = array_key_first($by); [$skill, $level] = explode('|', $k);
$tasks = array_values($by[$k]);
// recognise, use and typed first, so the kinds are there
usort($tasks, fn($a, $b) => [Content::taskCat($a) === 'recognise' ? 0 : 1, Content::role($a) === 'use' ? 0 : 1] <=> [Content::taskCat($b) === 'recognise' ? 0 : 1, Content::role($b) === 'use' ? 0 : 1]);
$pick = []; $seenCat = [];
foreach ($tasks as $t) { $c = Content::taskCat($t) . (Content::role($t) === 'use' ? 'U' : ''); if (!isset($seenCat[$c])) { $seenCat[$c] = 1; $pick[] = $t; } }
foreach ($tasks as $t) if (!in_array($t, $pick, true)) $pick[] = $t;
$t0 = time() - 20 * 86400;
for ($i = 0; $i < 12; $i++) $add($pick[$i], $t0 + ($i < 6 ? 0 : 86400) + $i, 1);
$m = Path::mastery(1, $skill, [$level]);
check('12 right on two days: learned', $m['learned'], $m);
$add($pick[12], $t0 + 2 * 86400, 0); $add($pick[13], $t0 + 2 * 86400 + 1, 0); $add($pick[14], $t0 + 2 * 86400 + 2, 0);   // 9 of 12 = 75%
$m = Path::mastery(1, $skill, [$level]);
check('three wrong answers after it (75% of the last 12): still learned', $m['learned'], $m);
for ($i = 0; $i < 3; $i++) $add($pick[(15 + $i) % count($pick)], $t0 + 3 * 86400 + $i, 0);   // 6 of 12 = 50%
$m = Path::mastery(1, $skill, [$level]);
check('under 60% of the last 12: no longer learned', !$m['learned'] && $m['need'] === 'accuracy', $m);
// a small topic: fewer than 10 tasks at a level
Db::q('DELETE FROM attempts');
$small = null;
foreach ($by as $kk => $list) { $n = count($list); if ($n >= 3 && $n < 10) { $small = $kk; } }
[$s2, $l2] = explode('|', $small);
$bankN = Path::mastery(1, $s2, [$l2])['bank'];
$list = array_values($by[$small]);
if ($bankN === count($list)) {
    foreach ($list as $i => $t) $add($t, $t0 + ($i % 2) * 86400 + $i, 1);
    $m = Path::mastery(1, $s2, [$l2]);
    $kindsOk = $m['need'] !== 'typed';
    check("a topic with $bankN tasks: all right on two days = learned" . ($kindsOk ? '' : ' (kinds missing in the bank)'), $m['learned'] || !$kindsOk, $m);
} else echo "SKIP small bank (orders in it)\n";
echo $bad ? "SOME FAILED\n" : "ALL PASS\n";
