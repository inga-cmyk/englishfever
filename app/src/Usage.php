<?php
/**
 * What learners open and press (teacher, 28 October; docs/USAGE.md): where each session was started, and a short log of
 * named actions (a page opened, a rule card opened, Skip, Quit ...). Only a fixed list of names and a short detail
 * (a topic id, a page name) is stored: never text the learner typed.
 */
final class Usage
{
    /** Where a session can be started. */
    public const SOURCES = ['placement', 'path', 'path_check', 'path_review', 'surprise', 'second_chance', 'home_topic', 'practice_page', 'rule_card', 'summary', 'new_point', 'advent', 'diagnostic', 'reported', 'advent_more', 'history', 'skipped', 'new_set'];

    /** Actions that may be logged, with a short meaning for the teacher page. */
    public const EVENTS = [
        'page' => 'Opened a page',
        'rule_card' => 'Opened a rule card',
        'lang' => 'Changed the explanation language',
        'skip' => 'Skipped a task',
        'quit' => 'Quit a session',
        'review' => 'Looked back at an earlier task',
        'report' => 'Reported a problem',
        'sound' => 'Turned sound on or off',
        'mood' => 'Chose a mood saying',
        'path_step' => 'Opened a step on My learning path',
        'bonus' => 'Took the Second Chance bonus',
        'reminder' => 'Added a daily reminder to the calendar',
        'next' => 'Chose what next after a practice (again, harder, topic)',
        'self_level' => 'Said their own level on the first visit',
        'welcome' => 'Saw a welcome-back message (which situation and text)',
        'welcome_ok' => 'Closed the welcome-back message with its button',
        'first_step' => 'Started the first training from the level test result (the topic missed)',
        'retake' => 'Opened the level test again (home: the invitation for an old test; old / due: from My level)',
        'advent' => 'Opened an Advent calendar door (the day; -late = a missed door opened later)',
        'tip' => 'Opened the tip of the day in Latvian or closed it',
        'word_slip' => 'Answer counted as correct although one word from the task was replaced (job for work): check the task',
        'bell' => 'Opened the notifications bell',
        'fix_now' => "Let's fix these right away after a practice (offer / ok / later)",
        'path_done_note' => 'Saw "Step N done! Next" on Home after a path step',
        'home_go' => 'Pressed the big button on Home (what it started: resume / second_chance / path / surprise)',
        'advent_peek' => 'Opened the Advent calendar from the bar on Home',
        'study_open' => 'Opened the Keep Going study page from the card on Home',
        'study_hide' => 'Hid the Keep Going study card on Home',
    ];
    private const DAY_CAP = 2000;   // per learner per day: a page that loops cannot fill the table

    /** @param array $events [[ev, detail], ...] sent in one batch by the page */
    public static function record(int $uid, array $events): int
    {
        if (!$events) return 0;
        $today = (int) Db::val('SELECT COUNT(1) FROM events WHERE user_id = ? AND created_at > ?', [$uid, time() - 86400]);
        $n = 0;
        foreach (array_slice($events, 0, 50) as $e) {
            if ($today + $n >= self::DAY_CAP) break;
            $ev = is_array($e) ? (string) ($e[0] ?? '') : '';
            if (!isset(self::EVENTS[$ev])) continue;
            $detail = is_array($e) && isset($e[1]) ? preg_replace('/[^a-z0-9_\-]/', '', strtolower((string) $e[1])) : '';
            Db::insert('events', ['user_id' => $uid, 'ev' => $ev, 'detail' => $detail !== '' ? substr($detail, 0, 40) : null, 'created_at' => time()]);
            $n++;
        }
        return $n;
    }

    /** Teacher page: how sessions are started and what is used, over the last $days days (students only). */
    public static function summary(int $days): array
    {
        $since = time() - $days * 86400;
        $sources = [];
        foreach (Db::all("SELECT COALESCE(p.source, CASE WHEN p.mode = 'placement' THEN 'placement' WHEN p.state LIKE '%\"comeback\":true%' THEN 'second_chance' WHEN p.state LIKE '%\"smart\":true%' THEN 'surprise' ELSE 'unknown' END) AS src,
                                 COUNT(1) AS n, COUNT(DISTINCT p.user_id) AS people, SUM(p.n) AS answers
                          FROM psessions p JOIN users u ON u.id = p.user_id WHERE u.role = 'student' AND u.is_test = 0 AND p.started_at >= ? GROUP BY src ORDER BY n DESC", [$since]) as $r) {
            $sources[] = ['source' => $r['src'], 'sessions' => (int) $r['n'], 'people' => (int) $r['people'], 'answers' => (int) $r['answers']];
        }
        $events = [];
        foreach (Db::all("SELECT e.ev, e.detail, COUNT(1) AS n, COUNT(DISTINCT e.user_id) AS people FROM events e JOIN users u ON u.id = e.user_id
                          WHERE u.role = 'student' AND u.is_test = 0 AND e.created_at >= ? GROUP BY e.ev, e.detail ORDER BY n DESC LIMIT 200", [$since]) as $r) {
            $events[] = ['ev' => $r['ev'], 'label' => self::EVENTS[$r['ev']] ?? $r['ev'], 'detail' => $r['detail'], 'count' => (int) $r['n'], 'people' => (int) $r['people']];
        }
        $people = [];
        foreach (Db::all("SELECT u.id, u.nickname, COALESCE(p.source, CASE WHEN p.mode = 'placement' THEN 'placement' WHEN p.state LIKE '%\"comeback\":true%' THEN 'second_chance' WHEN p.state LIKE '%\"smart\":true%' THEN 'surprise' ELSE 'unknown' END) AS src, COUNT(1) AS n
                          FROM psessions p JOIN users u ON u.id = p.user_id WHERE u.role = 'student' AND u.is_test = 0 AND p.started_at >= ? GROUP BY u.id, u.nickname, src", [$since]) as $r) {
            $id = (int) $r['id'];
            $people[$id] ??= ['id' => $id, 'nickname' => $r['nickname'], 'sources' => [], 'events' => 0];
            $people[$id]['sources'][$r['src']] = (int) $r['n'];
        }
        foreach (Db::all("SELECT e.user_id, COUNT(1) AS n FROM events e JOIN users u ON u.id = e.user_id WHERE u.role = 'student' AND u.is_test = 0 AND e.created_at >= ? GROUP BY e.user_id", [$since]) as $r) {
            if (isset($people[(int) $r['user_id']])) $people[(int) $r['user_id']]['events'] = (int) $r['n'];
        }
        usort($people, fn($a, $b) => array_sum($b['sources']) <=> array_sum($a['sources']));
        // opened the app but never started a session (teacher, 3 November): when, which pages, where they stopped
        $idle = [];
        foreach (Db::all("SELECT u.id, u.nickname, u.provider, u.created_at FROM users u WHERE u.role = 'student' AND u.is_test = 0 AND u.created_at >= ?
                          AND NOT EXISTS (SELECT 1 FROM psessions p WHERE p.user_id = u.id) ORDER BY u.created_at DESC LIMIT 100", [$since]) as $u) {
            $pages = []; $lastPage = ''; $lastAt = (int) $u['created_at'];
            foreach (Db::all("SELECT detail, ev, created_at FROM events WHERE user_id = ? ORDER BY id", [$u['id']]) as $e) {
                if ($e['ev'] === 'page') { $pages[$e['detail']] = true; $lastPage = (string) $e['detail']; }
                $lastAt = max($lastAt, (int) $e['created_at']);
            }
            $idle[] = ['nickname' => $u['nickname'], 'account' => $u['provider'] === 'guest' ? 'guest' : 'registered', 'joined' => (int) $u['created_at'],
                       'last' => $lastAt, 'pages' => array_keys($pages), 'last_page' => $lastPage];
        }
        // the mini survey (teacher, 12 December): averages and the comments, no names
        $sv = Db::one("SELECT COUNT(1) AS n, SUM(CASE WHEN s.mood IS NULL AND s.grammar IS NULL THEN 1 ELSE 0 END) AS later, AVG(s.mood) AS mood, AVG(s.grammar) AS grammar FROM survey s JOIN users u ON u.id = s.user_id WHERE u.is_test = 0 AND s.created_at >= ?", [$since]) ?: [];
        $survey = ['answers' => (int) ($sv['n'] ?? 0), 'not_now' => (int) ($sv['later'] ?? 0), 'mood' => $sv['mood'] !== null ? round((float) $sv['mood'], 1) : null, 'grammar' => $sv['grammar'] !== null ? round((float) $sv['grammar'], 1) : null,
            'comments' => array_map(fn($r) => ['at' => (int) $r['created_at'], 'mood' => $r['mood'] !== null ? (int) $r['mood'] : null, 'grammar' => $r['grammar'] !== null ? (int) $r['grammar'] : null, 'text' => $r['comment']],
                Db::all("SELECT s.mood, s.grammar, s.comment, s.created_at FROM survey s JOIN users u ON u.id = s.user_id WHERE u.is_test = 0 AND s.created_at >= ? AND s.comment IS NOT NULL ORDER BY s.id DESC LIMIT 50", [$since]))];
        // Advent (teacher, 14 December): how many learners opened each door this year (test accounts left out)
        $advent = [];
        foreach (Db::all("SELECT a.day, COUNT(DISTINCT a.user_id) AS n, SUM(CASE WHEN u.provider = 'guest' THEN 1 ELSE 0 END) AS guests, SUM(CASE WHEN a.via = 'task' THEN 1 ELSE 0 END) AS via_task
                          FROM advent_opens a JOIN users u ON u.id = a.user_id WHERE a.year = ? AND u.is_test = 0 AND u.role = 'student' GROUP BY a.day ORDER BY a.day", [(int) date('Y')]) as $r)
            $advent[] = ['day' => (int) $r['day'], 'learners' => (int) $r['n'], 'guests' => (int) $r['guests'], 'via_task' => (int) $r['via_task']];
        return ['days' => $days, 'sources' => $sources, 'events' => $events, 'people' => array_values($people), 'idle' => $idle, 'survey' => $survey, 'advent' => $advent, 'source_names' => self::SOURCES];
    }

    /** Where a session was started; sessions from before 28 October: placement, Second Chance and Surprise me are known from the saved state. */
    public static function sourceOf(array $p): string
    {
        if (!empty($p['source'])) return $p['source'];
        if ($p['mode'] === 'placement') return 'placement';
        $st = (string) ($p['state'] ?? '');
        if (str_contains($st, '"comeback":true')) return 'second_chance';
        if (str_contains($st, '"smart":true')) return 'surprise';
        return 'unknown';
    }

    /** Every logged action of students, oldest first (for the teacher; the research export has its own pseudonymised file). */
    public static function export(): string
    {
        $fh = fopen('php://temp', 'w+');
        fputcsv($fh, ['time', 'nickname', 'event', 'detail'], ',', '"', '\\');
        foreach (Db::all("SELECT e.created_at, u.nickname, e.ev, e.detail FROM events e JOIN users u ON u.id = e.user_id WHERE u.role = 'student' AND u.is_test = 0 ORDER BY e.id") as $r) {
            $t = (new DateTime('@' . $r['created_at']))->setTimezone(Stats::tz())->format('Y-m-d H:i:s');
            fputcsv($fh, [$t, Stats::csvCell((string) $r['nickname']), $r['ev'], $r['detail'] ?? ''], ',', '"', '\\');
        }
        fputcsv($fh, [], ',', '"', '\\');
        fputcsv($fh, ['session started', 'nickname', 'source', 'mode', 'answers', 'topics (answers)', 'levels'], ',', '"', '\\');
        $mix = [];   // what each session actually asked: topic and level of every answer (teacher, 1 November)
        foreach (Db::all('SELECT psession_id, skill, level, COUNT(1) AS n FROM attempts GROUP BY psession_id, skill, level') as $a) {
            $mix[$a['psession_id']]['t'][$a['skill']] = ($mix[$a['psession_id']]['t'][$a['skill']] ?? 0) + (int) $a['n'];
            $mix[$a['psession_id']]['l'][$a['level']] = true;
        }
        foreach (Db::all("SELECT p.id, p.started_at, u.nickname, p.source, p.mode, p.state, p.n FROM psessions p JOIN users u ON u.id = p.user_id WHERE u.role = 'student' AND u.is_test = 0 ORDER BY p.id") as $r) {
            $t = (new DateTime('@' . $r['started_at']))->setTimezone(Stats::tz())->format('Y-m-d H:i:s');
            $m = $mix[$r['id']] ?? ['t' => [], 'l' => []];
            $tp = implode(' ', array_map(fn($k, $v) => "$k ($v)", array_keys($m['t']), $m['t'])); $lv = array_keys($m['l']); sort($lv);
            fputcsv($fh, [$t, Stats::csvCell((string) $r['nickname']), self::sourceOf($r), $r['mode'], (int) $r['n'], $tp, implode(' ', $lv)], ',', '"', '\\');
        }
        rewind($fh);
        return (string) stream_get_contents($fh);
    }
}
