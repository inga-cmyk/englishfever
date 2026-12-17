<?php
// php app/tests/bank_update_test.php
// Uses an in-memory database only. Never connects to the configured student DB.
putenv('EF_DEV=1');
require __DIR__ . '/../src/Auth.php';
require __DIR__ . '/../src/Content.php';
require __DIR__ . '/../src/Grader.php';
require __DIR__ . '/../src/Db.php';
require __DIR__ . '/../src/Stats.php';
require __DIR__ . '/../src/Path.php';
require __DIR__ . '/../src/Engine.php';
require __DIR__ . '/../src/Reports.php';
require __DIR__ . '/../src/Mistakes.php';
Config::load();

$n = 0;
function check(bool $ok, string $why): void {
    global $n;
    $n++;
    if (!$ok) throw new RuntimeException($why);
}
$active = array_column(Content::items(), null, 'id');
$published = json_decode(file_get_contents(__DIR__ . '/../authoring/history/published_items.json'), true);
foreach ($published as $original) {
    $found = Content::item($original['id']);
    check($found !== null, 'Published question disappeared: ' . $original['id']);
    unset($found['d'], $found['scaffold'], $found['err'], $found['practice_only']);   // worked out when the bank loads, or a flag (not content)
    unset($original['practice_only']);   // a flag, not content (a release record may carry it)
    if (isset($found['moved_from']) && $found['moved_from'] === ($original['skill'] ?? null)) { $found['skill'] = $found['moved_from']; unset($found['moved_from']); }   // a point moved to another topic (topic_layout.MOVES): same task, served in the new topic
    check($found === $original, 'Published question was rewritten: ' . $original['id']);
}
$retired = require __DIR__ . '/../content/retired.php';
foreach ($retired as $old) {
    check(!isset($active[$old['id']]), 'Retired question entered the active pool');
    $stem = preg_replace('/-r\d+$/', '', $old['id']); $rev = preg_match('/-r(\d+)$/', $old['id'], $m) ? (int) $m[1] : 1;
    $replacement = null;   // the active version of the same question with a higher revision number (numbers can skip when intermediate versions were recorded)
    foreach ($active as $aid => $a) if (preg_match('/^' . preg_quote($stem, '/') . '-r(\d+)$/', $aid, $mm) && (int) $mm[1] > $rev) $replacement = $a;
    if ($replacement === null && $old['skill'] === 'past_simple' && $old['level'] === 'B1.2') continue;   // used to moved to its own topic (27 October): removed, no replacement
    if ($replacement === null && $stem === 'var-pp-b11-match-01') continue;   // retired without a replacement (12 November: too easy)
    if ($replacement === null && in_array($stem, ['cz-B11-1a', 'ps-B11-2a'], true)) continue;   // removed by the B1 recheck (blind round r21, 22 November): no task could be repaired   // retired without a replacement (12 November: too easy)
    check($replacement !== null, 'Missing corrected replacement');
    foreach (['skill', 'level', 'bloom', 'kind'] as $key) {
        if ($key === 'kind' && in_array($stem, ['rv-C11-3a', 'ppc-B12-3a'], true)) continue;   // ppc-B12-3a: a gap that past forms also fitted became a choice (blind round r21b, 22 November)
        if ($key === 'level' && strncmp((string) $old['level'], 'C1', 2) === 0 && $replacement['level'] === 'B2.2') continue;   // no C1 level any more: C1 tasks became B2.2 (teacher, 12 November, U3 A)
        if ($key === 'kind' && in_array($stem, ['rs-B11-6a', 'rs-B12-3a', 'rs-B21-3a', 'rq-B21-3a', 'rq-B22-3a', 'rq-B22-6a', 'rv-B22-6a'], true)) continue;   // typed reports became "complete from the start" gaps (12 November)   // a typed gap became a word-bank gap: the quote already gave the missing words away (teacher, 3 November)
        if ($key === 'skill' && ($replacement['moved_from'] ?? null) === $old['skill']) continue;   // a point moved to another topic (topic_layout.MOVES, 10 December)
        check($old[$key] === $replacement[$key], "Correction changed $key");
    }
}
check(count($active) === 485, 'Unexpected active question count');   // +3: written indirect questions B1 (22 November); -1: var-pp-b11-match-01 retired (12 November)
check(count($retired) === 567, 'Unexpected correction count');   // +1: learner report of 17 December (pc-B11-5a stay); +2: learner reports of 16 December (pc-B11-5a, fu-A22-5a); +2: learner reports of 14 December (cz-A22-5a, pc-B11-5a); +1: fu-A22-2a plan wording (learner report, 12 December); +1: psp-A22-5a subject *The tickets* (teacher, 9 December); +4: blind wave 2 of B1 (r22, 9 December); +1: pasp-B12-5a gate fix (8 December); +2: gate mistake (7 December); +30: reports and fixes of 2-6 December (count not updated then); +1: word order with the people swapped, rq-B12-3c (2 December); +2: learners' flags of 29 November (ct-B21-6a, var-pasp-b12-match-01); +35: B1 recheck wave 1 (blind round r21, 22 November); +2: explanations with the task's own example (22 November); +17: B2 recheck of 22 November (blind rounds r20, r20b); +7: indirect questions B1 (21 November); +2: tester's report of 21 November (cs-B12-2a, psp-A22-5a; the other four revise versions not yet in the ledger); +1: (will) in the brackets, tester's report (16 November); +1: report tasks give the start (14 November); +3: blind check round 1 (6 new versions, 3 of them reuse recorded intermediate versions); +6: rebuilds of 14 November; +23: part A of 14 November (situation removed before a choice); +4: part B (refused correct answers); +2: reports of 13 November; +38: the draft of 11-12 November; +42: C1 tasks became B2.2 (12 November)
check(Content::item('unknown-id') === null, 'Unknown ID should return null');

$grade = fn(string $id, $answer) => Grader::grade(Content::item($id), $answer);
check($grade('cf-B11-3b-r2', ['arrive'])['correct'], 'arrive must fit');
check(!$grade('cf-B11-3b-r2', ['get'])['correct'], 'get at must not pass');
check($grade('ca-C11-4a-r3', 'Unless you hurry, we will miss the flight.')['correct'], 'the same-meaning option is the key');
check(!$grade('ca-C11-4a-r3', 'If you hurry, we will miss the flight.')['correct'], 'the reversed option is wrong');
check($grade('ct-B21-3a-r2', "If I'd seen the sign, I wouldn't have parked there.")['correct'], "I'd seen = I had seen");
check($grade('ct-B21-3a-r2', "I'd not have parked there if I had seen the sign.")['correct'], "I'd not have = I would not have");
check(!$grade('ct-B21-3a-r2', "If I'd seen the sign, I'd have parked there.")['correct'], "a different meaning is still wrong");
check($grade('psp-B12-3b-r2', 'Every day the rooms are cleaned.')['correct'], 'time phrase first');
check($grade('ip-B12-3a-r2', 'Could you please tell me what time the museum closes?')['correct'], 'please is fine');
check($grade('rs-B12-3a-r2', 'Kate said she was leaving now.')['correct'], 'the time word may stay');
check($grade('rv-C12-3a-r2', 'my sister suggested seeing a doctor about that cough.')['correct'], 'suggested seeing is a correct report (learner report)');
check($grade('rv-C12-3a-r2', 'My sister said I should see a doctor about that cough.')['correct'], 'said I should see is a correct report');
check(!$grade('rv-C12-3a-r2', 'My sister suggested to see a doctor about that cough.')['correct'], 'suggested to see is not');
check(Content::item('var-ca-c11-order-01-r2')['sentence'] === 'had I known about the delay I would have called you', 'the inverted conditional has its object');
check(!in_array('Both are about the past.', Content::item('ct-B22-2a-r2')['wrong'], true), 'the illogical option is gone');
check(Content::item('pasp-B11-3a-r2')['q'] === 'Where ___ this photo ___? (take)', 'the film sentence is replaced');
check($grade('ct-B22-3a-r2', ["hadn't been driving", "wouldn't have lost"])['correct'], 'hadn\'t been driving is also correct');
check($grade('ct-B22-3a-r2', ["hadn't driven", "wouldn't have lost"])['correct'], 'hadn\'t driven stays correct');
check(!$grade('cf-B11-3b-r2', ['reach'])['correct'], 'reach at must not pass');
check($grade('pp-B12-3a', ['have', 'been studying'])['correct'], 'Per-blank alternatives regressed');
check($grade('ps-A21-6a-r2', 'She has breakfast every day.')['correct'], 'has rejected');
check($grade('ps-A21-6a-r2', 'He usually goes to work at eight.')['correct'], 'adverb rejected');
check(!$grade('ps-A21-6a-r2', 'She work every day.')['correct'], 'missing third-person ending accepted');
check($grade('ps-B11-6a-r2', 'My class starts at noon. It finishes at two.')['correct'], 'Written time rejected');
check($grade('ppp-B11-6a-r2', "The room's been cleaned this week.")['correct'], 'contracted has been rejected');
check($grade('fup-B11-6a-r2', "The library'll be opened next year.")['correct'], 'contracted will rejected');

$new = array_filter($active, fn($i) => strpos($i['id'], 'var-') === 0);
check(count($new) === 47, 'Expected 47 new variety tasks');   // -1: var-pp-b11-match-01 retired (12 November)
foreach ($new as $it) {
    check(in_array($it['kind'], ['order', 'match', 'gap'], true), 'Variety task is not drag and drop');
    if ($it['kind'] === 'gap') {
        check(!empty($it['bank']), 'Gap task missing its word bank');
        $answers = array_column($it['answers'], 0);
        foreach (array_diff($it['bank'], $answers) as $decoy) {
            foreach ($answers as $index => $answer) {
                $wrong = $answers;
                $wrong[$index] = $decoy;
                check(!Grader::grade($it, $wrong)['correct'], 'Bank distractor accepted');
            }
        }
    }
    if ($it['kind'] === 'order') {
        $result = Grader::grade($it, explode(' ', $it['sentence']));
        check($result['show'] === $it['display_answer'], 'Punctuated model lost');
        check((bool) preg_match('/[.!?]$/', $result['show']), 'Model lacks end punctuation');
    }
}
check($grade('var-cf-a22-order-01', explode(' ', 'if it rains we will stay indoors'))['show'] === 'If it rains, we will stay indoors.', 'Conditional comma missing');

// Existing attempts, XP, level estimates and activity must stay byte-for-byte
// unchanged when the new bank is loaded, a session resumes, or new items are picked.
Db::connect(['driver' => 'sqlite', 'sqlite' => ':memory:']);
Db::migrate();
$now = time();
foreach ([1, 2] as $id) Db::insert('users', ['id' => $id, 'provider' => 'guest', 'nickname' => "Test $id", 'nickname_key' => "test-$id", 'created_at' => $now]);
$state = ['current' => 'ps-B11-4a', 'seed' => 1, 'served' => ['ps-B11-4a'], 'theta' => [], 'g' => 2.0, 'last' => []];
$sid = Db::insert('psessions', ['user_id' => 1, 'mode' => 'practice', 'skills' => '["present_simple"]', 'level' => 'B1.1', 'target_len' => 10,
    'state' => json_encode($state), 'n' => 1, 'n_correct' => 1, 'xp' => 16, 'started_at' => $now]);
Db::insert('attempts', ['user_id' => 1, 'psession_id' => $sid, 'item_id' => 'cf-B12-4a', 'skill' => 'cond_first', 'level' => 'B1.2',
    'bloom' => 4, 'correct' => 1, 'answer' => "Unless you don't hurry, you will be late.", 'xp' => 16, 'created_at' => $now]);
Db::insert('skill_state', ['user_id' => 1, 'skill' => 'cond_first', 'theta' => 4.1, 'n' => 8, 'n_correct' => 6, 'updated_at' => $now]);
Db::insert('activity', ['user_id' => 1, 'day' => Stats::today(), 'seconds' => 180, 'answers' => 8, 'xp' => 112]);
$snapshot = fn() => array_map(fn($table) => Db::all("SELECT * FROM $table WHERE user_id = 1 ORDER BY 1"), ['attempts', 'skill_state', 'activity', 'psessions']);
$before = $snapshot();
$dashboard = Stats::dashboard(1);
$resume = Engine::current(1, $sid);
check(in_array('I am liking this song.', $resume['item']['options'], true), 'Pending session silently switched question version');
check(Content::item('cf-B12-4a')['q'] === 'Which sentence is NOT correct?', 'Old answer history now shows a rewritten prompt');
check(Content::item('cf-B12-4a-r2')['q'] !== Content::item('cf-B12-4a')['q'], 'Correction was not applied to new version');
foreach (Content::liveMeta()["skills"] as $skill) {
    $session = Engine::start(2, 'practice', [$skill['id']], $skill['levels'][0], 5);
    check(isset($active[$session['item']['id']]), 'New session selected a retired question');
}
check($before === $snapshot(), 'Historical results or pending session changed');
check($dashboard === Stats::dashboard(1), 'Existing dashboard totals changed');
echo "OK: $n history, correction, drag-and-drop and in-memory integration checks\n";
