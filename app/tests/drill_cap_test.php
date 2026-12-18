<?php
// php tests/drill_cap_test.php: a sentence answered right again and again stops coming back (teacher, 18 December: one learner met a
// Second Chance sentence 19 times, path sentences 10-15 times, all right)
putenv('EF_DEV=1');
chdir(__DIR__ . '/..');
require 'src/Auth.php';
spl_autoload_register(function ($c) { $f = 'src/' . $c . '.php'; if (is_file($f)) require_once $f; });
Config::load(); Db::connect(['driver' => 'sqlite', 'sqlite' => ':memory:']); Db::migrate();
$bad = 0; function check($n, $c, $x = null) { global $bad; if (!$c) $bad++; echo ($c ? 'PASS ' : 'FAIL ') . "$n" . ($c || $x === null ? '' : ' ' . json_encode($x)) . "\n"; }
$add = function (array $it, int $at, int $ok, int $ses) { Db::insert('attempts', ['user_id' => 1, 'psession_id' => $ses, 'item_id' => $it['id'], 'skill' => $it['skill'], 'level' => $it['level'], 'bloom' => (int) $it['bloom'], 'correct' => $ok, 'answer' => 'x', 'created_at' => $at, 'for_item' => $it['id']]); };
$it = null;
foreach (Content::items() as $x) if (Content::role($x) !== 'learn' && $x['skill'] === 'future') { $it = $x; break; }
$t0 = time() - 5 * 86400;
// 1. open mistake, then right in three different practices on the same later day: fixed (before: only two different later days fixed it)
$add($it, $t0, 0, 1);
$add($it, $t0 + 86400, 1, 2); $add($it, $t0 + 86400 + 60, 1, 3);
check('right in two practices on one day: still open', isset(Mistakes::scan(1)['open'][$it['id']]));
$add($it, $t0 + 86400 + 120, 1, 4);
$s = Mistakes::scan(1);
check('right in three practices: fixed', !isset($s['open'][$it['id']]) && isset($s['solid'][$it['id']]), $s['open'][$it['id']] ?? null);
// 2. a review is only offered when there is a new sentence for it
$due = Mistakes::reviewDue(1);
$pt = Content::point($it);
$twin = $pt !== null ? Mistakes::twinOfPoint(1, $it['id'], [], $pt) : Mistakes::twin(1, $it['id'], []);
check('review due only with a new sentence for it', in_array($it['id'], $due, true) === ($twin !== null), ['due' => $due, 'twin' => $twin['id'] ?? null]);
// 3. a practice of the topic does not ask a sentence the learner answered right three times while other tasks are left
Db::q('DELETE FROM attempts');
$pool = array_values(array_filter(Content::items(), fn($x) => $x['skill'] === 'future' && $x['level'] === $it['level']));
foreach ($pool as $i => $x) if ($i % 2 === 0) for ($k = 0; $k < 3; $k++) $add($x, $t0 - 86400 * ($k + 1) + $i, 1, 100 + $k);
$drilled = []; foreach ($pool as $i => $x) if ($i % 2 === 0) $drilled[$x['id']] = true;
$st = Engine::start(1, 'practice', ['future'], $it['level'], 5);
$sid = $st['session']['id']; $got = [$st['item']['id']];
check('first task is not a sentence already right 3 times', !isset($drilled[$got[0]]), $got);
echo $bad ? "SOME FAILED\n" : "ALL PASS\n";
