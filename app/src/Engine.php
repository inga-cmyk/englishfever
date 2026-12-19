<?php
// Adaptive practice engine: picks the next task, updates the learner's estimate, writes the log.

final class Engine
{
    public const PLACEMENT_LEN = 24;
    private const LEVELS = ['A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2'];

    /** The levels of the app, lowest first (tests). */
    public static function levels(): array { return self::LEVELS; }
    public const PLACEMENT_SIZES = [12, 24, 40];
    /** Level tests made by this version of the test carry state plv = 2; older ones overestimated the level (teacher, 16 November). */
    public const PLACEMENT_V = 2;
    /** A learner may take the level test again after this many days; an old test (no plv) can be retaken at once. */
    public const RETAKE_DAYS = 14;
    /** Share of each question type in a practice session, per 10: 3 choose, 4 drag (order, word bank, matching), 2 type a word or words, 1 type the whole sentence. Open writing is rare on purpose. */
    /** Topics with the mistakes Latvian adults make most (he work, no article, I have seen yesterday, What you want?, in Monday, listen music, will after when, if I would, must to ...). */
    public const TYPICAL = ['present_simple' => 1, 'agreement' => 1, 'articles' => 1, 'articles_b1' => 1, 'present_perfect' => 1, 'past_simple' => 1, 'prep_time_place' => 1,
        'dep_prepositions' => 1, 'subject_object_q' => 1, 'time_clauses' => 1, 'cond_first' => 1, 'cond_second' => 1, 'cond_third' => 1, 'modal_verbs' => 1, 'verb_patterns' => 1,
        'quantity' => 1, 'rep_statements' => 1, 'ind_polite' => 1, 'comparison' => 1, 'future' => 1, 'used_to' => 1, 'compare_past' => 1, 'unreal_time' => 1];

    /** A task where the learner types the form into a gap (no word bank): it cannot be guessed. */
    public static function typedForm(array $it): bool
    {
        return $it['kind'] === 'gap' && empty($it['bank']);
    }

    public const MIX = ['choose' => 0.3, 'drag' => 0.4, 'word' => 0.2, 'sentence' => 0.1, 'write' => 0.0];

    /** @return string choose | drag | word | sentence | write */
    public static function typeGroup(array $it): string
    {
        switch ($it['kind']) {
            case 'mcq': return 'choose';
            case 'order': case 'match': return 'drag';
            case 'gap': return !empty($it['bank']) ? 'drag' : 'word';
            case 'text': return 'sentence';
        }
        return 'write';
    }

    // ───────── sessions ─────────

    /** The questions of a Second Chance: [queue, own sentences, reviews]; $skills limits it to those topics (no reviews then). */
    /** Start "Let's fix these right away" for the mistakes of practice $from (not the level test). */
    public static function startFixNow(int $uid, int $from): array
    {
        $ses = Db::one('SELECT mode FROM psessions WHERE id = ? AND user_id = ?', [$from, $uid]);
        if (!$ses || $ses['mode'] === 'placement') throw new ApiError('Not found.', 404);
        $ids = array_values(array_unique(array_column(Db::all("SELECT item_id FROM attempts WHERE psession_id = ? AND user_id = ? AND correct = 0 AND answer <> '(skipped)'", [$from, $uid]), 'item_id')));
        if (!$ids) throw new ApiError('No mistakes to fix here. Nice work!', 404);
        self::$fixOnly = $ids;
        try { return self::start($uid, 'comeback', [], null, 10, null, 'fix_now'); } finally { self::$fixOnly = null; }
    }

    /** "Let's fix these right away" (teacher, 12 December): the mistake ids of one practice that a Second Chance takes now. */
    public static ?array $fixOnly = null;

    public static function comebackQueue(int $uid, array $skills = []): array
    {
        // "Comeback": the learner's open mistakes, each met again as a similar task
        $queue = Mistakes::queue($uid, 5);
        $review = array_slice(Mistakes::reviewDue($uid), 0, 2);   // 1-2 mistakes fixed a few days ago, checked again in a new sentence
        if ($skills) {   // "Practise this rule again" after a practice (teacher's tester, 3 December): only the open mistakes of the topics just practised
            $queue = array_slice(array_values(array_filter(Mistakes::queue($uid, 200), fn($id) => in_array(Content::item($id)['skill'] ?? '', $skills, true))), 0, 5);
            $review = [];
        }
        if (self::$fixOnly !== null) {   // only the mistakes of the practice just finished, no reviews
            $queue = array_values(array_filter(Mistakes::queue($uid, 200), fn($id) => in_array($id, self::$fixOnly, true)));
            $review = [];
        }
        if (!$queue && !$review) throw new ApiError('No mistakes are waiting right now. Nice work!', 404);
        // each open mistake twice (teacher, 16 November): first the same sentence the learner got wrong, then the most similar
        // task of the same grammar point; a review comes once, in a new sentence
        $own = [];
        $q2 = [];
        $openIds = array_fill_keys($queue, true);
        // the sentence the learner got wrong comes back on another day, not right after the mistake (teacher, 23 November, a learner's
        // wish): a mistake made today gets only a different task of its point now; with no such task it waits for another day
        $openDay = Mistakes::scan($uid)['open'];
        $today = date('Y-m-d');
        foreach ($queue as $mid) {
            $mt = Content::item($mid); $pt = $mt ? Content::point($mt) : null;
            $hasTwin = $pt === null || Mistakes::twinOfPoint($uid, $mid, $openIds, $pt) !== null;
            $madeToday = ($openDay[$mid]['day'] ?? '') === $today;
            if ($madeToday && !$hasTwin) continue;
            // the learner's own sentence comes back once; after that only other sentences of the same point, while there are any
            // (teacher, 14 December, option C: "the same sentences every time")
            $ownAgain = !$madeToday && (!$hasTwin || ($openDay[$mid]['shown'] ?? 0) === 0);
            $need = ($ownAgain ? 1 : 0) + ($hasTwin ? 1 : 0);
            if (count($q2) + $need > 10 - count($review)) break;
            if ($ownAgain) { $own[count($q2)] = true; $q2[] = $mid; }
            if ($hasTwin) $q2[] = $mid;   // no other task of the point: the sentence alone
        }
        if (!$q2 && !$review) throw new ApiError('Your mistakes from today will come back tomorrow in Second Chance. Nice work!', 404);
        $queue = array_merge($q2, $review);
        return [$queue, $own, $review];
    }


    public static function start(int $uid, string $mode, array $skills, ?string $level, int $len, ?array $fullLevels = null, ?string $source = null, ?string $point = null): array
    {
        $meta = Content::liveMeta();
        $all = array_column($meta['skills'], 'id');
        if ($point !== null && $mode === 'practice') {   // a new grammar point on its own (the New group, teacher 15 November): its topic, its levels, only its tasks
            $np = array_values(array_filter($meta['new_points'] ?? [], fn($p) => $p['id'] === $point))[0] ?? null;
            if (!$np) throw new ApiError('This topic is not available.', 404);
            $skills = [$np['skill']]; $fullLevels = $np['levels']; $source = 'new_point';
        } else $point = null;
        $smart = false;
        $comeback = false;
        if ($mode === 'comeback') {
            [$queue, $own, $review] = self::comebackQueue($uid, $skills);
            $comeback = true;
            $mode = 'practice';
            $skills = array_values(array_unique(array_map(fn($id) => Content::item($id)['skill'], $queue)));
            $level = Content::item($queue[0])['level'];
            $len = count($queue);
        } elseif ($mode === 'placement') {
            $ps = self::placementStatus($uid);
            if (!$ps['can_retake'] && Db::val('SELECT role FROM users WHERE id = ?', [$uid]) !== 'teacher')
                throw new ApiError('You can take the level test again on ' . date('j M', (int) $ps['retake_at']) . '.', 409);
            $skills = $all;
            $level = 'A2.2';
            $len = in_array($len, self::PLACEMENT_SIZES, true) ? $len : self::PLACEMENT_LEN;
        } else {
            if ($mode === 'smart') {
                // "Surprise me": the app chooses topics from the learner's own mistakes and gaps
                [$skills, $level, $firstTime] = self::smartPick($uid, $all) + [2 => false];
                if ($firstTime && $source !== 'advent') $len = 8;   // a new learner: a short taste of the most common mistakes (teacher, 27 October)
                $smart = true;
                $mode = 'practice';
                // rule A (teacher, 2 November): after the placement test the topics come from My learning path, not from the most
                // mistakes: the recommended step and the next open step, at their levels; the mix adds review and a step up
                $path = Path::forUser($uid);
                if (!$firstTime && $path['current'] !== null) {
                    $pick = []; $lv = [];
                    $from = array_search($path['current'], array_column($path['steps'], 'id'), true);
                    foreach (array_slice($path['steps'], (int) $from) as $x) {
                        if (count($pick) >= 2) break;
                        if ($x['id'] !== $path['current'] && ($x['done'] || $x['status'] === 'likely' || $x['level'] !== $path['steps'][$from]['level'])) continue;
                        $pick[] = $x; $lv = array_merge($lv, $x['levels']);
                    }
                    $skills = array_values(array_unique(array_merge(...array_map(fn($x) => $x['topics'], $pick))));
                    $mixLevels = array_values(array_unique($lv)); sort($mixLevels);
                    $level = $mixLevels[0];
                }
            }
            if ($fullLevels !== null) {
                // levels first: whole levels (A2, B1 ...), with or without topics; no topic = a mix of the topics that have questions there
                $halfLevels = array_values(array_intersect($meta['levels'], array_map('strval', $fullLevels)));   // a learning-path step sends its own half-levels (A2.2, B1.2 ...)
                $fullLevels = array_values(array_intersect(Content::FULL_LEVELS, array_map('strval', $fullLevels)));
                $allowed = array_values(array_filter($meta['levels'], fn($l) => in_array($l, $halfLevels, true) || in_array(substr($l, 0, 2), $fullLevels, true)));
                if (!$fullLevels && !$halfLevels) throw new ApiError('Choose a level.', 400);
                if (!$allowed) throw new ApiError('No questions at this level yet.', 404);
                $counts = Content::levelCounts()['by_half'];
                $have = fn($sid) => array_sum(array_map(fn($f) => $counts[$sid][$f] ?? 0, $allowed));
                $skills = array_values(array_filter(array_intersect($skills, $all), fn($sid) => $have($sid) > 0));
                if (!$skills) $skills = array_values(array_filter($all, fn($sid) => $have($sid) >= 8));   // a mix
                if (!$skills) throw new ApiError('No questions at this level yet.', 404);
                $level = $allowed[0];
            }
            $skills = array_values(array_intersect($skills, $all));
            if (!$skills) throw new ApiError('Choose at least one topic.', 400);
            if (!isset(Content::BASE[$level]) || !in_array($level, $meta['levels'], true)) throw new ApiError('Choose a level.', 400);
            $len = max($source === 'advent_more' ? 1 : 5, min(30, $len ?: 10));   // "Do 3 more" for an Advent door asks exactly that many (teacher, 6 December)
        }
        // close old unfinished sessions of this user
        Db::q('UPDATE psessions SET ended_at = ? WHERE user_id = ? AND ended_at IS NULL', [time(), $uid]);

        $state = ['current' => null, 'seed' => random_int(1, 1 << 30), 'served' => [], 'theta' => [], 'g' => 2.0, 'last' => []];
        if ($smart) $state['smart'] = true;
        if ($mode === 'placement') $state['plv'] = self::PLACEMENT_V;   // this version of the level test (teacher, 16 November)
        if ($mode === 'placement' && $source === 'diagnostic') { $state['notyped'] = true; $state['pl_start'] = 'A2'; }   // skipped both the self-assessment and the test: a test without typing from A2 (teacher, 1 December)
        if ($comeback && self::$fixOnly !== null) $state['fixnow'] = true;
        if ($comeback) { $state['comeback'] = true; $state['queue'] = $queue; $state['own'] = $own; $state['review'] = array_fill_keys($review, true); }
        if (!empty($allowed)) $state['levels'] = $allowed;
        if ($point !== null) $state['point'] = $point;
        // 60 / 25 / 15 (teacher, 2 November): a path step and Surprise me mix the step, review and a step up; a chosen topic stays as chosen
        if ($mode === 'practice' && $smart && isset($mixLevels)) {   // a path step is only its own topic now (teacher, 6 November); Surprise me keeps the mix
            $mainLevels = $mixLevels ?? ($allowed ?? [$level]);
            $state['mix'] = Path::sessionMix($uid, $skills, $mainLevels, $len, $path ?? null);
            $state['levels'] = $mainLevels;
        }
        if ($mode === 'placement') {
            // placement: climb level by level (A2, B1, B2 ...) in blocks of 3 questions, then fine-tune around the ability found
            $ladder = array_values(array_filter(array_unique(array_map(fn($l) => substr($l, 0, 2), $meta['levels'])), fn($l) => $l !== 'C1'));   // no C1 in the level test (teacher, 22 November: one C1 topic, practice only)
            // start at the level the learner gave (teacher, 6 November: tasks far too easy or too hard lower engagement); "I don't know": the first level
            $sl = (string) Db::val('SELECT self_level FROM users WHERE id = ?', [$uid]);
            if ($sl === 'C1') $sl = end($ladder);   // the app has no C1 any more: the top level (teacher, 12 November, U3 A)
            $startLv = (!empty($state['pl_start']) || !in_array($sl, $ladder, true)) ? $ladder[0] : $sl;
            $state['pl'] = ['ladder' => $ladder, 'start' => $startLv, 'down' => false, 'lv' => $startLv, 'n' => 0, 'c' => 0, 'nn' => 0, 'cc' => 0, 'bn' => 0, 'done' => false, 'passed' => [], 'long' => $len >= 40, 'strict' => $len <= 12];   // the full test asks two blocks at the first level, so A2 and B1 can be told apart
        }
        $state['fixed'] = 0;
        if ($mode === 'practice') {
            foreach ($skills as $s) {
                $row = Db::one('SELECT theta, n FROM skill_state WHERE user_id = ? AND skill = ?', [$uid, $s]);
                $init = Content::BASE[$level] + 0.3;
                if ($smart) $state['theta'][$s] = ($row && $row['n'] >= 3) ? (float) $row['theta'] : $init;
                else $state['theta'][$s] = ($row && $row['n'] >= 4) ? round(($row['theta'] + $init) / 2, 3) : $init;
            }
        }
        $sid = Db::insert('psessions', [
            'user_id' => $uid, 'mode' => $mode, 'skills' => json_encode($skills), 'level' => $level,
            'target_len' => $len, 'state' => json_encode($state), 'started_at' => time(),
            'source' => $source !== null && in_array($source, Usage::SOURCES, true) ? $source : null,
        ]);
        $ses = self::load($uid, $sid);
        $item = self::pickNext($ses);
        if (!$item) throw new ApiError('No questions found for this choice yet.', 404);
        $ses['state']['current'] = $item['id'];
        $ses['state']['served'][] = $item['id'];
        self::save($ses);
        return ['session' => self::pub($ses), 'item' => self::publicTask($ses, $item, $ses['state']['seed'] + count($ses['state']['served']))];
    }

    /** A session of exactly these tasks, in this order ("Try it" on the card about fixed reports, teacher 4 December). */
    public static function startList(int $uid, array $ids, string $source): array
    {
        $items = array_values(array_filter(array_map(fn($id) => Content::item((string) $id), array_slice($ids, 0, 30))));
        if (!$items) throw new ApiError('No questions found for this choice yet.', 404);
        $skills = array_values(array_unique(array_column($items, 'skill')));
        $level = $items[0]['level'];
        Db::q('UPDATE psessions SET ended_at = ? WHERE user_id = ? AND ended_at IS NULL', [time(), $uid]);
        $state = ['current' => null, 'seed' => random_int(1, 1 << 30), 'served' => [], 'theta' => [], 'g' => 2.0, 'last' => [], 'list' => array_column($items, 'id'), 'fixed' => 0];
        foreach ($skills as $s) {
            $row = Db::one('SELECT theta, n FROM skill_state WHERE user_id = ? AND skill = ?', [$uid, $s]);
            $init = (Content::BASE[$level] ?? 0) + 0.3;
            $state['theta'][$s] = ($row && $row['n'] >= 4) ? round(($row['theta'] + $init) / 2, 3) : $init;
        }
        $sid = Db::insert('psessions', [
            'user_id' => $uid, 'mode' => 'practice', 'skills' => json_encode($skills), 'level' => $level,
            'target_len' => count($items), 'state' => json_encode($state), 'started_at' => time(),
            'source' => in_array($source, Usage::SOURCES, true) ? $source : null,
        ]);
        $ses = self::load($uid, $sid);
        $item = self::pickNext($ses);
        $ses['state']['current'] = $item['id'];
        $ses['state']['served'][] = $item['id'];
        self::save($ses);
        return ['session' => self::pub($ses), 'item' => self::publicTask($ses, $item, $ses['state']['seed'] + count($ses['state']['served']))];
    }

    public static function resume(int $uid): ?array
    {
        $row = Db::one('SELECT id FROM psessions WHERE user_id = ? AND ended_at IS NULL AND started_at > ? ORDER BY id DESC LIMIT 1', [$uid, time() - 6 * 3600]);
        if (!$row) return null;
        return self::current($uid, (int) $row['id']);
    }

    public static function current(int $uid, int $sid): array
    {
        $ses = self::load($uid, $sid);
        if ($ses['ended_at'] !== null || !$ses['state']['current']) throw new ApiError('This session is finished.', 409);
        $item = Content::item($ses['state']['current']);
        return ['session' => self::pub($ses), 'item' => self::publicTask($ses, $item, $ses['state']['seed'] + count($ses['state']['served']))];
    }

    /** How long the learner read the feedback of the task before this one (from the feedback to Next), stored on that answer. */
    public static function feedbackTime(int $uid, int $sid, int $ms): void
    {
        if ($ms <= 0) return;
        $last = Db::one('SELECT id FROM attempts WHERE user_id = ? AND psession_id = ? ORDER BY id DESC LIMIT 1', [$uid, $sid]);
        if ($last) Db::q('UPDATE attempts SET fb_ms = ? WHERE id = ? AND fb_ms IS NULL', [min(600000, $ms), $last['id']]);
    }

    public static function answer(int $uid, int $sid, string $itemId, $answer, int $timeMs, bool $skip = false): array
    {
        $ses = self::load($uid, $sid);
        if ($ses['ended_at'] !== null) throw new ApiError('This session is finished.', 409);
        $st = &$ses['state'];
        if ($st['current'] !== $itemId) throw new ApiError('This task was already answered.', 409);
        $item = Content::item($itemId);
        $answer = $skip ? '' : self::cleanAnswer($answer);   // Skip = "I don't know": counted as not known, no guessing, no XP (teacher, 27 October)
        $g = Grader::grade($item, $skip ? (in_array($item['kind'], ['gap', 'order', 'match'], true) ? [] : '') : $answer);
        // a word slip counted as correct (teacher, 12 December): noted for the teacher's review on the Usage page
        if (!empty($g['correct']) && preg_grep('/^Grammar correct! Use the word from the task/', $g['notes'] ?? [])) Usage::record($uid, [['word_slip', $itemId]]);
        $ok = $skip ? false : $g['correct'];
        // open writing: the AI check adds what the pattern check cannot see (agreement, word order ...); without a key nothing changes
        $ai = (!$skip && $item['kind'] === 'write') ? AiGrader::check($item, is_array($answer) ? (string) ($answer[0] ?? '') : (string) $answer) : null;
        if ($ai && !$ai['correct'] && $g['correct']) {
            $ok = false;
            $g['correct'] = false;
            $g['specific'] = AiGrader::line($ai, false);
            $g['specific_lv'] = AiGrader::line($ai, true) ?: null;
            $g['notes'] = [];
        }
        if ($skip) { $g['specific'] = $g['specific_lv'] = $g['err'] = null; $g['notes'] = []; $g['near'] = false; }
        $skill = $item['skill'];
        $d = $item['d'];

        // fix it now (teacher, 16 December): in a practice, the wrong answers come back at the end of the same session
        $fixOn = self::fixEligible($ses);
        $fixing = $fixOn && !empty($st['fixing']);
        $fe = $fixing ? $st['fixq'][$st['fixcur']] : null;
        // XP only once per day per item when correct, so repeating one easy task does not farm points
        $xp = 0;
        if ($fixing) {
            $xp = $ok ? (($fe['tries'] ?? 0) === 0 ? 5 : 3) : 0;   // fixed at the first try +5, at the second +3; wrong or skipped 0
        } elseif ($ok) {
            $xp = 8 + 2 * $item['bloom'];
            $dup = Db::val('SELECT COUNT(1) FROM attempts WHERE user_id = ? AND item_id = ? AND correct = 1 AND created_at > ?', [$uid, $itemId, time() - 86400]);
            if ($dup) $xp = 0;
        } else {
            $xp = 0;   // no XP for a wrong answer any more (teacher, 16 December; before: +2)
        }
        if ($ok && isset($st['bonus_from']) && count($st['served']) > $st['bonus_from']) $xp *= 2;   // a bonus question after Second Chance: double XP
        if ($ok && !empty($st['fixnow']) && $xp > 0) $xp += 5;   // a mistake fixed right away: +5 XP (teacher, 12 December)

        // learner estimate (Elo style); a fix of a sentence just shown is memory, not evidence: no estimate, no level, no mistake record
        $theta = $st['theta'][$skill] ?? null;
        if (!$fixing) {
        $theta = $st['theta'][$skill] ?? ($ses['mode'] === 'placement' ? $st['g'] : Content::BASE[$ses['level']] + 0.3);
        $seen = count(array_filter($st['last'], fn($h) => $h['skill'] === $skill));
        $k = $seen < 2 ? 0.5 : 0.3;
        $p = 1 / (1 + exp(-1.7 * ($theta - $d)));
        $theta = max(0.5, min(9.5, $theta + $k * (($ok ? 1 : 0) - $p)));
        $st['theta'][$skill] = round($theta, 3);
        $pg = 1 / (1 + exp(-1.7 * ($st['g'] - $d)));
        $st['g'] = round(max(0.5, min(9.5, $st['g'] + 0.4 * (($ok ? 1 : 0) - $pg))), 3);
        $st['last'][] = ['skill' => $skill, 'correct' => $ok ? 1 : 0, 'd' => $d, 'bloom' => $item['bloom'], 'level' => substr($item['level'], 0, 2), 'sc' => Content::scaffold($item)];
        if ($ses['mode'] === 'placement') self::plAdvance($st, substr($item['level'], 0, 2), $ok);
        }

        // the kinds of mistake this answer is evidence for (background only): a wrong option or hint that names one, else the task's own list
        $errCodes = (!$ok && !empty($g['err'])) ? [$g['err']] : Content::errors($item);
        $before = ($ses['mode'] === 'placement' || $fixing) ? null : Mistakes::scan($uid);
        $now = time();
        // research fields: how often this learner has met the task, and why it was served (judged before this answer is stored)
        $prev = Db::one('SELECT COUNT(1) AS c, (SELECT correct FROM attempts WHERE user_id = ? AND item_id = ? ORDER BY id DESC LIMIT 1) AS last FROM attempts WHERE user_id = ? AND item_id = ?', [$uid, $itemId, $uid, $itemId]);
        $seen = (int) ($prev['c'] ?? 0);
        $why = $fixing ? 'fix_same_session' : (!empty($ses['bonus']) || (isset($st['bonus_from']) && count($st['served']) > $st['bonus_from']) ? 'bonus'
            : (!empty($st['comeback']) ? 'second_chance' : ($st['why'][$itemId] ?? ($seen === 0 ? 'new' : ((int) $prev['last'] === 1 ? 'again_after_right' : 'again_after_wrong')))));   // same_point / needs_point: chosen by the grammar map after a mistake (14 November)
        static $ver = null; $ver ??= (string) ((@include __DIR__ . '/version.php')['version'] ?? '');
        $lang = (string) (Db::val('SELECT lang FROM users WHERE id = ?', [$uid]) ?? '');
        Db::insert('attempts', [
            'user_id' => $uid, 'psession_id' => $sid, 'item_id' => $itemId, 'skill' => $skill, 'level' => $item['level'],
            'bloom' => $item['bloom'], 'correct' => $ok ? 1 : 0, 'answer' => $skip ? '(skipped)' : mb_substr(is_array($answer) ? implode($item['kind'] === 'order' ? ' ' : ' / ', array_map('strval', $answer)) : (string) $answer, 0, 500),
            'time_ms' => max(0, min(600000, $timeMs)), 'xp' => $xp, 'created_at' => $now,
            'for_item' => !empty($st['comeback']) ? (function () use ($st) { $q = $st['queue'][count($st['served']) - 1] ?? null; return $q === null ? null : ($st['queue_extra'][$q] ?? $q); })() : null,
            'err' => $errCodes ? implode(',', $errCodes) : null,
            'note' => ($ok && !empty($g['notes'])) ? mb_substr(implode(' ', $g['notes']), 0, 300) : null,
            'ai' => $ai ? json_encode(['ok' => $ai['correct'], 'fixes' => $ai['fixes'], 'model' => $ai['model']], JSON_UNESCAPED_UNICODE) : null,
            'exposure' => $seen + 1, 'served_why' => $why, 'app_ver' => $ver ?: null, 'lang' => $lang === 'lv' ? 'lv' : 'en',
        ]);
        // a task reported before it was answered (the placement test's Report link sits above the task): the report gets this answer, so the teacher sees it (teacher, 30 November)
        Db::q('UPDATE reports SET answer = ?, correct = ? WHERE user_id = ? AND item_id = ? AND answer IS NULL', [$skip ? '(skipped)' : mb_substr(is_array($answer) ? implode($item['kind'] === 'order' ? ' ' : ' / ', array_map('strval', $answer)) : (string) $answer, 0, 500), $ok ? 1 : 0, $uid, $itemId]);
        $row = $fixing ? false : Db::one('SELECT n, n_correct FROM skill_state WHERE user_id = ? AND skill = ?', [$uid, $skill]);
        if ($fixing) {
        } elseif ($row) {
            Db::update('skill_state', ['theta' => $theta, 'n' => $row['n'] + 1, 'n_correct' => $row['n_correct'] + ($ok ? 1 : 0), 'updated_at' => $now], 'user_id = ? AND skill = ?', [$uid, $skill]);
        } else {
            Db::insert('skill_state', ['user_id' => $uid, 'skill' => $skill, 'theta' => $theta, 'n' => 1, 'n_correct' => $ok ? 1 : 0, 'updated_at' => $now]);
        }
        Stats::addActivity($uid, 0, 1, $xp);
        $fixedNow = $lockedNow = false;
        if ($before !== null && $ok) {
            $after = Mistakes::scan($uid);
            $fixedNow = $after['fixed'] > $before['fixed'];
            $lockedNow = $after['locked'] > $before['locked'];   // a mistake the learner has now got right again, on another day: kept quiet, only the sound tells
        }
        if ($fixedNow) {
            $st['fixed'] = ($st['fixed'] ?? 0) + 1;
            foreach (array_diff_key($after['solid'], $before['solid']) as $fid => $_) $st['fixed_ids'][] = (string) $fid;   // which ones, for the summary
        }
        if ($lockedNow) $st['locked'] = ($st['locked'] ?? 0) + 1;
        $gapNow = $fixing ? false : self::probeAnswered($st, $itemId, $ok, $ses);
        if (!empty($st['comeback'])) $gapNow = self::comebackGap($st, $ses, $itemId, $ok) || $gapNow;

        // a similar task of the same point soon (and a point it stands on after another miss) stays; the sentence itself also comes back at the end (fix it now)
        if (!$ok && !$fixing && $ses['mode'] === 'practice' && empty($st['comeback'])) self::probeSchedule($st, $item, $errCodes, count($st['served']), (int) $ses['target_len']);
        $mainAt = $ses['n'] - count($st['fixlog'] ?? []);   // the place of this answer among the main questions
        if (!$fixing) {
            $ses['n_correct'] += $ok ? 1 : 0;
            if ($fixOn) {
                $st['mres'][$mainAt] = $skip ? 's' : ($ok ? 'g' : 'r');
                if (!$ok && !$skip) $st['fixq'][] = ['id' => $itemId, 'n' => $mainAt, 'tries' => 0, 'st' => 'todo', 'ns' => []];
            }
            if (($ses['source'] ?? '') !== 'advent' && ($door = Advent::practiceAnswer($uid, $ok))) $st['advent_doors'][] = $door;   // other practice opens doors too (teacher, 2 December)
        } else {
            $st['fixlog'][] = $st['fixcur'];
            $f = &$st['fixq'][$st['fixcur']];
            if ($skip) $f['st'] = 'skipped';
            elseif ($ok) $f['st'] = 'fixed';
            elseif (++$f['tries'] >= 2) $f['st'] = 'tomorrow';   // two tries at most, then Second Chance takes it tomorrow (andragogy review, 16 December)
            unset($f);
            array_shift($st['fixord']);
            if ($st['fixq'][$st['fixcur']]['st'] === 'todo') $st['fixord'][] = $st['fixcur'];   // wrong again: to the end of the row again
        }
        $ses['n']++;
        $ses['xp'] += $xp;
        // the main part is over when it reached its length, or when the fix-it-now row has started (the bank ran out early, e.g. a topic
        // with 7 tasks: before 17 December the answer after the last fix came back with no next task and the practice could not end)
        $mainDone = !empty($st['fixing']) || ($ses['n'] - count($st['fixlog'] ?? [])) >= $ses['target_len'];
        $done = $mainDone;
        $next = null;
        $adapt = 'same';
        if (!$fixing && !$mainDone) {
            $next = self::pickNext($ses);
            if (!$next) {
                $done = true;
            } else {
                $diff = $next['d'] - $d;
                // after a wrong answer the next task is never announced as harder, after a right one never as easier (guest test report)
                $adapt = ($ok && $diff > 0.15) ? 'harder' : ((!$ok && $diff < -0.15) ? 'easier' : 'same');
                $st['current'] = $next['id'];
                $st['served'][] = $next['id'];
            }
        }
        if ($fixOn && $done) {
            if (empty($st['fixing'])) {   // the main part is over: the wrong ones go to the end of the row, in the order they were missed
                $st['fixord'] = array_keys($st['fixq'] ?? []);
                $st['fixing'] = (bool) $st['fixord'];
            }
            $nf = !empty($st['fixing']) ? ($st['fixord'][0] ?? null) : null;
            if ($nf !== null) {
                $done = false;
                $adapt = 'same';
                $next = self::fixTask($st, $nf);
                $st['fixcur'] = $nf;
                $st['fixq'][$nf]['ns'][] = $ses['n'];
                $st['current'] = $next['id'];
                $st['served'][] = $next['id'];
            }
        }
        $summary = null;
        if ($done) {
            $st['current'] = null;
            $ses['ended_at'] = $now;
            $summary = self::buildSummary($ses);
            if ($ses['mode'] === 'placement') $st['report'] = $summary;
            if (($ses['source'] ?? '') === 'advent' && ($door = Advent::taskDone((int) $ses['user_id'], (int) $ses['id'], (int) $ses['n_correct']))) $summary['advent_door'] = $door;   // the missed door this practice opens
            if (!empty($st['advent_doors'])) $summary['advent_doors'] = $st['advent_doors'];   // doors other practice opened in this session
        }
        self::save($ses);
        if ($done) self::wallTitle((int) $ses['user_id']);

        $res = [
            'correct' => $ok,
            'show' => $g['show'],
            'specific' => $g['specific'],
            'notes' => $g['notes'] ?? [],
            'near' => !empty($g['near']),
            'alt' => !empty($g['alt']),   // a second correct form: 'specific' is its own explanation
            'why' => $item['why'],
            'skill' => $skill,
            'kind' => $item['kind'],
            'xp' => $xp,
            'adapt' => $adapt,
            'fixed' => $fixedNow,
            'locked' => $lockedNow,
            'gap' => $gapNow,
            'skipped' => $skip,
        ];
        if (isset($g['marks'])) $res['marks'] = $g['marks'];
        if ($item['kind'] === 'match') $res['pairs'] = $item['pairs'];
        // Latvian explanations (every level that has them): sent beside the English ones, the browser shows the learner's choice
        if (!empty($item['why_lv'])) {
            $res['why_lv'] = $item['why_lv'];
            $res['specific_lv'] = $g['specific_lv'] ?? null;
            if ($ai) $res['ai_checked'] = true;   // the answer was also read by the AI check
        }
        return [
            'result' => $res,
            'session' => self::pub($ses),
            'done' => $done,
            'next' => $next ? self::publicTask($ses, $next, $st['seed'] + count($st['served'])) : null,
            'summary' => $summary,
        ];
    }

    /** A new activity-wall title after a finished practice; the wall must never stop an answer from being saved. */
    private static function wallTitle(int $uid): void
    {
        try { Stats::pickWallTitle($uid); } catch (Throwable $e) { error_log('wall title: ' . $e->getMessage()); }
    }

    public static function quit(int $uid, int $sid): array
    {
        $ses = self::load($uid, $sid);
        if ($ses['ended_at'] === null) {
            $ses['ended_at'] = time();
            $ses['state']['current'] = null;
            $summary = self::buildSummary($ses);
            if ($ses['mode'] === 'placement' && $ses['n'] >= 6) $ses['state']['report'] = $summary;
            self::save($ses);
            if ((int) $ses['n'] > 0) self::wallTitle($uid);
        }
        return self::buildSummary($ses);
    }

    /**
     * "Quit without saving" (teacher, 15 December: quitting often left a 0/0 result): an empty practice is deleted; one with answers
     * is ended and left out of the learner's results and history. The answers stay (mistakes, Second Chance, research data).
     */
    public static function discard(int $uid, int $sid): void
    {
        $ses = self::load($uid, $sid);
        if ((int) $ses['n'] === 0) { Db::q('DELETE FROM psessions WHERE id = ? AND user_id = ?', [$sid, $uid]); return; }
        if ($ses['ended_at'] === null) $ses['ended_at'] = time();
        $ses['state']['current'] = null;
        $ses['state']['discarded'] = true;
        self::save($ses);
    }

    public static function summary(int $uid, int $sid): array
    {
        return self::buildSummary(self::load($uid, $sid));
    }

    /**
     * Every earlier practice, newest first (teacher, 6 December: a learner could not check afterwards how many answers were right).
     * Only what is already saved for each answer is shown, so nothing new is stored.
     */
    public static function history(int $uid, int $page = 0): array
    {
        $per = 20;
        $rows = Db::all('SELECT p.id, p.started_at, p.source, p.mode, COUNT(a.id) AS n, SUM(a.correct) AS c FROM psessions p JOIN attempts a ON a.psession_id = p.id
            WHERE p.user_id = ? AND p.state NOT LIKE \'%"discarded":true%\' GROUP BY p.id, p.started_at, p.source, p.mode ORDER BY p.started_at DESC, p.id DESC LIMIT ' . ($per + 1) . ' OFFSET ' . (max(0, $page) * $per), [$uid]);
        $more = count($rows) > $per;
        return ['sessions' => array_map(fn($r) => ['id' => (int) $r['id'], 'at' => (int) $r['started_at'], 'source' => $r['source'], 'mode' => $r['mode'],
            'n' => (int) $r['n'], 'correct' => (int) $r['c']], array_slice($rows, 0, $per)), 'more' => $more];
    }

    /** One earlier practice: each task, the learner's answer, right or wrong, and the right answer. */
    public static function historySession(int $uid, int $sid): array
    {
        $ses = Db::one('SELECT id, started_at, source, mode FROM psessions WHERE id = ? AND user_id = ?', [$sid, $uid]);
        if (!$ses) throw new ApiError('Not found.', 404);
        $out = [];
        $liveIds = array_flip(array_column(Content::items(), 'id'));
        foreach (Db::all('SELECT item_id, answer, correct FROM attempts WHERE psession_id = ? ORDER BY id ASC LIMIT 60', [$sid]) as $a) {
            $it = Content::item((string) $a['item_id']);
            if (!$it) continue;
            $raw = json_decode((string) $a['answer'], true) ?? $a['answer'];
            $given = is_array($raw) ? implode($it['kind'] === 'order' ? ' ' : ' / ', array_map('strval', $raw)) : (string) $raw;
            $show = '';
            try { $show = (string) (Grader::grade($it, $raw)['show'] ?? ''); } catch (Throwable $e) {}
            $skipped = $a['answer'] === '(skipped)';
            // a skipped task shows no answer: the learner tries it first, then sees it (teacher, 6 December; testing effect)
            $out[] = ['id' => (string) $a['item_id'], 'q' => Content::shownQ((string) $it['q']), 'given' => $skipped ? '' : trim($given), 'skipped' => $skipped,
                'correct' => (int) $a['correct'] === 1, 'show' => $skipped ? '' : $show, 'live' => $skipped && isset($liveIds[(string) $a['item_id']])];
        }
        return ['session' => ['id' => (int) $ses['id'], 'at' => (int) $ses['started_at'], 'source' => $ses['source'], 'mode' => $ses['mode']], 'items' => $out];
    }

    // ───────── "Surprise me": topics chosen from the learner's own history ─────────

    /**
     * Up to four topics: the ones the learner gets wrong most (recent mistakes count), plus one they have not tried.
     * A new learner gets a few friendly starter topics. @return array{0: string[], 1: string} topics and the level to start from
     */
    private static function smartPick(int $uid, array $all): array
    {
        $rows = [];
        foreach (Db::all('SELECT skill, theta, n, n_correct FROM skill_state WHERE user_id = ?', [$uid]) as $r) {
            if (in_array($r['skill'], $all, true)) $rows[$r['skill']] = $r;
        }
        $wrong = [];
        foreach (Db::all('SELECT skill, COUNT(1) AS c FROM attempts WHERE user_id = ? AND correct = 0 AND created_at > ? GROUP BY skill', [$uid, time() - 14 * 86400]) as $r) {
            $wrong[$r['skill']] = (int) $r['c'];
        }
        $total = 0; $sum = 0.0;
        foreach ($rows as $r) { $total += (int) $r['n']; $sum += (float) $r['theta'] * (int) $r['n']; }
        if ($total < 5) {
            // first time: the mistakes Latvian adults make most (he work, no article, I have seen yesterday, What you want?, in Monday, listen music, will after when)
            $starters = array_values(array_intersect(['present_simple', 'agreement', 'articles', 'present_perfect', 'past_simple', 'prep_time_place', 'dep_prepositions', 'subject_object_q', 'time_clauses'], $all));
            shuffle($starters);
            return [array_slice($starters, 0, 5), 'A2.2', true];
        }
        $level = Content::levelFromTheta($sum / $total);
        $need = [];
        foreach ($rows as $s => $r) {
            if ((int) $r['n'] < 2) continue;
            $need[$s] = (1 - (int) $r['n_correct'] / (int) $r['n']) * 3 + min(5, $wrong[$s] ?? 0) * 0.25 + random_int(0, 30) / 100;
        }
        arsort($need);
        $pick = [];
        foreach ($need as $s => $v) {
            if ($v > 0.45 && count($pick) < 3) $pick[] = $s;
        }
        // one topic they have not tried yet, not far above their level
        $levelIdx = array_search($level, self::LEVELS);
        $fresh = [];
        foreach (Content::meta()['skills'] as $sk) {
            if (isset($rows[$sk['id']])) continue;
            if (array_search($sk['levels'][0], self::LEVELS) <= $levelIdx + 1) $fresh[] = $sk['id'];
        }
        shuffle($fresh);
        if ($fresh) $pick[] = $fresh[0];
        // not enough weak spots: add practised topics so the session has some variety
        $rest = array_diff(array_keys($rows), $pick);
        shuffle($rest);
        while (count($pick) < 3 && $rest) $pick[] = array_shift($rest);
        return [array_values(array_unique($pick)), $level];
    }

    // ───────── helpers ─────────

    /** Answers come from the browser: short text, or a short list of short text. Anything else counts as an empty answer. */
    private static function cleanAnswer($a)
    {
        if (is_array($a)) {
            $out = [];
            foreach (array_slice(array_values($a), 0, 24) as $x) $out[] = is_scalar($x) ? mb_substr((string) $x, 0, 300) : '';
            return $out;
        }
        return is_scalar($a) ? mb_substr((string) $a, 0, 2000) : '';
    }

    private static function load(int $uid, int $sid): array
    {
        $r = Db::one('SELECT * FROM psessions WHERE id = ? AND user_id = ?', [$sid, $uid]);
        if (!$r) throw new ApiError('Session not found.', 404);
        $r['skills'] = json_decode($r['skills'], true);
        $r['state'] = json_decode($r['state'], true);
        $r['ended_at'] = $r['ended_at'] === null ? null : (int) $r['ended_at'];
        foreach (['n', 'n_correct', 'xp', 'target_len'] as $c) $r[$c] = (int) $r[$c];
        return $r;
    }

    private static function save(array $ses): void
    {
        Db::update('psessions', [
            'n' => $ses['n'], 'n_correct' => $ses['n_correct'], 'xp' => $ses['xp'], 'target_len' => $ses['target_len'],
            'state' => json_encode($ses['state']), 'ended_at' => $ses['ended_at'],
        ], 'id = ?', [$ses['id']]);
    }

    /** Sessions whose wrong answers come back at the end of the same session (teacher, 16 December): practice and Surprise me, not the level test and not Second Chance. */
    private static function fixEligible(array $ses): bool
    {
        return $ses['mode'] !== 'placement' && empty($ses['state']['comeback']) && empty($ses['state']['nofix']);
    }

    /** The task for one mistake at the end of the row: a twin written for it (same kind of task and form, other words; first try only), else the same sentence. */
    private static function fixTask(array $st, int $k): array
    {
        $f = $st['fixq'][$k];
        if ((int) $f['tries'] === 0) {
            $served = array_flip($st['served']);
            foreach (Content::items() as $it) if (($it['twin_of'] ?? null) === $f['id'] && !isset($served[$it['id']])) return $it;
        }
        return Content::item($f['id']);
    }

    /** The row of dots after the main questions: the right ones, the skipped ones and the mistakes at the end with what became of them. */
    private static function fixRow(array $ses): ?array
    {
        $st = $ses['state'];
        if (!self::fixEligible($ses) || empty($st['mres'])) return null;
        $fix = [];
        foreach ($st['fixq'] ?? [] as $k => $f) $fix[] = ['n' => (int) $f['n'], 'st' => $f['st'], 'tries' => (int) $f['tries'], 'at' => $f['ns'], 'cur' => (!empty($st['fixing']) && ($st['fixcur'] ?? null) === $k && $st['current'] !== null)];
        $main = [];
        ksort($st['mres']);
        foreach ($st['mres'] as $i => $v) $main[] = ['n' => (int) $i, 'r' => $v];
        return ['main' => $main, 'fix' => $fix, 'fixing' => !empty($st['fixing'])];
    }

    /** "Back to skipped": the tasks skipped in practice $from, once more. */
    public static function startSkipped(int $uid, int $from): array
    {
        $ses = self::load($uid, $from);
        $ids = [];
        foreach ($ses['state']['mres'] ?? [] as $i => $v) if ($v === 's') { $id = $ses['state']['served'][$i] ?? null; if ($id) $ids[] = $id; }
        foreach ($ses['state']['fixq'] ?? [] as $f) if ($f['st'] === 'skipped') $ids[] = $f['id'];
        $ids = array_values(array_unique($ids));
        if (!$ids) throw new ApiError('Nothing was skipped here.', 404);
        return self::startList($uid, $ids, 'skipped');
    }

    private static function pub(array $ses): array
    {
        return [
            'id' => (int) $ses['id'], 'mode' => $ses['mode'], 'length' => $ses['target_len'], 'n' => $ses['n'],
            'correct' => $ses['n_correct'], 'xp' => $ses['xp'], 'level' => $ses['level'], 'skills' => $ses['skills'],
            'phase' => ($ses['mode'] === 'practice' && $ses['n'] < 3 && empty($ses['state']['smart']) && empty($ses['state']['comeback'])) ? 'diagnostic' : 'adaptive',
            'smart' => !empty($ses['state']['smart']),
            'comeback' => !empty($ses['state']['comeback']),
            'bonus' => isset($ses['state']['bonus_from']),
            'fixrow' => self::fixRow($ses),
        ];
    }

    private static function publicTask(array $ses, array $it, int $seed): array
    {
        $out = Content::publicItem($it, $seed);
        $index = array_search($it['id'], $ses['state']['served'], true);
        $out['practice_context'] = ($ses['source'] ?? '') === 'path_review' ? 'review' : ($index === false ? 'main' : ($ses['state']['slot'][$index] ?? 'main'));
        if ($index !== false && !empty($ses['state']['recap'][$index])) $out['recap'] = $ses['state']['recap'][$index];   // show the rule card of this topic first (C1, 24 November)
        return $out;
    }

    /** Topics that test the same thing in the level test (word order of a question inside a sentence): one question for all. */
    private const PL_FAMILY = ['rep_questions', 'ind_polite', 'ind_advanced'];

    /** Right answers after which a sentence is left out while its topic has other tasks (teacher, 18 December). */
    public const DRILLED = 3;

    private static function pickNext(array &$ses): ?array
    {
        $st = $ses['state'];
        $served = array_flip($st['served']);
        $placement = $ses['mode'] === 'placement';
        $noTyping = $placement && !empty($st['notyped']);
        $skills = $ses['skills'];
        $levelIdx = array_search($ses['level'], self::LEVELS);
        $count = count($st['served']);

        if (!empty($st['list'])) {   // a fixed list of tasks (startList): nothing else is added
            $mid = $st['list'][$count] ?? null;
            return $mid === null ? null : Content::item($mid);
        }
        $smart = !empty($st['smart']);
        $comeback = !empty($st['comeback']);
        if ($comeback) {
            // each task answers one open mistake: a similar task if there is one, else the task itself
            $mid = $st['queue'][$count] ?? null;
            if ($mid === null) return null;
            if (!empty($st['queue_extra'][$mid])) return Content::item($mid);   // a task added after a gap: already a similar task
            if (!empty($st['own'][$count])) return Content::item($mid);   // the sentence the learner got wrong, first (teacher, 16 November)
            // never another open mistake as the "similar task": it would fix itself and leave the one it stood for
            $scan = Mistakes::scan((int) $ses['user_id']);
            $open = array_fill_keys(array_keys($scan['open']), true);
            if (!empty($st['review'][$mid])) $open += $scan['solid'][$mid]['items'] ?? [];
            $mt = Content::item($mid);
            $pt = $mt ? Content::point($mt) : null;
            // the most similar task of the same grammar point; no task of another point stands in for it (teacher, 16 November)
            $t = $pt !== null ? Mistakes::twinOfPoint((int) $ses['user_id'], $mid, $served + $open, $pt) : Mistakes::twin((int) $ses['user_id'], $mid, $served + $open);
            if ($t) return $t;
            // no other sentence of the point is left: the sentence itself, but never twice in one practice and never as a review
            // (18 December: a review that fell back on the same sentence brought it back every two days; the own sentence and its
            // "twin" were the same sentence twice in a row)
            if ($mt && !isset($served[$mid]) && empty($st['review'][$mid])) return $mt;
            array_splice($ses['state']['queue'], $count, 1);
            $own = [];
            foreach ($ses['state']['own'] ?? [] as $i => $v) $own[$i > $count ? $i - 1 : $i] = $v;
            $ses['state']['own'] = $own;
            $ses['target_len'] = max($count, (int) $ses['target_len'] - 1);
            return self::pickNext($ses);
        }
        // slip or gap: a task like the one just missed comes back soon, in a different sentence (and from other angles when it is missed again)
        if (!$placement && !empty($st['probes'])) {
            foreach ($st['probes'] as $i => $p) {
                if (!empty($p['done']) || !empty($p['served']) || $count < $p['due']) continue;
                $point = $p['point'] ?? null;
                $c1 = Mistakes::isC1Point($point);
                if ($p['stage'] === 3 || $p['stage'] === 4) {   // a second wrong answer in this point: one task from a point it stands on (14 November, C2)
                    $lv = $ses['level'] ?? null;
                    $miss = Content::item($p['for']);
                    if (!$lv || !in_array($lv, self::LEVELS, true)) $lv = $miss['level'] ?? 'B2.2';
                    // C1 (teacher, 24 November): stage 3 = a task of the same point (a new one, else one seen in this session, not a sentence
                    // answered wrong); stage 4, after another wrong answer = a lower task about the same form (since, not for)
                    if ($p['stage'] === 4) $t = Mistakes::sameFormTask((int) $ses['user_id'], $point, $p['for'], $served, $lv);
                    else $t = $point !== null ? Mistakes::needsTask((int) $ses['user_id'], $point, $served, $lv, $c1 ? ($p['wrong'] ?? [$p['for']]) : null) : null;
                    if (!$t && $c1) {   // no fitting task: a short look at the rule card, then the C1 tasks go on
                        $ses['state']['probes'][$i]['done'] = true;
                        $ses['state']['recap'][count($ses['state']['served'])] = $miss['skill'] ?? null;
                        $ses['state']['recap_log'][] = ['for' => $p['for'], 'stage' => $p['stage']];
                        continue;
                    }
                } else {
                    $t = Mistakes::twin((int) $ses['user_id'], $p['for'], $served, $p['stage'] > 1, $st['levels'] ?? null, $p['code'] ?? null, $p['max_scaffold'] ?? null, $p['min_scaffold'] ?? null, $point);
                }
                if ($t) {
                    $ses['state']['probes'][$i]['served'] = true;
                    $ses['state']['probes'][$i]['item'] = $t['id'];
                    // why it was served, for the research export: the same grammar point, or a point it stands on
                    if ($p['stage'] === 4) $ses['state']['why'][$t['id']] = 'needs_point_same_form';   // C1, after another wrong answer (24 November)
                    elseif ($p['stage'] === 3) $ses['state']['why'][$t['id']] = ($point !== null && Content::point($t) === $point) ? (isset($served[$t['id']]) ? 'seen_same_point' : 'easier_same_point') : 'needs_point';   // C1: an easier task of the same point first (23 November); one seen in this session (24 November)
                    elseif ($point !== null && Content::point($t) === $point) $ses['state']['why'][$t['id']] = 'same_point';
                    return $t;
                }
                $ses['state']['probes'][$i]['done'] = true;   // no such task: nothing to ask
            }
        }
        // the session mix: which part this task belongs to (the step, review, or the step up)
        $slot = null;
        if (!empty($st['mix']) && !$placement) {
            $slot = $st['mix']['plan'][$count] ?? 'main';
            $spec = $st['mix'][$slot] ?? null;
            if (!$spec) { $slot = 'main'; $spec = $st['mix']['main']; }
            $skills = $spec['skills']; $st['levels'] = $spec['levels'];
            $ses['state']['slot'][$count] = $slot;
        }
        // candidate items
        $rightHere = [];
        foreach ($st['last'] as $h) if ($h['correct'] && ($h['sc'] ?? 0) >= 1) $rightHere[$h['skill']] = true;   // a typed answer, not only a choice
        $bySkill = [];
        $paused = Reports::pausedIds(); // reported tasks wait until the teacher has decided
        // the same sentence never twice in one session, also in another task (teacher, 23 November: the second time only memory is needed)
        $usedSentence = [];
        foreach ($st['served'] as $sid) { $si = Content::item($sid); if ($si) $usedSentence[Content::sentenceKey($si)] = true; }
        foreach (Content::items() as $it) {
            if (!in_array($it['skill'], $skills, true) || isset($served[$it['id']]) || isset($paused[$it['id']])) continue;
            if (isset($usedSentence[Content::sentenceKey($it)])) continue;
            if ($placement && ($it['kind'] === 'write' || $it['bloom'] > 4 || Content::role($it) === 'learn' || !empty($it['practice_only']))) continue;
            if ($noTyping && ($it['kind'] === 'text' || self::typedForm($it))) continue;   // the diagnostic test: no typing, only choosing and dragging (teacher, 1 December)
            if (($ses['source'] ?? '') === 'path_check' && Content::role($it) === 'learn') continue;   // a quick check asks only tasks that need the form   // the level test asks only tasks that need the form (teacher, 3 November)   // practice only: easy first steps and tasks a hint gives away
            // open writing (the least support) only after a right typed answer on that topic in this session (teacher's scaffolding rule)
            if (!$placement && $it['kind'] === 'write' && empty($rightHere[$it['skill']])) continue;
            if (!empty($st['levels']) && !in_array($it['level'], $st['levels'], true)) continue;   // the levels the learner chose
            if (!empty($st['point']) && Content::point($it) !== $st['point']) continue;   // a new point practised on its own
            $bySkill[$it['skill']][] = $it;
        }
        // a level test taken again asks tasks the learner has not met before, so every test is different (teacher, 16 November);
        // a topic whose tasks have all been met drops out of the test while unmet ones are left
        if ($placement && $bySkill) {
            $seen = array_fill_keys(array_column(Db::all('SELECT DISTINCT item_id FROM attempts WHERE user_id = ?', [$ses['user_id']]), 'item_id'), true);
            $unseen = array_filter(array_map(fn($list) => array_values(array_filter($list, fn($it) => !isset($seen[$it['id']]))), $bySkill));
            if ($unseen) $bySkill = $unseen;
        }
        if (!$placement) {
            foreach ($bySkill as $s => $list) {
                // "Surprise me" centres each topic on the learner's own level in that topic
                $centre = $smart && isset($st['theta'][$s]) ? array_search(Content::levelFromTheta((float) $st['theta'][$s]), self::LEVELS) : $levelIdx;
                $win = array_values(array_filter($list, function ($it) use ($centre) {
                    $i = array_search($it['level'], self::LEVELS);
                    return $i >= $centre - 1 && $i <= $centre + 1;
                }));
                if ($win) $bySkill[$s] = $win;
            }
        }
        if (!$bySkill && $slot !== null && $slot !== 'main') {   // nothing left for review or the step up: the step itself
            $ses['state']['mix']['plan'][$count] = 'main';
            return self::pickNext($ses);
        }
        if (!$bySkill) return null;

        // how often each skill / bloom was used in this session
        $skillCount = array_fill_keys(array_keys($bySkill), 0);
        $bloomCount = array_fill_keys([1, 2, 3, 4, 5, 6], 0);
        foreach ($st['last'] as $h) {
            if (isset($skillCount[$h['skill']])) $skillCount[$h['skill']]++;
            $bloomCount[$h['bloom']]++;
        }

        // placement: first a staircase of 3-question blocks, one full level at a time; when it has found the ceiling, questions near the ability fitted so far
        $pl = $placement ? ($st['pl'] ?? null) : null;
        $stairs = $pl && empty($pl['done']);
        $wider = [];
        $theta = 3.0;
        if ($placement && $st['last']) $theta = self::fitAbility(array_map(fn($h) => [$h['d'], $h['correct']], $st['last']));
        elseif ($placement) $theta = $st['g'];
        if ($stairs) {
            foreach ($bySkill as $s => $list) {
                $list = array_values(array_filter($list, fn($it) => substr($it['level'], 0, 2) === $pl['lv']));
                if ($list) $bySkill[$s] = $list; else unset($bySkill[$s]);
            }
            if (!$bySkill) {   // nothing left at this level: the staircase ends here
                $ses['state']['pl']['done'] = true;
                return self::pickNext($ses);
            }
            // the level test asks the learner to type the form (teacher, 6 November): a topic with typed tasks offers only those;
            // a topic without any keeps its other tasks, so a block still has three different topics
            if (!$noTyping) foreach ($bySkill as $s => $list) { $t = array_values(array_filter($list, fn($it) => self::typedForm($it))); if ($t) $bySkill[$s] = $t; }
        } elseif ($placement) {
            // leave out topics whose easiest task is far too hard for the ability found (unless that would leave nothing)
            $wider = array_filter($bySkill, fn($list) => min(array_column($list, 'd')) <= $theta + 2.0);   // one half-level more, for a topic not used yet (teacher, 16 November)
            $near = array_filter($bySkill, fn($list) => min(array_column($list, 'd')) <= $theta + 1.0);
            if ($near) $bySkill = $near;
            if (!$noTyping) foreach ($bySkill as $s => $list) { $t = array_values(array_filter($list, fn($it) => self::typedForm($it))); if ($t) $bySkill[$s] = $t; }
        }

        // placement (teacher, 16 November): every question is about another topic, so an explanation shown after one answer does not
        // give the next answer away; the reported / indirect question topics count as one. Only when every topic is used does one come back.
        if ($placement) {
            $fam = fn($sk) => in_array($sk, self::PL_FAMILY, true) ? 'questions_inside' : $sk;
            $usedFam = [];
            foreach ($st['last'] as $h) $usedFam[$fam($h['skill'])] = true;
            $fresh = array_filter($bySkill, fn($list, $sk) => !isset($usedFam[$fam($sk)]), ARRAY_FILTER_USE_BOTH);
            if (!$fresh && !empty($wider)) {   // every near topic used: an unused one half a level higher, its easiest typed tasks
                $fresh = array_filter($wider, fn($list, $sk) => !isset($usedFam[$fam($sk)]), ARRAY_FILTER_USE_BOTH);
                if (!$noTyping) foreach ($fresh as $sk => $list) { $t = array_values(array_filter($list, fn($it) => self::typedForm($it))); if ($t) $fresh[$sk] = $t; }
            }
            if ($fresh) $bySkill = $fresh;
            // fine-tuning for a learner with no mistake so far: no task below the top full level passed, while a topic still has one at or above it
            // (teacher, 26 November, option A: an all-right learner was sometimes offered B1.2 after B2, when a typed B1.2 task outscored the last unused B2 choice task)
            $topPassed = !empty($pl['passed']) ? end($pl['passed']) : null;
            if (!$stairs && $topPassed && !in_array(0, array_map('intval', array_column($st['last'], 'correct')), true)) {
                $floor = array_search($topPassed, Content::FULL_LEVELS, true);
                $up = array_filter(array_map(fn($list) => array_values(array_filter($list, fn($it) => array_search(substr($it['level'], 0, 2), Content::FULL_LEVELS, true) >= $floor)), $bySkill));
                if ($up) $bySkill = $up;
            }
        }

        // choose the skill: least used so far; in placement, skills just answered wrongly are re-checked first
        $lastWrong = [];
        foreach ($st['last'] as $h) $lastWrong[$h['skill']] = !$h['correct'];
        $missedHere = [];   // second block at a level: topics missed in the first block come back with a different sentence
        if ($stairs && $pl['bn'] >= 1) foreach ($st['last'] as $h) if ($h['level'] === $pl['lv']) $missedHere[$h['skill']] = !$h['correct'];
        $bestSkill = null;
        $bestScore = PHP_FLOAT_MAX;
        foreach ($bySkill as $s => $list) {
            $score = $skillCount[$s] * 10 + (random_int(0, 99) / 100);
            if ($stairs) { if (!empty($missedHere[$s])) $score -= 6; }
            elseif ($placement && $skillCount[$s] > 0 && !empty($lastWrong[$s])) $score -= 4;
            if ($score < $bestScore) { $bestScore = $score; $bestSkill = $s; }
        }
        // placement: every topic competes on closeness to the target level or ability, with a push towards topics not used much yet
        $soft = $placement;
        $pool = $soft ? array_merge(...array_values($bySkill)) : $bySkill[$bestSkill];

        // recent history penalty
        // how often (and how lately) the learner has met each task: new tasks come first, so the same sentences do not return again and again
        $times = [];
        $lastSeen = [];
        $rightN = [];
        foreach (Db::all('SELECT item_id, COUNT(1) AS c, MAX(created_at) AS t, SUM(correct) AS r FROM attempts WHERE user_id = ? GROUP BY item_id', [$ses['user_id']]) as $r) {
            $times[$r['item_id']] = (int) $r['c'];
            $lastSeen[$r['item_id']] = (int) $r['t'];
            $rightN[$r['item_id']] = (int) $r['r'];
        }

        // tasks the learner got wrong, and tasks like them, come back now and then (never right after the mistake, never more than one in four)
        $missed = [];
        if (!$placement) {
            $recentIds = [];
            foreach (Db::all('SELECT item_id FROM attempts WHERE user_id = ? AND created_at > ?', [$ses['user_id'], time() - 1200]) as $r) $recentIds[$r['item_id']] = true;
            $inSession = 0;
            foreach ($st['served'] as $sid2) if (!empty($st['returned'][$sid2])) $inSession++;
            if ($inSession * 4 <= $count) {
                foreach (Mistakes::scan((int) $ses['user_id'])['open'] as $mid => $m) {
                    if (!isset($recentIds[$mid])) $missed[$mid] = $m;
                }
            }
        }
        // a sentence the learner has already answered right three times or more is not asked again while the topic has any other
        // task (teacher, 18 December: path repeats of 10-15 right answers of one sentence)
        if (!$placement) {
            $fresh = array_values(array_filter($pool, fn($it) => isset($missed[$it['id']]) || ($rightN[$it['id']] ?? 0) < self::DRILLED));
            if ($fresh) $pool = $fresh;
        }
        // a similar mix of question types in every session: choose / drag (word order, matching, word bank) / type a word / type the sentence / open writing
        $mixCount = ['choose' => 0, 'drag' => 0, 'word' => 0, 'sentence' => 0, 'write' => 0];
        foreach ($st['served'] as $sid2) { $q = Content::item($sid2); if ($q) $mixCount[self::typeGroup($q)]++; }
        $served_n = max(1, array_sum($mixCount));
        $recentQ = [];
        foreach (array_slice($st['served'], -3) as $sid2) { $q = Content::item($sid2); if ($q) $recentQ[mb_strtolower($q['q'])] = true; }

        // target difficulty
        if (!$placement && !$smart && $count < 3) {
            $target = Content::BASE[$ses['level']] + 0.2 * $count; // diagnostic: Bloom 1, 2, 3 at the chosen level
        } else {
            if ($stairs) $target = Content::BASE[$pl['lv'] . ($pl['lv'] === $pl['ladder'][0] ? '.2' : '.1')] ?? $theta;   // the first level: its harder half
            elseif ($placement) $target = $theta + 0.05;   // the most informative task is one the learner has a 50-50 chance on
            else {
                $theta = $st['theta'][$bestSkill] ?? Content::BASE[$ses['level']] + 0.3;
                $target = $theta + 0.1;
            }
        }

        $contrastServed = 0;
        foreach ($st['served'] as $sid2) { $q = Content::item($sid2); if ($q && !empty($q['also']) && array_intersect($q['also'], $skills)) $contrastServed++; }
        $areaOf = fn($sid) => Content::skill($sid)['area'] ?? '';
        $areaCount = [];
        foreach ($st['last'] as $h) $areaCount[$areaOf($h['skill'])] = ($areaCount[$areaOf($h['skill'])] ?? 0) + 1;
        $areaCap = max(2, (int) ceil(0.2 * (int) $ses['target_len']));
        $order = $stairs ? Path::topicOrder($pl['lv']) : [];
        $best = null;
        $bestCost = PHP_FLOAT_MAX;
        foreach ($pool as $it) {
            $cost = abs($it['d'] - $target) + 0.2 * $bloomCount[$it['bloom']] + random_int(0, 25) / 100;
            if ($soft) {
                $cost += ($stairs ? 1.2 : 0.3) * $skillCount[$it['skill']];   // in the level test, three different topics in a block come before typed forms (6 November)
                if (($areaCount[$areaOf($it['skill'])] ?? 0) >= $areaCap) $cost += $stairs ? 0.3 : 1.2;   // in a block, different topics come first   // one area (e.g. conditionals) not much more than a fifth of the test (teacher's feedback, 27 October)
                if ($stairs) {
                    if (!empty($missedHere[$it['skill']])) $cost -= 2.0;   // a topic missed a moment ago is checked again with a new sentence
                    // the topics of the level in the order of My learning path: present simple before the passive (teacher, 3 November)
                    $rank = $order[$it['skill']] ?? null;
                    if ($rank !== null && !$skillCount[$it['skill']]) $cost += 0.35 * count(array_filter($order, fn($r, $t) => $r < $rank && isset($bySkill[$t]) && !$skillCount[$t], ARRAY_FILTER_USE_BOTH));
                }
                elseif ($skillCount[$it['skill']] > 0 && !empty($lastWrong[$it['skill']])) $cost -= 0.5;
                $cost -= 0.1 * $bloomCount[$it['bloom']] + random_int(0, 15) / 100;   // keep it close to the target: fewer random jumps
            }
            if ($placement) {   // the mistakes Latvian adults make most come first, so they are found at once (teacher, 6 November)
                if (isset(self::TYPICAL[$it['skill']])) $cost -= 0.5;
                if (self::typedForm($it)) $cost -= 0.8;   // typed first: a choice only when no topic in reach has a typed task
                if (!empty($it['hints'])) $cost -= 0.4;   // a task with notes on a typical wrong answer
            }
            if (isset($missed[$it['id']])) $cost -= 0.8; // the task itself, a while later
            else if (isset($times[$it['id']])) $cost += 2.0 + 0.35 * min(3, $times[$it['id']]) + ((time() - $lastSeen[$it['id']]) < 7 * 86400 ? 0.4 : 0); // met before: only when nothing new is in reach
            if (!isset($missed[$it['id']])) foreach ($missed as $m) {
                if ($m['skill'] === $it['skill'] && !isset($times[$it['id']]) && $it['bloom'] >= $m['bloom'] - 1 && $it['bloom'] <= $m['bloom'] + 1) { $cost -= 0.4; break; } // a fresh task like it
            }
            if (isset($recentQ[mb_strtolower($it['q'])])) $cost += 0.5; // not the same instruction again and again
            // two or more topics chosen: about a third of the questions compare them (a task that names another chosen topic; teacher, 27 October)
            if (!$placement && !empty($it['also']) && array_intersect($it['also'], $skills)) $cost += $contrastServed < (int) ceil((int) $ses['target_len'] / 3) ? -0.7 : 0.2;
            if (!$placement && $count > 0) { // over its share so far: less likely; under its share: more likely
                $grp = self::typeGroup($it);
                $cost += max(-0.5, min(0.9, 2.0 * (($mixCount[$grp] + 1) / ($served_n + 1) - self::MIX[$grp]))) + ($grp === 'write' ? 0.6 : 0);
                if ($grp === 'sentence' && $mixCount['sentence'] >= (int) ceil(0.1 * ($served_n + 10))) $cost += 3.0; // typing whole sentences stays at about one in ten, even when other tasks pull the other way
            }
            if (($ses['source'] ?? '') === 'path') {   // a step: from Recognise to Understand to Apply (teacher, 6 November); after a mistake, the same level once more
                $tb = $count < 3 ? 1 : ($count < 6 ? 2 : 3);
                $lastH = $st['last'] ? end($st['last']) : null;
                if ($lastH && !$lastH['correct']) $tb = min($tb, max(1, (int) $lastH['bloom']));
                $cost += 0.9 * abs(min(3, (int) $it['bloom']) - $tb) + ($it['bloom'] > 3 ? 0.6 : 0);
            } elseif ($st['last'] && end($st['last'])['bloom'] === $it['bloom']) $cost += 0.3; // avoid the same thinking level twice in a row
            if (!$placement && !$smart && $count < 3 && $it['level'] !== $ses['level']) $cost += 0.5;
            if ($cost < $bestCost) { $bestCost = $cost; $best = $it; }
        }
        if ($best && isset($missed[$best['id']])) $ses['state']['returned'] = ($st['returned'] ?? []) + [$best['id'] => 1];
        return $best;
    }

    /**
     * Second Chance: a task that stood for a mistake is missed again = a gap. The session keeps the length the learner chose
     * (Cowork test, 26 October: 3 questions must not turn into 5 and 7); the mistake is remembered, and the optional bonus
     * question at the end is about it. Returns true for a gap.
     */
    private static function comebackGap(array &$st, array &$ses, string $itemId, bool $ok): bool
    {
        $idx = count($st['served']) - 1;
        $for = $st['queue'][$idx] ?? null;
        if ($for === null) return false;
        if (!empty($st['queue_extra'][$for])) {   // a bonus task: only noted for the evidence
            $st['probe_log'][] = ['for' => $st['queue_extra'][$for], 'item' => $itemId, 'stage' => 2, 'ok' => $ok];
            return false;
        }
        $st['probe_log'][] = ['for' => $for, 'item' => $itemId, 'stage' => 1, 'ok' => $ok];
        if ($ok) return false;
        $st['refail'][$for] = true;
        return true;
    }

    /** How many bonus questions a finished Second Chance offers: 1 after 1-3 mistakes, 2 after 4 or more (teacher's rule, 26 October). */
    private static function bonusCount(array $ses): int
    {
        $st = $ses['state'];
        if (empty($st['comeback']) || isset($st['bonus_from']) || !empty($st['fixnow'])) return 0;
        $n = count(array_filter($st['queue'], fn($q) => empty($st['queue_extra'][$q]) && empty($st['review'][$q])));
        return $n >= 4 ? 2 : ($n >= 1 ? 1 : 0);
    }

    /**
     * The bonus tasks a finished Second Chance can really offer: task id => the mistake it stands for. Empty when no new task is
     * left for these mistakes (12 November: the summary offered a bonus that then said "No bonus questions here").
     */
    private static function bonusPlan(int $uid, array $ses): array
    {
        $st = $ses['state'];
        $k = self::bonusCount($ses);
        if ($k < 1) return [];
        $skip = array_flip($st['served']) + array_fill_keys(array_keys(Mistakes::scan($uid)['open']), true);
        $mistakes = array_values(array_filter($st['queue'], fn($q) => empty($st['queue_extra'][$q]) && empty($st['review'][$q])));
        $missed = array_values(array_filter($mistakes, fn($q) => !empty($st['refail'][$q])));
        $order = array_merge($missed, array_values(array_diff($mistakes, $missed)));
        $add = [];
        foreach ($order as $i => $mid) {
            if (count($add) >= $k) break;
            $isMissed = $i < count($missed);
            if (!$isMissed && $add) break;   // all fixed: one task of similar difficulty is enough
            $t = Mistakes::twin($uid, $mid, $skip, !$isMissed);
            if (!$t) continue;
            $skip[$t['id']] = true; $add[$t['id']] = $mid;
        }
        return $add;
    }

    /**
     * The learner chose the bonus after Second Chance: the same session goes on with 1 or 2 more questions (double XP).
     * A mistake missed again in the session: a new sentence for that mistake. All fixed: one task of similar difficulty on the same topics.
     */
    public static function bonus(int $uid, int $sid): array
    {
        $ses = self::load($uid, $sid);
        if ($ses['ended_at'] === null || (int) $ses['ended_at'] < time() - 3600) throw new ApiError('No bonus questions here.', 409);
        $st = &$ses['state'];
        $add = self::bonusPlan($uid, $ses);
        foreach ($add as $tid => $mid) $st['queue_extra'][$tid] = $mid;
        $add = array_keys($add);
        if (!$add) throw new ApiError('No bonus questions here.', 409);
        $st['bonus_from'] = count($st['served']);
        $st['queue'] = array_merge(array_slice($st['queue'], 0, count($st['served'])), $add);
        $ses['target_len'] = $ses['n'] + count($add);
        $ses['ended_at'] = null;
        $item = Content::item($add[0]);
        $st['current'] = $item['id'];
        $st['served'][] = $item['id'];
        self::save($ses);
        return ['session' => self::pub($ses), 'item' => self::publicTask($ses, $item, $st['seed'] + count($st['served']))];
    }

    /** A wrong answer in practice: ask a task of the same kind again after one or two others (not more than a third of the session, two waiting at most). */
    /**
     * A wrong answer in practice (teacher's plan, 25 October): straight away an easier task for the same kind of mistake (more support:
     * the answer on the screen, or a clue). Not more than two extra tasks for one kind of mistake in a session, and not more than a third
     * of the session, so the learner never gets stuck on one mistake.
     */
    private static function probeSchedule(array &$st, array $item, array $codes, int $served, int $len): void
    {
        $probes = $st['probes'] ?? [];
        $itemId = $item['id'];
        if (count($probes) >= max(2, intdiv($len, 3))) return;
        foreach ($probes as $p) if (($p['for'] === $itemId && empty($p['done'])) || ($p['item'] ?? null) === $itemId) return;   // already waiting, or this task is itself a probe
        $code = null;
        foreach ($codes as $c) if (empty($st['stuck'][$c])) { $code = $c; break; }
        if ($codes && $code === null) return;   // every kind of mistake in this task was already tried twice in this session
        if ($code !== null && count(array_filter($probes, fn($p) => ($p['code'] ?? null) === $code)) >= 2) return;
        $sc = Content::scaffold($item);
        $st['probes'][] = ['for' => $itemId, 'code' => $code, 'stage' => 1, 'due' => $served, 'max_scaffold' => max(0, $sc - 1), 'point' => Content::point($item)];
    }

    /**
     * The answered task was a probe. The easier task right: a task with the same support as the missed one comes back a little later.
     * The easier task wrong: a gap. That kind of mistake is not asked again in this session (it goes to the learner's plan). Returns true for a gap.
     */
    private static function probeAnswered(array &$st, string $itemId, bool $ok, array $ses): bool
    {
        foreach ($st['probes'] ?? [] as $i => $p) {
            if (empty($p['served']) || ($p['item'] ?? null) !== $itemId || !empty($p['done'])) continue;
            $st['probes'][$i]['done'] = true;
            $st['probe_log'][] = ['for' => $p['for'], 'item' => $itemId, 'stage' => $p['stage'], 'ok' => $ok];
            $code = $p['code'] ?? null;
            if (!$ok) {
                if ($code !== null && $p['stage'] !== 3) $st['stuck'][$code] = true;
                // the second wrong answer in this point: next, one task from a point it stands on (14 November, C2)
                if ($p['stage'] === 1 && !empty($p['point']) && Content::point(Content::item($itemId)) === $p['point'] && count($st['probes']) < max(2, intdiv((int) $ses['target_len'], 3))) $st['probes'][] = ['for' => $p['for'], 'code' => null, 'stage' => 3, 'due' => count($st['served']), 'point' => $p['point'], 'wrong' => [$p['for'], $itemId]];
                // C1: the task of the same point wrong again: a lower task about the same form (teacher, 24 November)
                if ($p['stage'] === 3 && Mistakes::isC1Point($p['point'] ?? null) && Content::point(Content::item($itemId)) === $p['point']) $st['probes'][] = ['for' => $p['for'], 'code' => null, 'stage' => 4, 'due' => count($st['served']), 'point' => $p['point']];
                return $p['stage'] === 1;
            }
            if ($p['stage'] === 1) {
                $orig = Content::item($p['for']);
                $st['probes'][] = ['for' => $p['for'], 'code' => $code, 'stage' => 2, 'due' => count($st['served']) + 2 + random_int(0, 1),
                                   'min_scaffold' => $orig ? Content::scaffold($orig) : 0];
            }
            return false;
        }
        return false;
    }

    /**
     * Placement staircase. A block is 3 questions at one full level, each on a different topic.
     * 2 of 3 right: up to the next level. Fewer: one more block at the same level (the topics missed come back with a new sentence);
     * the level is passed when 4 of the 6 are right, otherwise it is the ceiling and the staircase ends.
     */
    private static function plAdvance(array &$st, string $full, bool $ok): void
    {
        if (empty($st['pl']) || !empty($st['pl']['done']) || $st['pl']['lv'] !== $full) return;
        $p = &$st['pl'];
        $p['n']++; $p['nn']++;
        if ($ok) { $p['c']++; $p['cc']++; }
        if ($p['n'] < 3) return;
        $p['bn']++;
        $pass = $p['bn'] === 1 ? $p['c'] >= (!empty($p['strict']) ? 3 : 2) : $p['cc'] >= 4;   // the quick test climbs only on 3 of 3 (Cowork test, 26 October)
        if ($pass && $p['bn'] === 1 && !empty($p['long']) && empty($p['down']) && $p['lv'] === ($p['start'] ?? $p['ladder'][0])) { $p['n'] = 0; $p['c'] = 0; return; }   // full test: a second block at the first level
        if ($pass) {
            $p['passed'][] = $p['lv'];
            $i = array_search($p['lv'], $p['ladder'], true);
            if (!empty($p['down'])) { $p['done'] = true; $p['ceiling'] = $p['ladder'][$i + 1] ?? null; return; }   // came down and passed: the level above is the ceiling
            if (!isset($p['ladder'][$i + 1])) { $p['done'] = true; return; }
            $p['lv'] = $p['ladder'][$i + 1];
            $p['n'] = $p['c'] = $p['nn'] = $p['cc'] = $p['bn'] = 0;
        } elseif ($p['bn'] === 1) {
            $p['n'] = 0; $p['c'] = 0;
        } else {
            $i = array_search($p['lv'], $p['ladder'], true);
            if ($i > 0 && ($p['lv'] === ($p['start'] ?? $p['ladder'][0]) || !empty($p['down']))) {   // started above the first level and missed it: one level down
                $p['down'] = true;
                $p['lv'] = $p['ladder'][$i - 1];
                $p['n'] = $p['c'] = $p['nn'] = $p['cc'] = $p['bn'] = 0;
                return;
            }
            $p['done'] = true;
            $p['ceiling'] = $p['lv'];
        }
    }

    /** Ability that best explains the answers (logistic model, weak prior), by Newton steps. @param array $pts list of [difficulty, 1|0] */
    /**
     * The learner's last finished level test (teacher, 16 November): whether it was made by an older version of the test (those
     * overestimated the level), and whether the test may be taken again now (no test, an old one, or RETAKE_DAYS since the last).
     * @return array{has: bool, old: bool, at: ?int, can_retake: bool, retake_at: ?int}
     */
    public static function placementStatus(int $uid): array
    {
        $pr = null; $st = [];
        foreach (Db::all("SELECT state, ended_at FROM psessions WHERE user_id = ? AND mode = 'placement' AND ended_at IS NOT NULL ORDER BY id DESC", [$uid]) as $r) {
            $s = json_decode((string) $r['state'], true) ?: [];
            if (!empty($s['report'])) { $pr = $r; $st = $s; break; }   // a test left after a few questions does not count
        }
        if (!$pr) return ['has' => false, 'old' => false, 'at' => null, 'can_retake' => true, 'retake_at' => null];
        $old = (int) ($st['plv'] ?? 1) < self::PLACEMENT_V;
        $at = (int) $pr['ended_at'];
        $next = $at + self::RETAKE_DAYS * 86400;
        return ['has' => true, 'old' => $old, 'at' => $at, 'can_retake' => $old || time() >= $next, 'retake_at' => $old ? null : $next];
    }

    public static function fitAbility(array $pts): float
    {
        $th = 3.0;
        for ($i = 0; $i < 30; $i++) {
            $g = 0.0; $h = 0.0;
            foreach ($pts as [$d, $ok]) {
                $p = 1 / (1 + exp(-1.7 * ($th - $d)));
                $g += 1.7 * ($ok - $p);
                $h += 2.89 * $p * (1 - $p);
            }
            $g -= ($th - 3.0) / 9; $h += 1 / 9;
            $step = max(-1.5, min(1.5, $g / $h));
            $th = max(0.0, min(10.0, $th + $step));
            if (abs($step) < 1e-4) break;
        }
        return $th;
    }

    private static function buildSummary(array $ses): array
    {
        $rows = Db::all("SELECT item_id, skill, level, bloom, correct FROM attempts WHERE psession_id = ? AND COALESCE(served_why, '') <> 'fix_same_session'", [$ses['id']]);
        $bySkill = [];
        $byBloom = [];
        foreach ($rows as $r) {
            $bySkill[$r['skill']]['n'] = ($bySkill[$r['skill']]['n'] ?? 0) + 1;
            $bySkill[$r['skill']]['c'] = ($bySkill[$r['skill']]['c'] ?? 0) + (int) $r['correct'];
            $byBloom[$r['bloom']]['n'] = ($byBloom[$r['bloom']]['n'] ?? 0) + 1;
            $byBloom[$r['bloom']]['c'] = ($byBloom[$r['bloom']]['c'] ?? 0) + (int) $r['correct'];
        }
        $skills = [];
        foreach ($bySkill as $s => $v) {
            $meta = Content::skill($s);
            $theta = $ses['state']['theta'][$s] ?? $ses['state']['g'];
            // how this topic went before today's session: only shown when there is enough history to be fair
            $before = Db::all("SELECT correct FROM attempts WHERE user_id = ? AND skill = ? AND created_at < ? AND COALESCE(served_why, '') <> 'fix_same_session' ORDER BY id DESC LIMIT 20", [$ses['user_id'], $s, $ses['started_at']]);
            $prev = count($before) >= 6 ? (int) round(100 * array_sum(array_column($before, 'correct')) / count($before)) : null;
            $skills[] = [
                'id' => $s, 'label' => $meta['label'], 'area' => $meta['area'], 'n' => $v['n'], 'correct' => $v['c'],
                'theta' => round($theta, 2), 'level_est' => Content::levelFromTheta($theta, $meta['levels']), 'prev_accuracy' => $prev,
            ];
        }
        usort($skills, fn($a, $b) => $a['theta'] <=> $b['theta']);

        $bloomOut = [];
        foreach ($byBloom as $b => $v) $bloomOut[(string) $b] = ['n' => $v['n'], 'correct' => $v['c']];
        ksort($bloomOut);

        $mainN = $ses['n'] - count($ses['state']['fixlog'] ?? []);   // the answers at the end of the row (fix it now) are not counted here
        $acc = $mainN ? round(100 * $ses['n_correct'] / $mainN) : 0;
        $out = [
            'session_id' => (int) $ses['id'], 'mode' => $ses['mode'], 'n' => $mainN, 'correct' => $ses['n_correct'], 'accuracy' => $acc,
            'xp' => $ses['xp'], 'by_skill' => $skills, 'by_bloom' => $bloomOut, 'by_cat' => Content::catCounts($rows), 'finished' => $ses['ended_at'] !== null,
        ];
        if ($ses['mode'] !== 'placement') {
            $out['fixrow'] = self::fixRow($ses);
            $m = Mistakes::scan((int) $ses['user_id']);
            $out['fixed'] = (int) ($ses['state']['fixed'] ?? 0);
            $out['comeback'] = !empty($ses['state']['comeback']);
            $out['fixnow'] = !empty($ses['state']['fixnow']);
            $out['open_after'] = count($m['open']);
            $here = array_filter($m['open'], fn($o) => isset($bySkill[$o['skill']]));
            $out['open_here'] = count($here);
            // the wrong answers of this session, to look at again (teacher's tester, 3 December): the task, what the learner gave, the right answer, why
            $out['wrong_list'] = [];
            foreach (Db::all("SELECT item_id, answer FROM attempts WHERE psession_id = ? AND correct = 0 AND COALESCE(served_why, '') <> 'fix_same_session' ORDER BY id ASC LIMIT 30", [$ses['id']]) as $w) {
                $wit = Content::item((string) $w['item_id']);
                if (!$wit || Content::role($wit) === 'learn') continue;
                $raw = json_decode((string) $w['answer'], true) ?? $w['answer'];
                $given = is_array($raw) ? implode($wit['kind'] === 'order' ? ' ' : ' / ', array_map('strval', $raw)) : (string) $raw;
                $g = Grader::grade($wit, $raw);
                $out['wrong_list'][] = ['q' => Content::shownQ($wit['q']), 'given' => trim($given), 'show' => $g['show'], 'why' => $wit['why'] ?? '', 'why_lv' => $wit['why_lv'] ?? null,
                    'skipped' => (string) $w['answer'] === '(skipped)'];   // a skip is not a mistake for "Let's fix these right away" (startFixNow leaves it out; teacher, 15 December)
            }
            $out['open_here_q'] = 0;   // how many questions that Second Chance asks (0: today's mistakes have no other task yet, they come back tomorrow)
            if ($here) { try { $out['open_here_q'] = count(self::comebackQueue((int) $ses['user_id'], array_keys($bySkill))[0]); } catch (ApiError $e) {} }   // open mistakes in this session's topics: "Practise this rule again (1 question)" (teacher's tester, 3 December)
            $out['review_due'] = count(Mistakes::reviewDue((int) $ses['user_id'], $m));
            $out['fixed_total'] = $m['fixed'];
            $out['fixed_list'] = array_values(array_filter(array_map(function ($id) {   // the sentences fixed in this session (teacher, 16 November)
                $it = Content::item($id); if (!$it) return null;
                return ['skill' => Content::skill($it['skill'])['label'] ?? $it['skill'], 'text' => Content::shownQ((string) $it['q'])];
            }, array_unique($ses['state']['fixed_ids'] ?? []))));
            $out['bonus'] = ($ses['ended_at'] !== null && !isset($ses['state']['bonus_from'])) ? count(self::bonusPlan((int) $ses['user_id'], $ses)) : 0;   // only what can really be served
            $out['locked'] = (int) ($ses['state']['locked'] ?? 0);   // fixed earlier and still right a few days later
            $out['bonus_done'] = isset($ses['state']['bonus_from']);
            $q = Mistakes::queue((int) $ses['user_id'], 1);   // what comes next time: the topic of the oldest open mistake
            $nextSkill = $q ? Content::skill(Content::item($q[0])['skill']) : null;
            $out['next_topic'] = $nextSkill ? $nextSkill['label'] : null;
            // Advent: how far the last 10 answers are from opening the next door, with "Do N more" (teacher, 6 December)
            if (($ses['source'] ?? '') !== 'advent' && empty($ses['state']['advent_doors'])) {
                $out['advent_left'] = Advent::summaryLine((int) $ses['user_id']);
                if ($out['advent_left']) $out['advent_left'] += ['skills' => array_keys($bySkill), 'level' => $ses['level'] ?: 'A2.2'];
            }
        }

        if ($ses['mode'] === 'placement') {
            $tested = array_column($skills, 'id');
            // The overall level is fitted to all the answers at once (not to the path the test took), so a strong learner
            // is not held back by the order in which tasks were served.
            $pts = [];
            foreach ($rows as $r) $pts[] = [Content::difficulty($r['level'], (int) $r['bloom']), (int) $r['correct']];
            $overall = $pts ? self::fitAbility($pts) : $ses['state']['g'];
            $out['overall_level'] = Content::levelFromAbility($overall);
            $out['overall_theta'] = round($overall, 2);
            // safety net: a level is not given when fewer than 40% of its questions (5 or more asked) were right: many right answers to hard
            // B1 questions must not make "about B2" when most B2 questions were missed (full test report, 25 October)
            $fullOrder = array_flip(Content::FULL_LEVELS);
            $perFull = [];
            foreach ($rows as $r) { $f = substr($r['level'], 0, 2); $perFull[$f]['n'] = ($perFull[$f]['n'] ?? 0) + 1; $perFull[$f]['c'] = ($perFull[$f]['c'] ?? 0) + (int) $r['correct']; }
            uksort($perFull, fn($a, $b) => ($fullOrder[$a] ?? 0) <=> ($fullOrder[$b] ?? 0));
            foreach ($perFull as $f => $v) {
                if ($v['n'] < 5 || $v['c'] / $v['n'] >= 0.4) continue;
                if (($fullOrder[substr($out['overall_level'], 0, 2)] ?? 0) >= ($fullOrder[$f] ?? 0)) {
                    $below = Content::FULL_LEVELS[max(0, ($fullOrder[$f] ?? 0) - 1)];
                    $out['overall_level'] = isset(Content::BASE[$below . '.2']) ? $below . '.2' : array_key_first(Content::BASE);
                }
                break;
            }
            // gaps: topics missed at or below the level found (a miss above it is simply "not yet"), most missed first, lowest level first
            $fullIdx = array_flip(Content::FULL_LEVELS);
            $top = $fullIdx[substr($out['overall_level'], 0, 2)] ?? 0;
            $by = [];
            foreach ($rows as $r) {
                $f = substr($r['level'], 0, 2);
                if (($fullIdx[$f] ?? 99) > $top) continue;
                $g = &$by[$r['skill']];
                $g['n'] = ($g['n'] ?? 0) + 1;
                if (!$r['correct']) { $g['miss'] = ($g['miss'] ?? 0) + 1; $g['low'] = min($g['low'] ?? 99, $fullIdx[$f] ?? 99); }
                unset($g);
            }
            $cand = [];
            foreach ($by as $sid => $g) if (!empty($g['miss'])) $cand[] = ['id' => $sid, 'miss' => $g['miss'], 'n' => $g['n'], 'low' => $g['low']];
            usort($cand, fn($a, $b) => [$b['miss'], $a['low']] <=> [$a['miss'], $b['low']]);
            $gaps = [];
            foreach (array_slice($cand, 0, 3) as $c) {
                $lvl = Content::FULL_LEVELS[$c['low']];
                $gaps[] = ['id' => $c['id'], 'label' => Content::skill($c['id'])['label'], 'level' => $lvl,
                    'why' => $c['miss'] === $c['n'] ? "Missed {$c['miss']} " . ($c['miss'] === 1 ? 'question' : 'questions') : "Missed {$c['miss']} of {$c['n']} questions"];
            }
            // the first training starts with the learner's own mistake in the test (teacher, 12 November, S4 A): the task, what they wrote, the right answer, why
            if ($gaps) {
                $w = Db::one('SELECT item_id, answer FROM attempts WHERE psession_id = ? AND skill = ? AND correct = 0 ORDER BY id DESC LIMIT 1', [$ses['id'], $gaps[0]['id']]);
                $wit = $w ? Content::item((string) $w['item_id']) : null;
                if ($wit) {
                    $given = json_decode((string) $w['answer'], true);
                    $given = is_array($given) ? implode($wit['kind'] === 'order' ? ' ' : ' / ', array_map('strval', $given)) : (string) ($given ?? $w['answer']);
                    $g = Grader::grade($wit, json_decode((string) $w['answer'], true) ?? $w['answer']);
                    $out['first_mistake'] = ['q' => Content::shownQ($wit['q']), 'given' => $given, 'show' => $g['show'], 'why' => $wit['why'] ?? '', 'why_lv' => $wit['why_lv'] ?? null];
                }
            }
            // what the learner already knows (teacher, 12 November, S3 A): topics with every answer right, highest level first
            $strong = [];
            foreach ($by as $sid => $g) if (empty($g['miss']) && ($g['n'] ?? 0) >= 1) $strong[] = $sid;
            $hi = [];
            foreach ($rows as $r) if ((int) $r['correct']) $hi[$r['skill']] = max($hi[$r['skill']] ?? 0, $fullIdx[substr($r['level'], 0, 2)] ?? 0);
            usort($strong, fn($a, $b) => ($hi[$b] ?? 0) <=> ($hi[$a] ?? 0));
            $out['strong'] = array_map(fn($sid) => ['id' => $sid, 'label' => Content::skill($sid)['label'], 'level' => Content::FULL_LEVELS[$hi[$sid] ?? 0]], array_slice($strong, 0, 3));
            // how each level went, and how sure the result is
            $ladder = [];
            foreach ($rows as $r) {
                $f = substr($r['level'], 0, 2);
                $ladder[$f]['level'] = $f;
                $ladder[$f]['n'] = ($ladder[$f]['n'] ?? 0) + 1;
                $ladder[$f]['correct'] = ($ladder[$f]['correct'] ?? 0) + (int) $r['correct'];
            }
            uksort($ladder, fn($a, $b) => ($fullIdx[$a] ?? 0) <=> ($fullIdx[$b] ?? 0));
            $out['ladder'] = array_values($ladder);
            $info = 0.0;
            foreach ($pts as [$d, $ok]) { $p = 1 / (1 + exp(-1.7 * ($overall - $d))); $info += 2.89 * $p * (1 - $p); }
            $se = 1 / sqrt($info + 1 / 9);
            $out['sure'] = $se < 0.32 ? 'high' : ($se < 0.46 ? 'good' : 'rough');
            $pm = Mistakes::scan((int) $ses['user_id'], [(int) $ses['id'] => $out['overall_level']]);
            $out['open_after'] = count($pm['open']);
            $out['parked'] = count($pm['parked']);   // missed above the level found: kept for later, not offered now
            $pl = $ses['state']['pl'] ?? null;
            $out['basics'] = $pl && ($pl['ceiling'] ?? null) === $pl['ladder'][0];   // failed even the first level: start with its basics
            $out['gaps'] = $gaps;
            $untested = [];
            foreach (Content::meta()['skills'] as $s) {
                if (!in_array($s['id'], $tested, true)) $untested[] = ['id' => $s['id'], 'label' => $s['label']];
            }
            $out['untested'] = $untested;
        } else {
            $next = [];
            foreach ($skills as $s) {
                if ($s['n'] >= 2 && $s['correct'] / $s['n'] < 0.6) {
                    $next[] = ['type' => 'review', 'skill' => $s['id'], 'label' => $s['label'], 'text' => "Read the rule card for {$s['label']}, then try again."];
                }
            }
            if ($acc >= 80 && empty($ses['state']['smart'])) {
                $levels = Content::meta()['levels'];
                $idx = array_search($ses['level'], $levels);
                // only offer a level that exists for at least one of the topics practised
                $top = 0;
                foreach ($ses['skills'] as $sid) {
                    $sk = Content::skill($sid);
                    if ($sk) $top = max($top, (int) array_search(end($sk['levels']), $levels));
                }
                if ($idx !== false && isset($levels[$idx + 1]) && $idx + 1 <= $top) {
                    $next[] = ['type' => 'level_up', 'level' => $levels[$idx + 1], 'text' => "Great accuracy! Try something harder."];
                }
            }
            $out['next'] = array_slice($next, 0, 3);
            $out['level'] = $ses['level'];
        }
        return $out;
    }
}
