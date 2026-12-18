<?php
// Tasks the teacher adds by uploading a spreadsheet (CSV). They are checked row by row, stored as drafts, and served only after the
// teacher approves them. They join the built-in bank (Content::items) and work with reports, pausing and grading like any other task.

final class CustomItems
{
    public const STATUSES = ['draft', 'approved', 'retired'];
    private const TYPES = ['mcq' => 'mcq', 'multiple choice' => 'mcq', 'gap' => 'gap', 'gap fill' => 'gap', 'text' => 'text', 'rewrite' => 'text', 'typed' => 'text',
        'order' => 'order', 'word order' => 'order', 'match' => 'match', 'matching' => 'match'];
    private const SUBORDINATORS = ['if', 'unless', 'when', 'after', 'before', 'as soon as', 'while', 'because', 'although', 'until', 'once'];

    // ───────── what the app reads ─────────

    /** Approved tasks, in the same shape as the built-in bank. */
    public static function approved(): array
    {
        if (!isset(Db::$pdo)) return [];
        try { $rows = Db::all("SELECT * FROM custom_items WHERE status = 'approved' ORDER BY id"); } catch (Throwable $e) { return []; }
        return array_map([self::class, 'fromRow'], $rows);
    }

    /** Any custom task by id (also drafts and retired ones: reports and old answers keep pointing at them). */
    public static function find(string $id): ?array
    {
        if (!isset(Db::$pdo) || strncmp($id, 'c-', 2) !== 0) return null;
        try { $r = Db::one('SELECT * FROM custom_items WHERE item_id = ?', [$id]); } catch (Throwable $e) { return null; }
        return $r ? self::fromRow($r) : null;
    }

    private static function fromRow(array $r): array
    {
        $it = json_decode((string) $r['data'], true) ?: [];
        return Content::moved(['id' => $r['item_id'], 'skill' => $r['skill'], 'level' => $r['level'], 'bloom' => (int) $r['bloom'], 'kind' => $r['kind']] + $it);   // a point moved to another topic (22 November): same id
    }

    // ───────── the teacher's list ─────────

    public static function listAll(): array
    {
        $out = ['draft' => [], 'approved' => [], 'retired' => []];
        foreach (Db::all('SELECT * FROM custom_items ORDER BY id DESC') as $r) {
            $it = self::fromRow($r);
            $skill = Content::skill($it['skill']);
            $out[$r['status']][] = ['id' => $it['id'], 'skill' => $skill['label'] ?? $it['skill'], 'level' => $it['level'], 'kind' => $it['kind'], 'q' => $it['q'], 'key' => self::keyOf($it), 'options' => $it['kind'] === 'mcq' ? $it['wrong'] : null, 'why' => $it['why'] ?? '', 'why_lv' => $it['why_lv'] ?? ''];
        }
        return $out;
    }

    /**
     * "New sets to check" (teacher, 18 December): the prepared files added in the last NEW_SET_DAYS days, one set per file, topic and
     * level, with how many of its tasks this teacher has answered. The tasks are already live (blind check); the teacher tries them
     * as a learner does, in free moments. A set is checked when every task has been answered once.
     */
    public const NEW_SET_DAYS = 30;
    public static function newSets(int $uid): array
    {
        $sets = [];
        try { $rows = Db::all("SELECT item_id, skill, level, src_file, created_at FROM custom_items WHERE status = 'approved' AND src_file IS NOT NULL AND created_at >= ? ORDER BY id", [time() - self::NEW_SET_DAYS * 86400]); } catch (Throwable $e) { return []; }
        foreach ($rows as $r) {
            if (!Content::item((string) $r['item_id'])) continue;   // hidden (a duplicate, relabelled)
            $k = $r['src_file'] . '|' . $r['skill'] . '|' . $r['level'];
            $sets[$k] ??= ['key' => $k, 'file' => $r['src_file'], 'skill' => $r['skill'], 'level' => $r['level'], 'added' => (int) $r['created_at'], 'items' => []];
            $sets[$k]['items'][] = (string) $r['item_id'];
            $sets[$k]['added'] = max($sets[$k]['added'], (int) $r['created_at']);
        }
        $tried = [];
        foreach (Db::all('SELECT DISTINCT item_id FROM attempts WHERE user_id = ?', [$uid]) as $a) $tried[preg_replace('/-r\d+$/', '', (string) $a['item_id'])] = true;
        $out = [];
        foreach ($sets as $x) {
            $done = array_values(array_filter($x['items'], fn($id) => isset($tried[preg_replace('/-r\d+$/', '', $id)])));
            $todo = array_values(array_diff($x['items'], $done));
            $x['n'] = count($x['items']); $x['tried'] = count($done);
            $x['items'] = array_merge($todo, $done);   // the ones not tried yet first
            $out[] = $x;
        }
        usort($out, fn($a, $b) => [$b['added'], $a['level']] <=> [$a['added'], $b['level']]);
        return $out;
    }

    public static function keyOf(array $it): string
    {
        switch ($it['kind']) {
            case 'mcq': return $it['correct'];
            case 'gap': case 'text': return implode(' / ', array_map(fn($b) => implode('  |  ', $b), $it['answers']));
            case 'order': return $it['sentence'];
            case 'match': return implode('; ', array_map(fn($p) => $p[0] . ' = ' . $p[1], $it['pairs']));
        }
        return '';
    }

    public static function setStatus(array $ids, string $status): int
    {
        if (!in_array($status, self::STATUSES, true)) throw new ApiError('Unknown status.', 400);
        $n = 0;
        foreach ($ids as $id) {
            $r = Db::one('SELECT id FROM custom_items WHERE item_id = ?', [(string) $id]);
            if (!$r) continue;
            Db::update('custom_items', ['status' => $status, 'updated_at' => time()], 'id = ?', [$r['id']]);
            $n++;
        }
        return $n;
    }

    public static function template(): string
    {
        $fh = fopen('php://temp', 'w+');
        fputcsv($fh, ['topic', 'level', 'type', 'task', 'correct answer', 'wrong options / checks', 'explanation shown to learner', 'explanation in Latvian'], ',', '"', '\\');
        $rows = [
            ['Present simple', 'A2', 'mcq', 'Choose the correct form: My sister ___ coffee in the morning.', 'drinks', 'drink | is drink | drinking', 'With he, she and it we add -s to the verb: she drinks.', ''],
            ['Present simple', 'A2', 'gap', 'Tom ___ to school by bus. (go)', 'goes', '', 'With he, she, it we add -es to go: he goes.', ''],
            ['Present simple', 'A2', 'gap', '___ your brother ___ English? (speak)', 'Does / speak', '', 'Question: does + subject + base verb.', ''],
            ['Present simple', 'A2', 'text', 'Make it negative: She likes fish.', "She doesn't like fish. | She does not like fish.", '', "With she we use doesn't + base verb.", ''],
            ['Present simple', 'A2', 'order', 'Put the words in order.', 'my mother works in a shop', '', 'Subject + verb with -s + place.', ''],
            ['Present simple', 'A2', 'match', 'Match each beginning with the right ending.', 'He plays = tennis on Sundays. ; She works = in a bank. ; They live = in Riga.', '', 'He/she/it: verb + -s. They: base verb.', ''],
        ];
        foreach ($rows as $r) fputcsv($fh, $r, ',', '"', '\\');
        rewind($fh); $csv = stream_get_contents($fh); fclose($fh);
        return "\xEF\xBB\xBF" . $csv;
    }

    // ───────── reading the spreadsheet ─────────

    /**
     * Checks every row. Returns ['rows' => [['line', 'ok', 'errors', 'warnings', 'q', 'kind', 'skill', 'level', 'item']...], 'ok' => n, 'bad' => n].
     * With $save the correct rows are stored as drafts.
     */
    /** The prepared draft files that come with the app (content/drafts in the package, docs/task-drafts while developing). @return array<string,string> name => path */
    public static function preparedFiles(): array
    {
        $dir = is_dir(__DIR__ . '/../content/drafts') ? __DIR__ . '/../content/drafts' : __DIR__ . '/../../docs/task-drafts';
        $out = [];
        foreach (glob($dir . '/*.csv') ?: [] as $f) $out[basename($f)] = $f;
        ksort($out);
        return $out;
    }

    /** All prepared files at once (teacher's wish, 27 October: no file-by-file import). Same checks as one file; a summary per file. */
    public static function importPrepared(bool $save): array
    {
        $files = []; $tot = ['ok' => 0, 'updated' => 0, 'same' => 0, 'bad' => 0, 'retired' => 0];
        foreach (self::preparedFiles() as $name => $path) {
            $r = self::import((string) file_get_contents($path), $save, $name);
            $bad = array_values(array_filter($r['rows'], fn($x) => !$x['ok']));
            $files[] = ['file' => $name, 'ok' => $r['ok'], 'updated' => $r['updated'] ?? 0, 'same' => $r['same'] ?? 0, 'bad' => $r['bad'], 'retired' => $r['retired'] ?? 0,
                'problems' => array_map(fn($x) => 'Row ' . $x['line'] . ': ' . implode(' ', $x['errors']), array_slice($bad, 0, 5))];
            foreach ($tot as $k => $v) $tot[$k] += end($files)[$k];
        }
        return ['files' => $files, 'saved' => $save] + $tot;
    }

    /**
     * $file: the name of a prepared file (importPrepared). Its tasks remember it (custom_items.src_file), and a task of that file that
     * the file no longer has (rewritten or dropped) is retired on import, so no older version stays (teacher, 24 November). Only when
     * every row of the file is fine: a refused row may be a task that is still meant to be there. A task the teacher wrote herself, or one
     * from a file she uploaded, has no file name and is never retired this way. The texts in *replaces* still retire older versions
     * that were added before the tasks remembered their file.
     */
    public static function import(string $csv, bool $save, ?string $file = null): array
    {
        if (strlen($csv) > 600000) throw new ApiError('The file is too big (600 KB at most).', 400);
        if (!mb_check_encoding($csv, 'UTF-8')) $csv = mb_convert_encoding($csv, 'UTF-8', 'Windows-1257'); // Excel in Latvia
        $csv = preg_replace('/^\xEF\xBB\xBF/', '', $csv);
        $first = strtok($csv, "\n");
        $delim = substr_count((string) $first, ';') > substr_count((string) $first, ',') ? ';' : (substr_count((string) $first, "\t") > substr_count((string) $first, ',') ? "\t" : ',');
        $fh = fopen('php://temp', 'w+'); fwrite($fh, $csv); rewind($fh);
        $head = fgetcsv($fh, 0, $delim, '"', '\\');
        if (!$head) throw new ApiError('The file is empty.', 400);
        $col = [];
        foreach ($head as $i => $h) {
            $h = mb_strtolower(trim((string) $h));
            $key = null;
            if ($h === 'topic' || $h === 'skill') $key = 'topic';
            elseif ($h === 'level') $key = 'level';
            elseif ($h === 'type' || $h === 'kind') $key = 'type';
            elseif ($h === 'task' || $h === 'question') $key = 'task';
            elseif ($h === 'correct answer' || $h === 'answer') $key = 'correct';
            elseif (strpos($h, 'wrong options') === 0 || $h === 'options') $key = 'wrong';
            elseif ($h === 'replaces') $key = 'replaces';   // optional: the old correct answer of a matching task this row corrects
            elseif (strpos($h, 'explanation in latvian') === 0 || $h === 'latvian') $key = 'why_lv';
            elseif (strpos($h, 'explanation') === 0 || $h === 'why') $key = 'why';
            elseif (strpos($h, 'thinking level') === 0) $key = 'bloom';
            elseif (strpos($h, 'also topic') === 0) $key = 'also';   // optional: a second topic this task compares with (Past simple + Past continuous)
            elseif (strpos($h, 'practice only') === 0) $key = 'practice';   // optional: "yes" = never in the placement test (easy first steps, tasks a hint gives away)
            elseif (strpos($h, 'answer note') === 0) $key = 'anotes';   // optional: "answer :: English note :: Latvian note || …", the explanation for a second correct form (teacher, 6 November)
            elseif (strpos($h, 'error type') === 0) $key = 'err';
            elseif ($h === 'character' || $h === 'speaker') $key = 'talk';   // optional: "pickle | Where were you last night?" (teacher, 9 December)   // optional: the kinds of mistake the task trains (docs/ERROR-TYPES.md), never shown to learners
            if ($key && !isset($col[$key])) $col[$key] = $i;
        }
        foreach (['topic', 'level', 'type', 'task', 'correct', 'why'] as $need) {
            if (!isset($col[$need])) throw new ApiError("The first row must have these columns: topic, level, type, task, correct answer, explanation (missing: $need). Download the template to see them.", 400);
        }
        $skills = Content::meta()['skills'];
        $existing = [];
        $rel = Content::relabelled(); // a task given a lower level as a copy may be imported again at that level
        foreach (Content::items() as $it) if (!Content::isRelabelled($it['id'])) $existing[self::dupKey($it)] = true;
        $mine = []; $byContent = []; $byOld = []; $byOldQ = [];   // tasks already added from a file: the same task again is left alone; the same content with new wording updates the wording
        foreach (Db::all("SELECT item_id, skill, level, kind, data FROM custom_items WHERE status <> 'retired'") as $r) {
            $d = json_decode($r['data'], true);
            if (empty($d['q'])) continue;
            $d += ['skill' => $r['skill'], 'level' => $r['level'], 'kind' => $r['kind']];
            $existing[self::dupKey($d)] = true; $mine[self::dupKey($d)] = ['id' => $r['item_id'], 'level' => $r['level'], 'data' => json_encode(array_diff_key($d, ['skill' => 1, 'level' => 1, 'kind' => 1, 'bloom' => 1]), JSON_UNESCAPED_UNICODE)];
            if (self::contentKey($d) !== '') $byContent[self::contentKey($d)] = ['id' => $r['item_id'], 'q' => $d['q']];
            $byOld[self::oldKey($d)] = $r['item_id'];
            if ($r['kind'] === 'mcq') $byOldQ[self::qKey($d)][] = $r['item_id'];   // 24 November: two versions of an mcq with the same correct option are told apart by the question
        }
        // retired tasks not yet linked to their corrected version (imported before 4 December): the same "replaces" text links them now
        $byOldR = []; $byOldQR = [];
        foreach (Db::all("SELECT item_id, skill, level, kind, data FROM custom_items WHERE status = 'retired' AND replaced_by IS NULL") as $r) {
            $d = json_decode($r['data'], true);
            if (empty($d['q'])) continue;
            $d += ['skill' => $r['skill'], 'level' => $r['level'], 'kind' => $r['kind']];
            $byOldR[self::oldKey($d)] = $r['item_id'];
            if ($r['kind'] === 'mcq') $byOldQR[self::qKey($d)][] = $r['item_id'];
        }
        $rows = []; $line = 1; $ok = 0; $bad = 0; $seen = []; $upd = 0; $same = 0;
        while (($r = fgetcsv($fh, 0, $delim, '"', '\\')) !== false) {
            $line++;
            if (count(array_filter($r, fn($c) => trim((string) $c) !== '')) === 0) continue;
            if (count($rows) >= 500) { throw new ApiError('At most 500 tasks per file.', 400); }
            $get = fn($k) => isset($col[$k], $r[$col[$k]]) ? trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', (string) $r[$col[$k]])) : '';
            $res = ['line' => $line, 'ok' => false, 'errors' => [], 'warnings' => [], 'q' => $get('task'), 'kind' => '', 'skill' => '', 'level' => '', 'item' => null];
            try {
                $item = self::buildRow($get, $skills, $res);
                $dup = self::dupKey($item);
                $ck = self::contentKey($item);
                $from = preg_match('/^from:\s*(.+)$/iu', $get('replaces'), $fm) ? trim($fm[1]) : null;   // "from: Past simple" = the same task moved from another topic ("from: Past simple | old task text" when the text changed too)
                if ($from !== null) {
                    $o = $item; $o['skill'] = null;
                    if (strpos($from, '|') !== false) { [$from, $oq] = array_map('trim', explode('|', $from, 2)); $o['q'] = $oq; }
                    foreach ($skills as $sk) if (in_array(mb_strtolower($from), self::topicNames($sk), true)) $o['skill'] = $sk['id'];
                    if ($o['skill'] === null) throw new ApiError("Unknown topic \"$from\" after from:.", 400);
                    if (isset($mine[self::dupKey($o)])) { $res['replaces'] = $mine[self::dupKey($o)]['id']; $res['warnings'][] = "Moves this question from $from: the copy there is retired."; }
                }
                if ($from === null && $item['kind'] === 'match' && $get('replaces') !== '') {   // a corrected matching task: the older version (if it was added) is retired
                    $oldPairs = [];
                    foreach (self::split($get('replaces'), ';') as $p) { $x = explode('=', $p, 2); if (count($x) === 2) $oldPairs[] = [trim($x[0]), trim($x[1])]; }
                    $ok2 = self::contentKey(['skill' => $item['skill'], 'level' => $item['level'], 'kind' => 'match', 'pairs' => $oldPairs]);
                    if (isset($byContent[$ok2])) { $res['replaces'] = $byContent[$ok2]['id']; $res['warnings'][] = 'Replaces an older version of this question, which is retired.'; }
                }
                if ($from === null && $item['kind'] !== 'match' && $get('replaces') !== '') {   // another corrected task: the older version (the old correct option, sentence or task text) is retired
                    // several older versions may be named, separated by " || " (23 November: a C1 task rewritten twice, or tasks dropped from the file)
                    $res['retire_all'] = [];
                    foreach (array_filter(array_map('trim', explode(' || ', $get('replaces'))), 'strlen') as $oldText) {
                        // the same kind of task first; then any kind, so a corrected task may change its type (a word order that allowed two answers becomes a gap; teacher, 3 November)
                        foreach (array_unique(array_merge([$item['kind']], ['mcq', 'gap', 'text', 'order', 'write'])) as $k3) {
                            $ok3 = self::oldKey(['skill' => $item['skill'], 'level' => $item['level'], 'kind' => $k3, 'q' => $oldText, 'correct' => $oldText, 'sentence' => $oldText]);
                            if (isset($byOld[$ok3]) && !(isset($mine[$dup]) && $mine[$dup]['id'] === $byOld[$ok3])) { $res['retire_all'][] = $byOld[$ok3]; $res['replaces'] = $res['replaces'] ?? $byOld[$ok3]; break; }
                        }
                        // an old multiple-choice task named by its question (its correct option is the same as another task's, e.g. "be"; teacher, 24 November)
                        foreach (((strpos($oldText, '___') !== false || mb_strlen($oldText) > 60) ? ($byOldQ[self::qKey(['skill' => $item['skill'], 'level' => $item['level'], 'q' => $oldText])] ?? []) : []) as $oldId) {   // only a question with a gap: never a general one such as "Which sentence has a mistake?"
                            if (!(isset($mine[$dup]) && $mine[$dup]['id'] === $oldId) && !in_array($oldId, $res['retire_all'], true)) { $res['retire_all'][] = $oldId; $res['replaces'] = $res['replaces'] ?? $oldId; }
                        }
                    }
                    $res['link_old'] = [];
                    foreach (array_filter(array_map('trim', explode(' || ', $get('replaces'))), 'strlen') as $oldText) {
                        foreach (array_unique(array_merge([$item['kind']], ['mcq', 'gap', 'text', 'order', 'write'])) as $k3) {
                            $ok3 = self::oldKey(['skill' => $item['skill'], 'level' => $item['level'], 'kind' => $k3, 'q' => $oldText, 'correct' => $oldText, 'sentence' => $oldText]);
                            if (isset($byOldR[$ok3])) { $res['link_old'][] = $byOldR[$ok3]; break; }
                        }
                        foreach (((strpos($oldText, '___') !== false || mb_strlen($oldText) > 60) ? ($byOldQR[self::qKey(['skill' => $item['skill'], 'level' => $item['level'], 'q' => $oldText])] ?? []) : []) as $oldId) $res['link_old'][] = $oldId;
                    }
                    if ($res['retire_all']) $res['warnings'][] = count($res['retire_all']) === 1 ? 'Replaces an older version of this question, which is retired.' : 'Replaces ' . count($res['retire_all']) . ' older versions, which are retired.';
                }
                if (isset($seen[$dup])) throw new ApiError('This task is twice in the file.', 400);
                if (isset($mine[$dup])) {                                   // added from a file before
                    $now = json_encode(array_diff_key($item, ['skill' => 1, 'level' => 1, 'kind' => 1, 'bloom' => 1]), JSON_UNESCAPED_UNICODE);
                    if ($now === $mine[$dup]['data'] && (string) $mine[$dup]['level'] === (string) $item['level']) {   // nothing changed (a new level is a change: 14 November)
                        $res['ok'] = true; $res['same'] = true; $res['id'] = $mine[$dup]['id']; $res['warnings'] = []; $same++;
                    } else {                                                  // corrected answers, options or explanations: updated where it is (status and results stay)
                        $res['ok'] = true; $res['update'] = $mine[$dup]['id']; $res['item'] = $item; $res['warnings'] = ['Already added: the corrected answers, options or explanations are updated.']; $upd++;
                    }
                    $seen[$dup] = true; $rows[] = $res; continue;
                }
                if ($ck !== '' && isset($byContent[$ck]) && $byContent[$ck]['q'] !== $item['q']) {   // same task, new wording: update it where it is
                    $res['ok'] = true; $res['update'] = $byContent[$ck]['id']; $res['item'] = $item; $res['warnings'][] = 'Already added: the wording is updated.'; $upd++;
                    $seen[$dup] = true; $rows[] = $res; continue;
                }
                if (isset($existing[$dup])) throw new ApiError('This task is already in the bank (same topic and text).', 400);
                $seen[$dup] = true;
                $res['ok'] = true; $res['item'] = $item;
            } catch (ApiError $e) { $res['errors'][] = $e->getMessage(); }
            $res['ok'] ? $ok++ : $bad++;
            $rows[] = $res;
        }
        fclose($fh);
        // what this import retires: the older versions the rows name, and (a prepared file) the file's tasks it no longer has
        $keep = [];
        foreach ($rows as $row) if ($row['ok']) foreach (['id', 'update'] as $k) if (!empty($row[$k])) $keep[$row[$k]] = true;
        $retire = [];
        foreach ($rows as $row) if ($row['ok']) foreach (($row['retire_all'] ?? (!empty($row['replaces']) ? [$row['replaces']] : [])) as $oldId) if (!isset($keep[$oldId])) $retire[$oldId] = true;
        if ($file !== null && $bad === 0) {
            foreach (Db::all("SELECT item_id FROM custom_items WHERE src_file = ? AND status <> 'retired'", [$file]) as $r) if (!isset($keep[$r['item_id']])) $retire[$r['item_id']] = true;
        }
        foreach (array_keys($retire) as $oldId) if (Db::val("SELECT status FROM custom_items WHERE item_id = ?", [$oldId]) === 'retired') unset($retire[$oldId]);
        if ($save) {
            foreach (array_keys($retire) as $oldId) Db::update('custom_items', ['status' => 'retired', 'updated_at' => time()], 'item_id = ?', [$oldId]);
            foreach ($rows as &$row) {
                if (!$row['ok']) continue;
                // older versions are retired above, also when this row itself is already there unchanged (23 November)
                if (!empty($row['same'])) { if ($file !== null) Db::update('custom_items', ['src_file' => $file], 'item_id = ?', [$row['id']]); continue; }
                $it = $row['item'];
                if (!empty($row['update'])) {
                    $cur = Db::one('SELECT data FROM custom_items WHERE item_id = ?', [$row['update']]);
                    $d = json_decode((string) ($cur['data'] ?? ''), true);
                    if (is_array($d)) { $nd = $it; unset($nd['skill'], $nd['level'], $nd['bloom'], $nd['kind']); Db::update('custom_items', ['data' => json_encode($nd, JSON_UNESCAPED_UNICODE), 'bloom' => $it['bloom'], 'level' => $it['level'], 'updated_at' => time()] + ($file !== null ? ['src_file' => $file] : []), 'item_id = ?', [$row['update']]); }
                    $row['id'] = $row['update'];
                    continue;
                }
                $next = (int) Db::val('SELECT COALESCE(MAX(id), 0) + 1 FROM custom_items');
                $id = 'c-' . str_pad((string) $next, 4, '0', STR_PAD_LEFT);
                $data = $it; unset($data['skill'], $data['level'], $data['bloom'], $data['kind']);
                Db::insert('custom_items', ['item_id' => $id, 'skill' => $it['skill'], 'level' => $it['level'], 'bloom' => $it['bloom'], 'kind' => $it['kind'],
                    'data' => json_encode($data, JSON_UNESCAPED_UNICODE), 'status' => 'draft', 'created_at' => time(), 'updated_at' => time()] + ($file !== null ? ['src_file' => $file] : []));
                $row['id'] = $id;
            }
            unset($row);
        }
        if ($save) {   // which corrected task replaces which old one (teacher, 4 December: the learner who reported the old one is shown the new one)
            foreach ($rows as $row) {
                if (!$row['ok'] || empty($row['id'])) continue;
                $olds = array_unique(array_merge($row['retire_all'] ?? [], !empty($row['replaces']) ? [$row['replaces']] : [], $row['link_old'] ?? []));
                foreach ($olds as $oldId) if ($oldId !== $row['id']) Db::q("UPDATE custom_items SET replaced_by = ? WHERE item_id = ? AND status = 'retired'", [$row['id'], $oldId]);
            }
        }
        foreach ($rows as &$row) unset($row['item'], $row['link_old']);
        return ['rows' => $rows, 'ok' => $ok, 'bad' => $bad, 'saved' => $save, 'updated' => $upd, 'same' => $same, 'retired' => count($retire)];
    }

    private static function split(string $s, string $sep): array
    {
        return array_values(array_filter(array_map('trim', explode($sep, $s)), fn($x) => $x !== ''));
    }

    /** The names a file may use for a topic: its id, its full name, the name before a bracket or a colon ("Zero conditional"),
     *  and its earlier names ("aka": a topic renamed on 22 November keeps the name its prepared files use). Lower case. */
    private static function topicNames(array $s): array
    {
        $out = [$s['id']];
        foreach (array_merge([$s['label']], $s['aka'] ?? []) as $l) { $l = mb_strtolower($l); $out[] = $l; $out[] = trim(preg_replace('/\s*[(:].*$/u', '', $l)); }
        return $out;
    }

    private static function buildRow(callable $get, array $skills, array &$res): array
    {
        // topic: id, full name, or the name before the bracket ("Zero conditional")
        $t = mb_strtolower($get('topic')); $skill = null;
        foreach ($skills as $s) {
            if ($t !== '' && in_array($t, self::topicNames($s), true)) { $skill = $s; break; }
        }
        if (!$skill) throw new ApiError("Unknown topic \"{$get('topic')}\". Use a topic name from the list on this page.", 400);
        $res['skill'] = $skill['label'];
        // level: A2.1 ... C1.2, or just A2, B1, B2, C1 (the first half-level of it that the topic has)
        $lv = strtoupper(str_replace(' ', '', $get('level')));
        if (strncmp($lv, 'C1', 2) === 0) $lv = in_array('C1', $skill['levels'], true) ? 'C1' : 'B2.2';   // a C1 topic (teacher, 22 November) keeps C1; in the older topics C1 tasks are B2.2 (12 November, U3 A)
        if (preg_match('/^(A2|B1|B2|C1)$/', $lv)) {
            $cand = array_values(array_filter($skill['levels'], fn($x) => strpos($x, $lv) === 0));
            if (!$cand) throw new ApiError("This topic has no $lv tasks (it covers " . self::range($skill['levels']) . ').', 400);
            $lv = $cand[0];
        } elseif (!in_array($lv, $skill['levels'], true)) {
            throw new ApiError('Level "' . $get('level') . '" is not available for this topic (it covers ' . self::range($skill['levels']) . ').', 400);
        }
        $res['level'] = $lv;
        $kind = self::TYPES[mb_strtolower($get('type'))] ?? null;
        if (!$kind) throw new ApiError('Type "' . $get('type') . '" is not supported. Use: mcq, gap, text, order, match.', 400);
        $res['kind'] = $kind;
        $q = preg_replace('/[^\S\r\n]+/u', ' ', str_replace(["\r\n", "\r"], "\n", $get('task')));   // keep intentional dialogue turns
        $why = $get('why');
        if ($q === '' || mb_strlen($q) > 300) throw new ApiError('The task text is empty or longer than 300 characters.', 400);
        if ($why === '') throw new ApiError('The explanation is empty. Add one short sentence.', 400);
        if (mb_strlen($why) > 400) throw new ApiError('The explanation is longer than 400 characters.', 400);
        $bloom = preg_match('/^[1-6]/', $get('bloom'), $m) ? (int) $m[0] : ($kind === 'mcq' ? 2 : 3);
        $correct = $get('correct'); $wrong = $get('wrong');
        $item = ['skill' => $skill['id'], 'level' => $lv, 'bloom' => $bloom, 'kind' => $kind, 'q' => $q, 'why' => $why];
        if ($get('why_lv') !== '') $item['why_lv'] = $get('why_lv');
        if (($an = $get('anotes')) !== '') {
            $item['answer_notes'] = [];
            foreach (preg_split('/\s*\|\|\s*/u', $an) as $part) {
                $bits = array_map('trim', explode('::', $part));
                if (count($bits) < 2 || $bits[0] === '' || $bits[1] === '') throw new ApiError('An answer note needs "answer :: English note :: Latvian note".', 400);
                $item['answer_notes'][] = [$bits[0], $bits[1], $bits[2] ?? null];
            }
        }
        if ($correct === '') throw new ApiError('The correct answer is empty.', 400);
        switch ($kind) {
            case 'mcq':
                $w = self::split($wrong, '|');
                $wrongErr = [];   // a wrong option may end with its error type in square brackets: "She work here. [3S]"
                foreach ($w as $k => $o) if (preg_match('/^(.*\S)\s*\[([A-Z0-9-]+)\]$/u', $o, $mm)) { $w[$k] = $mm[1]; $wrongErr[$mm[1]] = self::errCode($mm[2]); }
                if (count($w) < 1) throw new ApiError('Give at least 1 wrong option (2 or 3 is usual), separated by | .', 400);   // teacher, 8 December: two-option tasks are fine
                $all = array_merge([$correct], $w);
                if (count(array_unique(array_map('mb_strtolower', $all))) !== count($all)) throw new ApiError('Two options are the same.', 400);
                foreach ($all as $o) if (mb_strlen($o) > 200) throw new ApiError('An option is longer than 200 characters.', 400);
                $longest = max(array_map('mb_strlen', $w));
                if (mb_strlen($correct) > 35 && mb_strlen($correct) > 1.5 * $longest) $res['warnings'][] = 'The correct option is much longer than the others, so it stands out.';
                foreach ($all as $o) if (preg_match('/^(Say|Use|Write|Choose)\b/u', $o)) { $res['warnings'][] = 'An option starts with an instruction word (' . strtok($o, ' ') . ').'; break; }
                $item += ['correct' => $correct, 'wrong' => $w, 'wrong_why' => new stdClass()];
                $item['wrong_why'] = [];
                if ($wrongErr) $item['wrong_err'] = $wrongErr;
                break;
            case 'gap':
                $blanks = substr_count($q, '___');
                if ($blanks < 1) throw new ApiError('A gap task needs ___ in the task text.', 400);
                $groups = array_map(fn($g) => self::split($g, '|'), self::split($correct, '/'));
                if (count($groups) !== $blanks || in_array([], $groups, true)) throw new ApiError("The task has $blanks blank" . ($blanks > 1 ? 's' : '') . ' but the correct answer has ' . count($groups) . ' part' . (count($groups) === 1 ? '' : 's') . '. Separate the answers for each blank with " / ".', 400);
                $item += ['answers' => $groups, 'hints' => []];
                if (preg_match('/^\s*(word )?bank\s*:\s*(.+)$/iu', $wrong, $m)) {
                    $bank = self::split($m[2], '|');
                    foreach ($groups as $g) if (count($g) > 1) throw new ApiError('A word-bank gap takes one answer per blank.', 400);
                    $firsts = array_map(fn($g) => $g[0], $groups);
                    // a word twice only when the answer uses it twice (the / the): a card is used up in its gap (teacher's tester, 3 December)
                    $need = array_count_values($firsts);
                    $most = max($need);   // then every card may come that many times, so the doubled card does not give the answer away
                    foreach (array_count_values($bank) as $w => $c) if ($c > 1 && $c > $most) throw new ApiError('The word bank has the same word twice.', 400);
                    foreach ($need as $w => $c) if ($c > 1 && (array_count_values($bank)[$w] ?? 0) < $c) throw new ApiError("The word bank needs \"$w\" $c times.", 400);
                    foreach ($firsts as $a) if (!in_array($a, $bank, true)) throw new ApiError("The word bank does not contain the answer \"$a\".", 400);
                    if (count($bank) < count($firsts) + 1) throw new ApiError('The word bank needs at least one extra word.', 400);
                    $item['bank'] = $bank;
                }
                break;
            case 'text':
                $a = self::split($correct, '|');
                $a = self::withVariants($a);
                $item += ['answers' => [$a], 'hints' => []];
                break;
            case 'order':
                $s = trim(preg_replace('/\s+/u', ' ', $correct));
                $tok = explode(' ', $s);
                if (count($tok) < 4 || count($tok) > 16) throw new ApiError('A word-order task needs 4 to 16 words.', 400);
                sort($tok);
                $spare = [];   // "extra: did | will" = cards that are not needed (teacher, 9 December); "also accepted: …" after " ;; "
                foreach (self::split($wrong, ';;') as $seg) if (preg_match('/^\s*extra\s*:\s*(.*)$/isu', $seg, $em)) { $spare = self::split($em[1], '|'); $wrong = trim(str_replace($seg, '', $wrong), " ;"); }
                if (count($spare) > 3) throw new ApiError('Give at most 3 extra cards.', 400);
                $extra = self::split(preg_replace('/^\s*also accepted\s*:\s*/iu', '', $wrong), '|');
                $pool = array_map('mb_strtolower', array_merge($tok, $spare));
                foreach ($extra as $e) { $t = explode(' ', trim(preg_replace('/\s+/u', ' ', $e))); sort($t);
                    if ($spare) { $left = $pool; foreach ($t as $w) { $at = array_search(mb_strtolower($w), $left, true); if ($at === false) throw new ApiError("The other accepted order \"$e\" uses a word that is not on the cards.", 400); unset($left[$at]); } continue; }   // with extra cards, another answer may use other cards (teacher, 9 December)
                    if ($t !== $tok) throw new ApiError("The other accepted order \"$e\" must use exactly the same words.", 400); }
                $item += ['sentence' => $s, 'answers' => [array_merge([$s], array_map(fn($e) => trim(preg_replace('/\s+/u', ' ', $e)), $extra))]];
                if ($spare) { foreach ($spare as $w) if (in_array(mb_strtolower($w), array_map('mb_strtolower', $tok), true)) throw new ApiError("The extra card \"$w\" is also in the sentence.", 400); $item['extra'] = array_values($spare); }
                break;
            case 'match':
                $pairs = [];
                foreach (self::split($correct, ';') as $p) {
                    $x = explode('=', $p, 2);
                    if (count($x) !== 2 || trim($x[0]) === '' || trim($x[1]) === '') throw new ApiError('Write each pair as: beginning = ending, and separate pairs with ; .', 400);
                    $pairs[] = [trim($x[0]), trim($x[1])];
                }
                if (count($pairs) < 3 || count($pairs) > 6) throw new ApiError('A matching task needs 3 to 6 pairs.', 400);
                if (count(array_unique(array_column($pairs, 0))) !== count($pairs) || count(array_unique(array_column($pairs, 1))) !== count($pairs)) throw new ApiError('The cards in a matching task must all be different.', 400);
                $item += ['pairs' => $pairs];
                break;
        }
        if ($get('talk') !== '') {
            $tp = array_map('trim', explode('|', $get('talk'), 2));
            if (count($tp) < 2 || !in_array(mb_strtolower($tp[0]), ['pickle', 'tofu', 'sam', 'lia'], true) || $tp[1] === '') throw new ApiError('Character: write "pickle | what she says" (pickle, tofu, sam or lia).', 400);
            $item['talk'] = ['who' => mb_strtolower($tp[0]), 'says' => $tp[1]];
        }
        if (in_array(mb_strtolower($get('practice')), ['yes', 'y', 'jā', '1', 'x'], true)) $item['practice_only'] = true;
        if ($get('also') !== '') {
            foreach (self::split($get('also'), ';') as $name) {
                $found = null;
                foreach ($skills as $sk) if (in_array(mb_strtolower($name), self::topicNames($sk), true)) $found = $sk['id'];
                if ($found === null) throw new ApiError("Unknown topic \"$name\" in the also topics column.", 400);
                if ($found !== $item['skill']) $item['also'][] = $found;
            }
        }
        if ($get('err') !== '') $item['err'] = array_values(array_unique(array_map([self::class, 'errCode'], preg_split('/[\s,;]+/u', trim($get('err')), -1, PREG_SPLIT_NO_EMPTY))));
        foreach ($item['answer_notes'] ?? [] as $an) {   // a note belongs to an answer the task accepts
            $parts = $item['kind'] === 'gap' ? array_map('trim', explode('/', $an[0])) : $an[0];
            if (!in_array($item['kind'], ['gap', 'text'], true) || !Grader::grade($item, $parts)['correct']) throw new ApiError('The answer "' . $an[0] . '" in the answer notes is not one of the accepted answers.', 400);
        }
        return $item;
    }

    /** An error type named in a file must be one of docs/ERROR-TYPES.md. */
    private static function errCode(string $c): string
    {
        $c = strtoupper(trim($c));
        if (!isset(Content::meta()['errors'][$c])) throw new ApiError("Unknown error type \"$c\". Use a code from the list of error types (docs/ERROR-TYPES.md), or leave the column empty.", 400);
        return $c;
    }

    /**
     * Same topic, same text and same content is a duplicate. Instructions are plain and shared ("Which sentence is NOT correct?",
     * "Put the words in order."), so what makes a task its own is the sentence of a word-order task, the correct option of a
     * multiple-choice task and the pairs of a matching task.
     */
    /** Same topic and text (italics marks * do not count: a task that only gained them is updated in place). */
    private static function dupKey(array $it): string
    {
        $pairs = isset($it['pairs']) ? json_encode($it['pairs'], JSON_UNESCAPED_UNICODE) : '';
        return mb_strtolower(str_replace('*', '', $it['q'])) . '|' . $it['skill'] . (isset($it['sentence']) ? '|' . mb_strtolower($it['sentence']) : '')
            . (isset($it['correct']) && is_string($it['correct']) ? '|' . mb_strtolower($it['correct']) : '') . ($pairs !== '' ? '|' . mb_strtolower($pairs) : '');
    }

    /** How a corrected task names the older version it replaces: the correct option (choose), the sentence (word order) or the task text (the rest). Same topic and level. */
    private static function qKey(array $it): string
    {
        $lv = strncmp((string) $it['level'], 'C1.', 3) === 0 ? 'B2.2' : $it['level'];
        return $it['skill'] . '|' . $lv . '|' . mb_strtolower(trim(str_replace('*', '', (string) ($it['q'] ?? ''))));
    }

    private static function oldKey(array $it): string
    {
        $k = $it['kind'] === 'mcq' ? ($it['correct'] ?? '') : ($it['kind'] === 'order' ? ($it['sentence'] ?? '') : ($it['q'] ?? ''));
        $lv = strncmp((string) $it['level'], 'C1.', 3) === 0 ? 'B2.2' : $it['level'];   // old C1.1 / C1.2 = B2.2 (U3 A); C1 is C1
        return $it['skill'] . '|' . $lv . '|' . $it['kind'] . '|' . mb_strtolower(trim(str_replace('*', '', (string) $k)));
    }

    /** What a multiple-choice, word-order or matching task is, apart from its wording ('' for other kinds). */
    private static function contentKey(array $it): string
    {
        switch ($it['kind'] ?? '') {
            case 'mcq': if (strpos((string) ($it['q'] ?? ''), '___') !== false) return ''; /* the sentence is in the stem: the wording is the task */ $w = array_map('mb_strtolower', (array) ($it['wrong'] ?? [])); sort($w); $c = mb_strtolower((string) ($it['correct'] ?? '')) . '#' . implode('|', $w); break;
            case 'order': $c = mb_strtolower((string) ($it['sentence'] ?? '')); break;
            case 'match': $c = mb_strtolower(json_encode($it['pairs'] ?? [], JSON_UNESCAPED_UNICODE)); break;
            default: return '';
        }
        return $it['skill'] . '|' . $it['level'] . '|' . $it['kind'] . '|' . $c;
    }

    private static function range(array $levels): string
    {
        $a = preg_replace('/\.\d$/', '', $levels[0]); $b = preg_replace('/\.\d$/', '', end($levels));
        return $a === $b ? $a : "$a–$b";
    }

    /** Typed answers: add the other clause order (if / unless / when ... , ...) and both spellings of practise / practice, so correct answers are not marked wrong. */
    private static function withVariants(array $answers): array
    {
        $out = $answers;
        foreach ($answers as $a) {
            if (preg_match('/^(' . implode('|', array_map('preg_quote', self::SUBORDINATORS)) . ')\b([^,]+),\s*(.+?)([.!?]?)$/iu', $a, $m)) {
                $out[] = trim($m[3]) . ' ' . mb_strtolower(substr($m[1], 0, 1)) . substr($m[1], 1) . $m[2] . $m[4];
            }
        }
        foreach ($answers as $a) {   // the other way round: "I went home after I finished work." also as "After I finished work, I went home."
            if (preg_match('/^(?!(?:could|can|would|do|does|did|i wonder|i don\'t know|i do not know|i\'d like)\b)([^,]+?)\s+(' . implode('|', array_map('preg_quote', self::SUBORDINATORS)) . ')\s+([^,]+?)([.!?]?)$/iu', $a, $m)) {
                $main = preg_match('/^I\b/u', $m[1]) ? $m[1] : mb_strtolower(mb_substr($m[1], 0, 1)) . mb_substr($m[1], 1);
                $out[] = ucfirst($m[2]) . ' ' . $m[3] . ', ' . $main . $m[4];
            }
        }
        foreach ($out as $a) {
            if (stripos($a, 'practise') !== false) $out[] = str_ireplace('practise', 'practice', $a);
            elseif (stripos($a, 'practice') !== false) $out[] = str_ireplace('practice', 'practise', $a);
        }
        return array_values(array_unique($out));
    }
}
