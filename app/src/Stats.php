<?php
// Activity, streaks, dashboard, leaderboard and the teacher's views.

final class Stats
{
    /** A text cell for a CSV that opens in a spreadsheet: no formula injection. */
    public static function csvCell(string $v): string
    {
        return preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v;
    }

    public static function tz(): DateTimeZone
    {
        return new DateTimeZone(Config::get('timezone', 'Europe/Riga'));
    }

    public static function today(): string
    {
        return (new DateTime('now', self::tz()))->format('Y-m-d');
    }

    public static function dayOffset(int $days): string
    {
        $d = new DateTime('now', self::tz());
        $d->modify(($days >= 0 ? '+' : '') . $days . ' day');
        return $d->format('Y-m-d');
    }

    public static function weekStart(): string
    {
        $d = new DateTime('now', self::tz());
        $d->modify('monday this week');
        return $d->format('Y-m-d');
    }

    public static function addActivity(int $uid, int $seconds, int $answers, int $xp): void
    {
        $day = self::today();
        $row = Db::one('SELECT seconds FROM activity WHERE user_id = ? AND day = ?', [$uid, $day]);
        if ($row) {
            Db::q('UPDATE activity SET seconds = seconds + ?, answers = answers + ?, xp = xp + ? WHERE user_id = ? AND day = ?', [$seconds, $answers, $xp, $uid, $day]);
        } else {
            try {
                Db::insert('activity', ['user_id' => $uid, 'day' => $day, 'seconds' => $seconds, 'answers' => $answers, 'xp' => $xp]);
            } catch (PDOException $e) { // two requests at once: the row now exists
                Db::q('UPDATE activity SET seconds = seconds + ?, answers = answers + ?, xp = xp + ? WHERE user_id = ? AND day = ?', [$seconds, $answers, $xp, $uid, $day]);
            }
        }
    }

    public static function streak(int $uid): array
    {
        $days = array_column(Db::all('SELECT day FROM activity WHERE user_id = ? AND answers > 0 ORDER BY day DESC', [$uid]), 'day');
        if (!$days) return ['current' => 0, 'best' => 0, 'today_done' => false, 'days' => 0];
        $set = array_flip($days);
        $today = self::today();
        $todayDone = isset($set[$today]);
        $cursor = $todayDone ? $today : self::dayOffset(-1);
        $cur = 0;
        while (isset($set[$cursor])) {
            $cur++;
            $d = new DateTime($cursor, self::tz());
            $d->modify('-1 day');
            $cursor = $d->format('Y-m-d');
        }
        $best = 0;
        $run = 0;
        $prev = null;
        foreach (array_reverse($days) as $day) {
            if ($prev !== null) {
                $p = new DateTime($prev, self::tz());
                $p->modify('+1 day');
                $run = ($p->format('Y-m-d') === $day) ? $run + 1 : 1;
            } else {
                $run = 1;
            }
            $best = max($best, $run);
            $prev = $day;
        }
        return ['current' => $cur, 'best' => max($best, $cur), 'today_done' => $todayDone, 'days' => count($days)];   // days: every day with answers, for the top bar (teacher, 15 December)
    }

    private static function skillRows(int $uid): array
    {
        $have = [];
        foreach (Db::all('SELECT skill, theta, n, n_correct, updated_at FROM skill_state WHERE user_id = ?', [$uid]) as $r) $have[$r['skill']] = $r;
        $out = [];
        foreach (Content::liveMeta()['skills'] as $s) {
            $r = $have[$s['id']] ?? null;
            $n = $r ? (int) $r['n'] : 0;
            $out[] = [
                'id' => $s['id'], 'label' => $s['label'], 'area' => $s['area'], 'levels' => $s['levels'],
                'n' => $n, 'correct' => $r ? (int) $r['n_correct'] : 0, 'last' => $r ? (int) $r['updated_at'] : 0,
                'accuracy' => $n ? round(100 * $r['n_correct'] / $n) : null,
                'theta' => $r ? round((float) $r['theta'], 2) : null,
                'level_est' => ($r && $n >= 3) ? Content::levelFromTheta((float) $r['theta'], $s['levels']) : null,
            ];
            // the green line on a topic card (teacher, 3 November): progress toward "learned" at the learner's level in this topic; untouched topics have none
            if ($n > 0) {
                $est = $out[count($out) - 1]['level_est'];
                $lv = $est ? [substr($est, 0, 2) . '.1', substr($est, 0, 2) . '.2'] : null;
                $out[count($out) - 1]['progress'] = Path::mastery($uid, $s['id'], $lv)['progress'];
            }
        }
        return $out;
    }

    private static function bloomRows(int $uid): array
    {
        $out = [];
        foreach (Db::all("SELECT bloom, COUNT(1) AS n, SUM(correct) AS c FROM attempts WHERE user_id = ? AND COALESCE(served_why, '') <> 'fix_same_session' GROUP BY bloom", [$uid]) as $r) {
            $out[(string) $r['bloom']] = ['n' => (int) $r['n'], 'correct' => (int) $r['c']];
        }
        ksort($out);
        return $out;
    }

    /**
     * How many learners are practising: "now" = answered a question in the last 10 minutes, "today" = answered one today (Riga calendar day).
     * Learners and guests, never teachers; only counts, kept for a minute.
     */
    public static function pulse(): array
    {
        $c = json_decode((string) Db::kvGet('pulse'), true);
        $today = self::today();
        if (is_array($c) && $c['day'] === $today && time() - (int) $c['at'] < 60) return ['now' => (int) $c['now'], 'today' => (int) $c['today']];
        $now = (int) Db::val("SELECT COUNT(DISTINCT a.user_id) FROM attempts a JOIN users u ON u.id = a.user_id WHERE u.role = 'student' AND u.is_test = 0 AND a.created_at > ?", [time() - 600]);
        $day = (int) Db::val("SELECT COUNT(DISTINCT a.user_id) FROM activity a JOIN users u ON u.id = a.user_id WHERE u.role = 'student' AND u.is_test = 0 AND a.day = ? AND a.answers > 0", [$today]);
        Db::kvSet('pulse', json_encode(['at' => time(), 'day' => $today, 'now' => $now, 'today' => $day]));
        return ['now' => $now, 'today' => $day];
    }

    /**
     * "My level" from the answers (teacher, 6 November): the ability that best explains the last 60 answers that count as evidence
     * (check / use tasks, the level test included), each weighed by how hard its task is. The level test is only the start: as practice
     * answers come in, its answers drop out of the window. With fewer than 15 practice answers the level test result is shown.
     * @return array{level: string, from: string, n: int}|null
     */
    /** Answers at or above the test level needed before My level may show less than the test (17 December). */
    public const LEVEL_DOWN_N = 10;
    public static function levelNow(int $uid, ?array $placement = null): ?array
    {
        $pts = []; $practice = 0; $at = [];
        foreach (Db::all("SELECT a.item_id, a.level, a.bloom, a.correct, p.mode FROM attempts a LEFT JOIN psessions p ON p.id = a.psession_id WHERE a.user_id = ? AND COALESCE(a.served_why, '') <> 'fix_same_session' ORDER BY a.id DESC LIMIT 200", [$uid]) as $r) {
            $it = Content::item($r['item_id']);
            if (!$it || Content::role($it) === 'learn') continue;
            $pts[] = [Content::difficulty($r['level'], (int) $r['bloom']), (int) $r['correct']];
            if (($r['mode'] ?? '') !== 'placement') { $practice++; $at[] = [(string) $r['level'], (int) $r['correct']]; }
            if (count($pts) >= 60) break;
        }
        $test = $placement['report']['overall_level'] ?? null;
        if ($test !== null && strncmp((string) $test, 'C1', 2) === 0) $test = 'B2.2';   // old tests said C1.1 / C1.2: B2.2 is the top now (U3 A)
        if ($practice < 15) return $test ? ['level' => $test, 'from' => 'test', 'n' => $practice] : (count($pts) >= 10 ? ['level' => Content::levelFromAbility(Engine::fitAbility($pts)), 'from' => 'answers', 'n' => count($pts)] : null);
        $fit = Content::levelFromAbility(Engine::fitAbility($pts));
        // the answers can only show the level of the tasks the app served: practice below the test level says little about the test
        // level itself (17 December, real data: 14 of 21 tested learners were shown a lower level than their test, e.g. B2.2 -> A2.2).
        // Lower than the test only when the learner's answers AT or above the test level are mostly wrong.
        $order = array_keys(Content::BASE);
        if ($test && isset(Content::BASE[$test]) && array_search($fit, $order, true) < array_search($test, $order, true)) {
            $n = 0; $c = 0; $nb = 0; $cb = 0;
            foreach ($at as [$lvl, $ok]) if (isset(Content::BASE[$lvl])) { if (Content::BASE[$lvl] >= Content::BASE[$test]) { $n++; $c += $ok; } else { $nb++; $cb += $ok; } }
            $wrongAtTest = $n >= self::LEVEL_DOWN_N && $c / $n < 0.5;
            $wrongBelow = $nb >= 2 * self::LEVEL_DOWN_N && $cb / $nb < 0.6;   // even the easier tasks are often wrong
            if (!$wrongAtTest && !$wrongBelow) return ['level' => $test, 'from' => 'test', 'n' => count($pts)];
        }
        return ['level' => $fit, 'from' => 'answers', 'n' => count($pts)];
    }

    /** What the welcome-back message needs (teacher, 6 November): the last day with practice before today, yesterday, this week. */
    public static function visit(int $uid, array $week): array
    {
        $today = self::today();
        $last = Db::val('SELECT MAX(day) FROM activity WHERE user_id = ? AND day < ? AND answers > 0', [$uid, $today]);
        $gap = $last ? (int) round((strtotime($today . ' 12:00:00 UTC') - strtotime($last . ' 12:00:00 UTC')) / 86400) : null;
        $y = Db::one('SELECT seconds, answers FROM activity WHERE user_id = ? AND day = ?', [$uid, self::dayOffset(-1)]) ?: ['seconds' => 0, 'answers' => 0];
        $days = 0; $secs = 0;
        foreach ($week as $w) { if ($w['answers'] > 0) $days++; $secs += $w['seconds']; }
        return ['gap' => $gap, 'yesterday' => ['seconds' => (int) $y['seconds'], 'answers' => (int) $y['answers']], 'week_days' => $days, 'week_seconds' => $secs,
            'rhythm' => self::rhythm($uid)];
    }

    /**
     * The learner's practice rhythm before today, for the second line of the welcome-back greeting (teacher, 22 November: the line is
     * about coming back, habit and regularity only). From the practice days of the last 28 days (four 7-day blocks):
     *   new       fewer than 4 practice days ever: too early to speak of a rhythm
     *   daily     16+ practice days (about 4 or more a week)
     *   few       8-15 practice days, in at least 3 of the 4 blocks (about 2-3 a week)
     *   weekly    fewer than 8, but in at least 3 of the 4 blocks (about once a week, regularly)
     *   irregular everything else (bursts and long breaks)
     * Simple, explainable rules; the limits are a first guess, to be checked against the data.
     */
    public static function rhythm(int $uid): string
    {
        $today = self::today();
        $ever = (int) Db::val('SELECT COUNT(1) FROM activity WHERE user_id = ? AND day < ? AND answers > 0', [$uid, $today]);
        if ($ever < 4) return 'new';
        $days = array_column(Db::all('SELECT day FROM activity WHERE user_id = ? AND day < ? AND day >= ? AND answers > 0', [$uid, $today, self::dayOffset(-28)]), 'day');
        $blocks = [];
        foreach ($days as $d) {
            $ago = (int) round((strtotime($today . ' 12:00:00 UTC') - strtotime($d . ' 12:00:00 UTC')) / 86400);   // 1 ... 28
            $blocks[intdiv($ago - 1, 7)] = true;
        }
        $n = count($days); $b = count($blocks);
        if ($n >= 16) return 'daily';
        if ($n >= 8 && $b >= 3) return 'few';
        if ($b >= 3) return 'weekly';
        return 'irregular';
    }

    public static function dashboard(int $uid): array
    {
        $today = self::today();
        $t = Db::one('SELECT seconds, answers, xp FROM activity WHERE user_id = ? AND day = ?', [$uid, $today]) ?: ['seconds' => 0, 'answers' => 0, 'xp' => 0];
        $tot = Db::one('SELECT COALESCE(SUM(seconds),0) AS s, COALESCE(SUM(answers),0) AS a, COALESCE(SUM(xp),0) AS x FROM activity WHERE user_id = ?', [$uid]);
        $acc = Db::one("SELECT COUNT(1) AS n, COALESCE(SUM(correct),0) AS c FROM attempts WHERE user_id = ? AND COALESCE(served_why, '') <> 'fix_same_session'", [$uid]);
        $week = [];
        $rows = [];
        foreach (Db::all('SELECT day, seconds, answers, xp FROM activity WHERE user_id = ? AND day >= ?', [$uid, self::dayOffset(-6)]) as $r) $rows[$r['day']] = $r;
        for ($i = 6; $i >= 0; $i--) {
            $d = self::dayOffset(-$i);
            $week[] = ['day' => $d, 'seconds' => (int) ($rows[$d]['seconds'] ?? 0), 'answers' => (int) ($rows[$d]['answers'] ?? 0), 'xp' => (int) ($rows[$d]['xp'] ?? 0)];
        }
        $placement = null;
        $pr = Db::one("SELECT state, ended_at FROM psessions WHERE user_id = ? AND mode = 'placement' AND ended_at IS NOT NULL ORDER BY id DESC LIMIT 1", [$uid]);
        if ($pr) {
            $st = json_decode($pr['state'], true);
            if (!empty($st['report'])) $placement = ['at' => (int) $pr['ended_at'], 'report' => $st['report']];
        }
        return [
            'today' => ['seconds' => (int) $t['seconds'], 'answers' => (int) $t['answers'], 'xp' => (int) $t['xp']],
            'totals' => ['seconds' => (int) $tot['s'], 'answers' => (int) $tot['a'], 'xp' => (int) $tot['x'],
                'accuracy' => $acc['n'] ? round(100 * $acc['c'] / $acc['n']) : null],
            'streak' => self::streak($uid),
            'week' => $week,
            // start times (unix) of practice sessions in the last 28 days: Home works out the favourite hour in the learner's own time zone (teacher, 12 December)
            'starts' => array_map('intval', array_column(Db::all("SELECT started_at FROM psessions WHERE user_id = ? AND mode <> 'placement' AND started_at >= ? ORDER BY id DESC LIMIT 60", [$uid, time() - 28 * 86400]), 'started_at')),
            'skills' => self::skillRows($uid),
            'bloom' => self::bloomRows($uid),
            'cats' => Content::catCounts(Db::all("SELECT item_id, correct FROM attempts WHERE user_id = ? AND COALESCE(served_why, '') <> 'fix_same_session' ORDER BY id DESC LIMIT 2000", [$uid])),   // three kinds of task for the learner
            'placement' => $placement,
            'level_now' => self::levelNow($uid, $placement),
            'placement_status' => Engine::placementStatus($uid),   // an old test and when the test may be taken again (teacher, 16 November)
            'visit' => self::visit($uid, $week),
            'pulse' => self::pulse(),
            'comeback' => (function () use ($uid) { $m = Mistakes::scan($uid); return ['open' => count($m['open']), 'fixed' => $m['fixed'], 'review' => min(2, count(Mistakes::reviewDue($uid, $m)))]; })(),
        ];
    }

    /** The expected answer of a task, in one line (teacher's view of a wrong answer). */
    public static function answerKey(array $it): string
    {
        switch ($it['kind']) {
            case 'mcq': return (string) $it['correct'];
            case 'gap': return implode(' … ', array_map(fn($a) => (string) $a[0], $it['answers']));
            case 'text': return (string) ($it['answers'][0][0] ?? '');
            case 'order': return (string) $it['sentence'];
            case 'match': return implode(' | ', array_map(fn($p) => $p[0] . ' → ' . $p[1], $it['pairs']));
            case 'write': return (string) ($it['model'] ?? '');
        }
        return '';
    }

    /**
     * The activity wall (teacher, 19 December: "who is still practising", not "who is best"). It replaces the XP ranking:
     * no places, no points (XP stays in the database for the study). An active day = at least one answered task (Riga date);
     * opening the app, a rule card or the bell alone does not count. Weekly view: everyone with an answer in the last 7 days,
     * newest first, each with at most two titles; all time: everyone who ever answered, with a 5+/10+/25+/50+ days milestone.
     */
    /** The activity wall starts on 1 January 2027 (teacher, 19 December: say it first, let the autumn season end); until then the old XP board. */
    public static function wallOn(): bool
    {
        return self::today() >= (string) Config::get('wall_from', '2027-01-01');
    }

    public static function leaderboard(int $uid, string $period): array
    {
        if (!self::wallOn()) return self::oldLeaderboard($uid, $period);
        self::seasonAwards();
        $where = "u.show_on_board = 1 AND u.role = 'student' AND u.is_test = 0 AND u.provider <> 'guest' AND u.board_hidden = 0" . Research::leaderboardClause();
        $people = [];
        foreach (Db::all("SELECT u.id, u.nickname, u.avatar, u.mood, u.wall_title FROM users u WHERE $where") as $r) $people[(int) $r['id']] = $r;
        $days = [];   // user => answer days, oldest first
        foreach (Db::all('SELECT user_id, day FROM activity WHERE answers > 0 ORDER BY day') as $r) $days[(int) $r['user_id']][] = $r['day'];
        $last = [];
        foreach (Db::all('SELECT user_id, MAX(created_at) AS t FROM attempts GROUP BY user_id') as $r) $last[(int) $r['user_id']] = (int) $r['t'];
        $today = self::today();
        $from = self::dayOffset(-(self::WALL_DAYS - 1));
        $ago = function (int $id) use ($last, $days, $today): int {
            $d = isset($last[$id]) ? (new DateTime('@' . $last[$id]))->setTimezone(self::tz())->format('Y-m-d') : (isset($days[$id]) ? end($days[$id]) : $today);
            return max(0, (int) (new DateTime($today, self::tz()))->diff(new DateTime($d, self::tz()))->days);
        };
        $inWindow = fn(int $id) => count(array_filter($days[$id] ?? [], fn($d) => $d >= $from));
        $ids = array_values(array_filter(array_keys($people), fn($id) => $period === 'week' ? $inWindow($id) > 0 : !empty($days[$id])));
        usort($ids, fn($a, $b) => ($last[$b] ?? 0) <=> ($last[$a] ?? 0) ?: strcmp((string) $people[$a]['nickname'], (string) $people[$b]['nickname']));
        if ($period !== 'week') $ids = array_slice($ids, 0, 200);
        $eligible = $period === 'week' ? self::wallEligible(array_values(array_unique(array_merge($ids, [$uid]))), $days, $from) : [];
        $title = function (int $id, ?string $stored) use (&$eligible): string {   // the title chosen after the last practice, while it is still true
            $e = $eligible[$id] ?? [];
            return ($stored && in_array($stored, $e, true)) ? $stored : ($e[0] ?? 'team_player');
        };
        // ⚡ most points per minute (10+ minutes) and ⏳ most time, last 7 days: one person each, no numbers shown (teacher, 19 December)
        $fast = $patient = null;
        if ($period === 'week' && $ids) {
            $best = $most = 0;
            foreach (Db::all('SELECT user_id, SUM(seconds) AS s, SUM(xp) AS x FROM activity WHERE day >= ? AND user_id IN (' . implode(',', array_map('intval', $ids)) . ') GROUP BY user_id', [$from]) as $r) {
                $sec = (int) $r['s'];
                if ($sec > $most) { $most = $sec; $patient = (int) $r['user_id']; }
                if ($sec >= 600 && (int) $r['x'] / $sec > $best) { $best = (int) $r['x'] / $sec; $fast = (int) $r['user_id']; }
            }
        }
        if ($fast) self::award($fast, 'supersonic');
        if ($patient) self::award($patient, 'patient');
        $rows = [];
        foreach ($ids as $id) {
            $p = $people[$id];
            $row = ['nickname' => $p['nickname'], 'avatar' => Auth::effectiveAvatar($p['avatar'], $id), 'mood' => Auth::validMood($p['mood'] ?? null), 'me' => $id === $uid, 'ago' => $ago($id)];
            if ($period === 'week') { $row['title'] = $title($id, $p['wall_title'] ?? null); $row['fast'] = $id === $fast; $row['patient'] = $id === $patient; }
            else { $n = count($days[$id]); $row['milestone'] = $n >= 50 ? 50 : ($n >= 25 ? 25 : ($n >= 10 ? 10 : ($n >= 5 ? 5 : 0))); }
            $rows[] = $row;
        }
        $u = Db::one('SELECT show_on_board, role, provider, wall_title FROM users WHERE id = ?', [$uid]);
        $mine = $inWindow($uid);
        return [
            'mode' => 'wall', 'period' => $period, 'rows' => $rows,
            'awards' => array_column(Db::all("SELECT badge FROM badges WHERE user_id = ? AND badge LIKE 'autumn26_%'", [$uid]), 'badge'),   // the autumn season awards, for the one-time note
            'me' => ['days7' => $mine, 'title' => ($mine && $period === 'week') ? $title($uid, $u['wall_title'] ?? null) : null, 'total_days' => count($days[$uid] ?? [])],   // the learner's own numbers: only they see them
            'together' => self::together(),
            'hidden' => $u && (!(int) $u['show_on_board'] || $u['role'] !== 'student'),
            'guest' => $u && $u['provider'] === 'guest',
            'week_start' => self::weekStart(),
        ];
    }

    /** The old XP leaderboard (places, points, medals): shown until the wall starts. */
    private static function oldLeaderboard(int $uid, string $period): array
    {
        $where = "u.show_on_board = 1 AND u.role = 'student' AND u.is_test = 0 AND u.provider <> 'guest' AND u.board_hidden = 0" . Research::leaderboardClause();
        $p = [];
        if ($period === 'week') {
            $where .= ' AND a.day >= ?';
            $p[] = self::weekStart();
        }
        $rows = Db::all("SELECT u.id, u.nickname, u.avatar, u.mood, SUM(a.xp) AS pts, SUM(a.seconds) AS secs
                         FROM activity a JOIN users u ON u.id = a.user_id
                         WHERE $where GROUP BY u.id, u.nickname, u.avatar, u.mood HAVING SUM(a.xp) > 0
                         ORDER BY pts DESC, u.nickname ASC" . ($period === 'week' ? ' LIMIT 50' : ''), $p);   // all time: everyone with at least 1 XP (teacher, 12 December)
        // titles show on the old board too until the wall starts (teacher, 19 December): the stored one, for those who practised in the last 7 days
        $recent = [];
        foreach (Db::all('SELECT a.user_id, u.wall_title FROM activity a JOIN users u ON u.id = a.user_id WHERE a.answers > 0 AND a.day >= ? GROUP BY a.user_id, u.wall_title', [self::dayOffset(-(self::WALL_DAYS - 1))]) as $t) $recent[(int) $t['user_id']] = $t['wall_title'] ?: 'team_player';
        $out = [];
        $me = null;
        foreach ($rows as $i => $r) {
            $row = ['title' => $recent[(int) $r['id']] ?? null, 'rank' => $i + 1, 'nickname' => $r['nickname'], 'avatar' => Auth::effectiveAvatar($r['avatar'], (int) $r['id']), 'xp' => (int) $r['pts'], 'minutes' => (int) round($r['secs'] / 60), 'mood' => Auth::validMood($r['mood'] ?? null), 'me' => (int) $r['id'] === $uid];
            if ($row['me']) $me = $row;
            if ($i < 20 || $period !== 'week') $out[] = $row;
        }
        $u = Db::one('SELECT show_on_board, role, provider FROM users WHERE id = ?', [$uid]);
        return [
            'mode' => 'old', 'period' => $period, 'rows' => $out, 'me' => $me,
            'hidden' => $u && (!(int) $u['show_on_board'] || $u['role'] !== 'student'),
            'guest' => $u && $u['provider'] === 'guest',
            'week_start' => self::weekStart(),
        ];
    }

    public const WALL_DAYS = 7;

    /** What all learners did together (top of the wall): numbers that only grow, and this calendar week so far. A rise is shown only when there is one (teacher, 19 December). */
    public static function together(): array
    {
        $stu = "u.role = 'student' AND u.is_test = 0";
        $all = Db::one("SELECT COUNT(DISTINCT a.user_id) AS p, COUNT(1) AS n FROM attempts a JOIN users u ON u.id = a.user_id WHERE $stu");
        // a mistake fixed: a sentence the learner once got wrong and later got right
        $fixed = (int) Db::val("SELECT COUNT(1) FROM (SELECT a.user_id, a.item_id FROM attempts a JOIN users u ON u.id = a.user_id WHERE $stu GROUP BY a.user_id, a.item_id
                                HAVING MIN(CASE WHEN a.correct = 0 THEN a.id END) < MAX(CASE WHEN a.correct = 1 THEN a.id END)) t");
        $week = fn(string $a, string $b) => Db::one("SELECT COUNT(DISTINCT a.user_id) AS p, COUNT(1) AS d FROM activity a JOIN users u ON u.id = a.user_id WHERE $stu AND a.answers > 0 AND a.day >= ? AND a.day <= ?", [$a, $b]);
        $ws = self::weekStart();
        $now = $week($ws, self::today());
        $lws = (new DateTime($ws, self::tz()))->modify('-7 day');
        $sameDays = (clone $lws)->modify('+' . ((int) (new DateTime('now', self::tz()))->format('N') - 1) . ' day');
        $before = $week($lws->format('Y-m-d'), $sameDays->format('Y-m-d'));
        return ['learners' => (int) $all['p'], 'tasks' => (int) $all['n'], 'fixed' => $fixed,
            'week_people' => (int) $now['p'], 'week_days' => (int) $now['d'], 'week_up' => (int) $now['d'] > (int) $before['d']];
    }

    /** One more week with this badge (teacher, 19 December): the count grows at most once a calendar week, so Steady learner x12 = 12 weeks. */
    public static function award(int $uid, string $badge): void
    {
        $week = self::weekStart();
        $r = Db::one('SELECT last_day FROM badges WHERE user_id = ? AND badge = ?', [$uid, $badge]);
        if ($r) { if ($r['last_day'] < $week) Db::q('UPDATE badges SET n = n + 1, last_day = ? WHERE user_id = ? AND badge = ?', [$week, $uid, $badge]); return; }
        try { Db::insert('badges', ['user_id' => $uid, 'badge' => $badge, 'n' => 1, 'first_at' => time(), 'last_day' => $week]); }
        catch (PDOException $e) { /* two requests at once: the row is there */ }
    }

    /** The learner's collection for the Profile (only they see it). */
    public static function badges(int $uid): array
    {
        if (self::wallOn()) self::seasonAwards();
        return array_map(fn($r) => ['badge' => $r['badge'], 'n' => (int) $r['n'], 'first_at' => (int) $r['first_at']],
            Db::all('SELECT badge, n, first_at FROM badges WHERE user_id = ? ORDER BY first_at', [$uid]));
    }

    public const SEASON_END = '2026-12-31';

    /**
     * Once, when the wall starts: the autumn 2026 season awards (teacher, 19 December). The XP top 3 get gold, silver and bronze;
     * then every category goes to the best learner who has no category award yet, so almost everyone gets one of their own;
     * everyone else who practised gets "Thank you!". Registered learners only (a guest is not a person we can follow).
     */
    public static function seasonAwards(): void
    {
        if (Db::kvGet('season_awards_autumn26') !== null) return;
        Db::kvSet('season_awards_autumn26', (string) time());
        $end = self::SEASON_END;
        $endTs = (new DateTime($end . ' 23:59:59', self::tz()))->getTimestamp();
        $ppl = [];
        foreach (Db::all("SELECT id, created_at FROM users WHERE role = 'student' AND is_test = 0 AND provider <> 'guest'") as $u) $ppl[(int) $u['id']] = (int) $u['created_at'];
        $st = [];   // per learner: xp, secs, days[], ...
        foreach (Db::all('SELECT user_id, day, seconds, answers, xp FROM activity WHERE day <= ? ORDER BY day', [$end]) as $r) {
            $id = (int) $r['user_id']; if (!isset($ppl[$id])) continue;
            $st[$id]['xp'] = ($st[$id]['xp'] ?? 0) + (int) $r['xp'];
            $st[$id]['secs'] = ($st[$id]['secs'] ?? 0) + (int) $r['seconds'];
            if ((int) $r['answers'] > 0) $st[$id]['days'][] = $r['day'];
        }
        $st = array_filter($st, fn($x) => !empty($x['days']));
        if (!$st) return;
        $in = implode(',', array_keys($st));
        $one = fn(string $sql, array $p = []) => array_column(Db::all($sql, $p), 'v', 'user_id');
        $ans = []; $right = []; $topics = []; $morning = [];
        foreach (Db::all("SELECT user_id, COUNT(1) AS n, SUM(correct) AS c, COUNT(DISTINCT skill) AS k FROM attempts WHERE user_id IN ($in) AND created_at <= ? GROUP BY user_id", [$endTs]) as $r) { $ans[(int) $r['user_id']] = (int) $r['n']; $right[(int) $r['user_id']] = (int) $r['c']; $topics[(int) $r['user_id']] = (int) $r['k']; }
        foreach (Db::all("SELECT user_id, created_at FROM attempts WHERE user_id IN ($in) AND created_at <= ?", [$endTs]) as $r) {
            $dt = (new DateTime('@' . $r['created_at']))->setTimezone(self::tz()); $hr = (int) $dt->format('G');
            if ($hr >= 5 && $hr < 12) $morning[(int) $r['user_id']][$dt->format('Y-m-d')] = true;
        }
        $fixed = $one("SELECT user_id, COUNT(1) AS v FROM (SELECT user_id, item_id FROM attempts WHERE user_id IN ($in) AND created_at <= $endTs GROUP BY user_id, item_id
                       HAVING MIN(CASE WHEN correct = 0 THEN id END) < MAX(CASE WHEN correct = 1 THEN id END)) t GROUP BY user_id");
        $advent = $one("SELECT user_id, COUNT(1) AS v FROM advent_opens WHERE user_id IN ($in) AND year = 2026 GROUP BY user_id");
        $helper = $one("SELECT user_id, COUNT(1) AS v FROM reports WHERE user_id IN ($in) AND created_at <= ? GROUP BY user_id", [$endTs]);
        $streak = function (array $days): int { $best = $run = 0; $prev = null;
            foreach ($days as $d) { $run = ($prev && (new DateTime($prev))->modify('+1 day')->format('Y-m-d') === $d) ? $run + 1 : 1; $best = max($best, $run); $prev = $d; } return $best; };
        $score = [
            'days' => fn($id) => count($st[$id]['days']),
            'patient' => fn($id) => $st[$id]['secs'],
            'fast' => fn($id) => $st[$id]['secs'] >= 3600 ? $st[$id]['xp'] / $st[$id]['secs'] : 0,
            'fixer' => fn($id) => (int) ($fixed[$id] ?? 0),
            'explorer' => fn($id) => $topics[$id] ?? 0,
            'sharp' => fn($id) => ($ans[$id] ?? 0) >= 200 ? $right[$id] / $ans[$id] : 0,
            'streak' => fn($id) => $streak($st[$id]['days']),
            'advent' => fn($id) => (int) ($advent[$id] ?? 0),
            'helper' => fn($id) => (int) ($helper[$id] ?? 0),
            'morning' => fn($id) => count($morning[$id] ?? []),
            'rising' => fn($id) => ($ppl[$id] >= (new DateTime('2026-12-01', self::tz()))->getTimestamp()) ? count($st[$id]['days']) : 0,
        ];
        $give = fn(int $id, string $b) => Db::insert('badges', ['user_id' => $id, 'badge' => 'autumn26_' . $b, 'n' => 1, 'first_at' => time(), 'last_day' => $end]);
        $ids = array_keys($st);
        $byXp = $ids; usort($byXp, fn($a, $b) => $st[$b]['xp'] <=> $st[$a]['xp']);
        $done = [];   // a medal is already that person's own award, so categories go to others
        foreach (array_slice(array_filter($byXp, fn($id) => $st[$id]['xp'] > 0), 0, 3) as $i => $id) { $give($id, ['gold', 'silver', 'bronze'][$i]); $done[$id] = true; }
        foreach ($score as $cat => $f) {
            $best = null; $bv = 0;
            foreach ($ids as $id) { if (isset($done[$id])) continue; $v = $f($id); if ($v > $bv) { $bv = $v; $best = $id; } }
            if ($best !== null) { $give($best, $cat); $done[$best] = true; }
        }
        foreach ($ids as $id) if (!isset($done[$id])) $give($id, 'thanks');
    }

    /**
     * After every finished practice the learner gets ONE title for the wall (teacher, 19 December): it may stay the same or change
     * to another title they have earned, so different efforts are noticed over the week.
     */
    public static function pickWallTitle(int $uid): string
    {
        $days = [$uid => array_column(Db::all('SELECT day FROM activity WHERE user_id = ? AND answers > 0 ORDER BY day', [$uid]), 'day')];
        $e = self::wallEligible([$uid], $days, self::dayOffset(-(self::WALL_DAYS - 1)))[$uid] ?? [];
        foreach ($e ?: ['team_player'] as $b) self::award($uid, $b);   // every title earned goes into the collection
        $cur = Db::val('SELECT wall_title FROM users WHERE id = ?', [$uid]);
        if (!$e) $new = 'team_player';
        elseif (in_array($cur, $e, true) && (count($e) === 1 || random_int(0, 1) === 0)) $new = $cur;
        else { $other = array_values(array_diff($e, [$cur])); $new = $other[random_int(0, count($other) - 1)]; }
        if ($new !== $cur) Db::update('users', ['wall_title' => $new], 'id = ?', [$uid]);
        return $new;
    }

    /**
     * The titles a learner has earned in the last 7 days, rarest first, then how often (Habit hero 6-7 days, Steady learner 3-5)
     * (teacher, 19 December: every active learner gets recognition, nouns, plain A2 English). Empty = only "Team player".
     * The texts are in the app (assets/app.js WALL_TITLES).
     * @param int[] $ids @param array<int,string[]> $days answer days per learner
     * @return array<int,string[]>
     */
    public static function wallEligible(array $ids, array $days, string $from): array
    {
        if (!$ids) return [];
        $fromTs = (new DateTime($from, self::tz()))->getTimestamp();
        $in = implode(',', array_map('intval', $ids));
        $att = [];
        foreach (Db::all("SELECT id, user_id, item_id, skill, correct, created_at FROM attempts WHERE user_id IN ($in) AND created_at >= ? ORDER BY id", [$fromTs]) as $r) $att[(int) $r['user_id']][] = $r;
        $oldSkills = [];
        foreach (Db::all("SELECT DISTINCT user_id, skill FROM attempts WHERE user_id IN ($in) AND created_at < ?", [$fromTs]) as $r) $oldSkills[(int) $r['user_id']][$r['skill']] = true;
        $firstWrong = [];
        foreach (Db::all("SELECT user_id, item_id, MIN(id) AS w FROM attempts WHERE user_id IN ($in) AND correct = 0 GROUP BY user_id, item_id") as $r) $firstWrong[(int) $r['user_id']][$r['item_id']] = (int) $r['w'];
        $set = fn(string $sql) => array_flip(array_map('intval', array_column(Db::all($sql, [$fromTs]), 'user_id')));
        $helper = $set("SELECT DISTINCT user_id FROM reports WHERE user_id IN ($in) AND created_at >= ?");
        $second = $set("SELECT DISTINCT user_id FROM psessions WHERE user_id IN ($in) AND mode = 'comeback' AND ended_at IS NOT NULL AND ended_at >= ?");
        $md = (new DateTime('now', self::tz()))->format('m-d');
        $advent = ($md >= '12-01' && $md <= '12-24') ? $set("SELECT DISTINCT user_id FROM events WHERE user_id IN ($in) AND ev = 'advent' AND created_at >= ?") : [];
        $cards = [];
        foreach (Db::all("SELECT user_id, created_at FROM events WHERE user_id IN ($in) AND ev = 'rule_card' AND created_at >= ?", [$fromTs]) as $r) $cards[(int) $r['user_id']][] = (int) $r['created_at'];
        $out = [];
        foreach ($ids as $id) {
            $a = $att[$id] ?? [];
            if (!$a) continue;
            $all = $days[$id] ?? [];
            $win = array_values(array_filter($all, fn($d) => $d >= $from));
            $prev = array_values(array_filter($all, fn($d) => $d < $from));
            $t = [];
            if (isset($helper[$id])) $t[] = 'helper';
            if ($prev && $win && (new DateTime(end($prev)))->diff(new DateTime($win[0]))->days >= 7) $t[] = 'comeback';
            if (!$prev) $t[] = 'newcomer';
            if (isset($second[$id])) $t[] = 'second_chance';
            $run = $best = 0; $fixed = []; $skills = []; $parts = [];
            foreach ($a as $r) {
                $run = (int) $r['correct'] ? $run + 1 : 0; $best = max($best, $run);
                if ((int) $r['correct'] && isset($firstWrong[$id][$r['item_id']]) && $firstWrong[$id][$r['item_id']] < (int) $r['id']) $fixed[$r['item_id']] = true;
                $skills[$r['skill']] = ($skills[$r['skill']] ?? 0) + 1;
                $dt = (new DateTime('@' . $r['created_at']))->setTimezone(self::tz());
                $hr = (int) $dt->format('G');
                $part = $hr >= 5 && $hr < 12 ? 'morning' : ($hr >= 12 && $hr < 17 ? 'afternoon' : ($hr >= 17 && $hr < 23 ? 'evening' : null));
                if ($part) $parts[$part][$dt->format('Y-m-d')] = true;
            }
            if ($best >= 10) $t[] = 'perfect_ten';
            if (count($fixed) >= 3) $t[] = 'fixer';
            if ($prev && array_diff_key($skills, $oldSkills[$id] ?? [])) $t[] = 'explorer';
            $readThenDid = false;
            foreach ($cards[$id] ?? [] as $ct) foreach ($a as $r) if ((int) $r['created_at'] > $ct && (int) $r['created_at'] - $ct < 3600) { $readThenDid = true; break 2; }
            if ($readThenDid) $t[] = 'rule_reader';
            if (max($skills) >= 20) $t[] = 'topic_fan';
            $bestPart = null; $bestN = 2;   // the same part of the day on 3 or more days: a habit cue (teacher, 19 December)
            foreach (['morning', 'afternoon', 'evening'] as $pp) if (count($parts[$pp] ?? []) > $bestN) { $bestN = count($parts[$pp]); $bestPart = $pp; }
            if ($bestPart) $t[] = $bestPart;
            if (isset($advent[$id])) $t[] = 'door_opener';
            if (count($skills) >= 3) $t[] = 'mixer';
            $n = count($win);
            if ($n >= 6) $t[] = 'habit_hero'; elseif ($n >= 3) $t[] = 'steady';
            $out[$id] = $t;
        }
        return $out;
    }

    // ───────── teacher ─────────

    /** Which learners belong to this teacher: enrolled in their Tutor courses ('course') or added by hand ('added'). */
    private static function mineMap(int $teacherId): array
    {
        $t = $teacherId ? Db::one('SELECT provider, external_id FROM users WHERE id = ?', [$teacherId]) : null;
        $roster = ($t && $t['provider'] === 'wp') ? Wp::roster((int) $t['external_id']) : null;
        $manual = [];
        foreach (Db::all('SELECT student_id FROM teacher_mine WHERE teacher_id = ?', [$teacherId]) as $r) $manual[(int) $r['student_id']] = true;
        return [$roster === null ? null : array_flip($roster), $manual];
    }

    private static function mineState(array $map, array $u): ?string
    {
        if (isset($map[1][(int) $u['id']])) return 'added';
        if ($u['provider'] === 'wp' && $map[0] !== null && isset($map[0][(int) $u['external_id']])) return 'course';
        return null;
    }

    /** $courseOnly (teacher, 14 December): a teacher who is not the admin sees only the learners in their own englishfever.com courses. */
    public static function teacherStudents(int $teacherId = 0, bool $courseOnly = false): array
    {
        $users = Db::all("SELECT id, provider, external_id, nickname, avatar, full_name, created_at, last_seen FROM users WHERE role = 'student' ORDER BY nickname");
        $map = self::mineMap($teacherId);
        $act = [];
        $weekStart = self::weekStart();
        foreach (Db::all('SELECT user_id, SUM(seconds) AS s, SUM(answers) AS a, SUM(xp) AS x FROM activity GROUP BY user_id') as $r) $act[$r['user_id']] = $r;
        $wk = [];
        foreach (Db::all('SELECT user_id, SUM(seconds) AS s, SUM(answers) AS a FROM activity WHERE day >= ? GROUP BY user_id', [$weekStart]) as $r) $wk[$r['user_id']] = $r;
        $acc = [];
        foreach (Db::all('SELECT user_id, COUNT(1) AS n, SUM(correct) AS c FROM attempts GROUP BY user_id') as $r) $acc[$r['user_id']] = $r;
        $th = [];
        foreach (Db::all('SELECT user_id, SUM(theta * n) AS tn, SUM(n) AS n FROM skill_state GROUP BY user_id') as $r) $th[$r['user_id']] = $r;
        $pl = [];   // the latest placement result of each learner, with its date
        foreach (Db::all("SELECT user_id, state, ended_at FROM psessions WHERE mode = 'placement' AND ended_at IS NOT NULL ORDER BY id") as $r) {
            $lv = json_decode((string) $r['state'], true)['report']['overall_level'] ?? null;
            if ($lv) $pl[$r['user_id']] = ['level' => $lv, 'at' => (int) $r['ended_at']];
        }
        $out = [];
        foreach ($users as $u) {
            $id = $u['id'];
            if ($courseOnly && self::mineState($map, $u) !== 'course') continue;
            $level = null;
            if (!empty($th[$id]) && $th[$id]['n'] >= 5) $level = Content::levelFromTheta($th[$id]['tn'] / $th[$id]['n']);
            $out[] = [
                'id' => (int) $id, 'nickname' => $u['nickname'], 'avatar' => Auth::effectiveAvatar($u['avatar'], (int) $u['id']), 'full_name' => $u['full_name'], 'provider' => $u['provider'],
                'joined' => (int) $u['created_at'], 'last_seen' => (int) $u['last_seen'],
                'week_minutes' => (int) round(($wk[$id]['s'] ?? 0) / 60), 'week_answers' => (int) ($wk[$id]['a'] ?? 0),
                'total_minutes' => (int) round(($act[$id]['s'] ?? 0) / 60), 'total_answers' => (int) ($act[$id]['a'] ?? 0),
                'xp' => (int) ($act[$id]['x'] ?? 0),
                'accuracy' => !empty($acc[$id]['n']) ? round(100 * $acc[$id]['c'] / $acc[$id]['n']) : null,
                'streak' => self::streak((int) $id)['current'],
                'level_est' => $level,
                'placement_level' => $pl[$id]['level'] ?? null, 'placement_at' => $pl[$id]['at'] ?? null,
                'mine' => self::mineState($map, $u),
            ];
        }
        return ['students' => $out, 'roster_ok' => $map[0] !== null];
    }

    public static function teacherStudent(int $id, int $teacherId = 0, bool $courseOnly = false): array
    {
        $u = Db::one("SELECT id, provider, external_id, nickname, avatar, full_name, created_at, last_seen, show_on_board, board_hidden, is_test FROM users WHERE id = ? AND role = 'student'", [$id]);
        if (!$u) throw new ApiError('Student not found.', 404);
        if ($courseOnly && self::mineState(self::mineMap($teacherId), $u) !== 'course') throw new ApiError('Not in your courses.', 403);
        $dash = self::dashboard($id);
        $days = [];
        $rows = [];
        foreach (Db::all('SELECT day, seconds, answers, xp FROM activity WHERE user_id = ? AND day >= ?', [$id, self::dayOffset(-29)]) as $r) $rows[$r['day']] = $r;
        for ($i = 29; $i >= 0; $i--) {
            $d = self::dayOffset(-$i);
            $days[] = ['day' => $d, 'minutes' => (int) round(($rows[$d]['seconds'] ?? 0) / 60), 'answers' => (int) ($rows[$d]['answers'] ?? 0)];
        }
        $recent = [];
        foreach (Db::all('SELECT item_id, skill, level, bloom, correct, answer, note, time_ms, created_at FROM attempts WHERE user_id = ? ORDER BY id DESC LIMIT 60', [$id]) as $r) {
            $it = Content::item($r['item_id']);
            $recent[] = [
                'at' => (int) $r['created_at'], 'skill' => $r['skill'], 'level' => $r['level'], 'bloom' => (int) $r['bloom'],
                'correct' => (bool) $r['correct'], 'answer' => $r['answer'], 'seconds' => (int) round($r['time_ms'] / 1000),
                'q' => $it['q'] ?? $r['item_id'], 'id' => $r['item_id'],
                'key' => !$r['correct'] && $it ? self::answerKey($it) : null,   // teachers only: what was expected
                'note' => $r['note'] ?? null,   // accepted with a spelling (or apostrophe, capital) tip
            ];
        }
        $sessions = [];
        foreach (Db::all('SELECT id, mode, level, n, n_correct, xp, started_at, ended_at FROM psessions WHERE user_id = ? AND n > 0 AND state NOT LIKE \'%"discarded":true%\' ORDER BY id DESC LIMIT 20', [$id]) as $r) {
            $sessions[] = ['mode' => $r['mode'], 'level' => $r['level'], 'n' => (int) $r['n'], 'correct' => (int) $r['n_correct'], 'xp' => (int) $r['xp'], 'at' => (int) $r['started_at']];
        }
        return [
            'user' => ['id' => (int) $u['id'], 'nickname' => $u['nickname'], 'avatar' => Auth::effectiveAvatar($u['avatar'], (int) $u['id']), 'full_name' => $u['full_name'], 'provider' => $u['provider'],
                'joined' => (int) $u['created_at'], 'last_seen' => (int) $u['last_seen'], 'board_hidden' => (bool) $u['board_hidden'],
                'mine' => self::mineState(self::mineMap($teacherId), $u)],
            'dashboard' => $dash, 'days' => $days, 'recent' => $recent, 'sessions' => $sessions,
        ];
    }

    /** @param string $view all | registered | mine (what the teacher has selected in the list) */
    public static function exportAttempts(string $view = 'all', int $teacherId = 0): string
    {
        $only = null;
        if ($view === 'registered' || $view === 'mine' || $view === 'course') {
            $only = [];
            foreach (self::teacherStudents($teacherId, $view === 'course')['students'] as $s) {
                if ($view === 'course' || ($view === 'mine' ? $s['mine'] !== null : $s['provider'] !== 'guest')) $only[$s['id']] = true;
            }
        }
        $fh = fopen('php://temp', 'w+');
        fputcsv($fh, ['time', 'nickname', 'name', 'account', 'skill', 'level', 'bloom', 'correct', 'answer', 'seconds', 'item', 'exposure', 'served_why', 'source', 'lang', 'feedback_seconds', 'app_version', 'test_account'], ',', '"', '\\');
        $users = [];
        foreach (Db::all('SELECT id, nickname, full_name, provider, is_test FROM users') as $u) $users[$u['id']] = $u;
        $src = array_column(Db::all('SELECT id, source FROM psessions'), 'source', 'id');
        foreach (Db::all('SELECT * FROM attempts ORDER BY id') as $a) {
            if ($only !== null && !isset($only[(int) $a['user_id']])) continue;
            $u = $users[$a['user_id']] ?? ['nickname' => '?', 'full_name' => '', 'provider' => '?'];
            $cell = fn($v) => preg_match('/^[=+\-@]/', (string) $v) ? "'" . $v : $v; // stop spreadsheet formula injection
            fputcsv($fh, [
                (new DateTime('@' . $a['created_at']))->setTimezone(self::tz())->format('Y-m-d H:i:s'),
                $cell($u['nickname']), $cell($u['full_name']), $u['provider'] === 'guest' ? 'guest' : 'registered', $a['skill'], $a['level'], $a['bloom'], $a['correct'],
                $cell($a['answer']), round($a['time_ms'] / 1000), $a['item_id'],
                $a['exposure'] ?? '', $a['served_why'] ?? '', $src[$a['psession_id']] ?? '', $a['lang'] ?? '', $a['fb_ms'] === null ? '' : round($a['fb_ms'] / 1000, 1), $a['app_ver'] ?? '', (int) ($u['is_test'] ?? 0),
            ], ',', '"', '\\');
        }
        rewind($fh);
        return stream_get_contents($fh);
    }
}
