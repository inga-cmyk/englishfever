<?php
// Advent calendar and the tip of the day (teacher, 29 November; content/advent.php, content/tips.php).
//
// 1-24 December: every door (today's or a missed one) opens with its own practice of 10 questions, 7 or more right (teacher, 1 December; before: 1 answer). A missed door is never lost: it opens later with one extra practice
// of 10 questions with at least 7 right (teacher, 1 December; before: 5 more answers that day).
// Other practice counts too (teacher, 2 December: Second Chance did not open the door): answers in any other practice are counted
// in blocks of 10, across sessions; a block with 7 or more right unlocks the next locked door, today's first, then the earliest missed one.
// A practice only unlocks a door; the learner opens it in the calendar (teacher, 2 December).
// The calendar shows from 1 to 24 December only; a missed door can be opened up to 24 December.
// A door with an avatar unlocks that winter avatar for good. Opening is logged in events (Usage: 'advent').
final class Advent
{
    public const TASK_LEN = 10;   // or open a missed door with one extra practice of 10 questions (teacher, 1 December)
    public const TASK_PASS = 7;   // ... with at least 7 of the 10 right (teacher, 1 December)
    // the avatar doors (teacher, 6 December): every 4 days from St Nicholas' Day; each learner gets the five winter avatars in their own random order
    public const AVATAR_DAYS = [6, 9, 13, 18, 22];   // an avatar door has the avatar or a Christmas custom, never a task (teacher, 6 December)
    public const AVATAR_POOL = ['reindeer', 'gingerbread', 'gnome', 'penguin', 'goldstar'];
    // the doors as they were before 6 December: an opening saved without an avatar keeps the avatar it gave then
    private const LEGACY_AVATARS = [1 => 'snowman', 6 => 'reindeer', 12 => 'gingerbread', 18 => 'penguin', 22 => 'gnome', 24 => 'goldstar'];
    private const AVATAR_NAMES = ['reindeer' => ['reindeer', 'ziemeļbriedis'], 'gingerbread' => ['gingerbread man', 'piparkūku vīriņš'],
        'gnome' => ['Christmas gnome', 'Ziemassvētku rūķis'], 'penguin' => ['penguin', 'pingvīns'], 'goldstar' => ['gold star', 'zelta zvaigzne'], 'snowman' => ['snowman', 'sniegavīrs']];

    /** Which avatar each avatar door gives this learner this year: the ones already given stay, the rest follow the learner's own random order. */
    public static function avatarPlan(int $uid, int $year): array
    {
        $plan = [];
        foreach (Db::all('SELECT day, avatar FROM advent_opens WHERE user_id = ? AND year = ?', [$uid, $year]) as $r) {
            $d = (int) $r['day'];
            $a = (string) ($r['avatar'] ?? '');
            if ($a === '' && isset(self::LEGACY_AVATARS[$d]) && (int) Db::val('SELECT COUNT(1) FROM advent_opens WHERE user_id = ? AND year = ? AND day = ? AND created_at < ?', [$uid, $year, $d, self::AVATAR_RANDOM_FROM]) > 0) $a = self::LEGACY_AVATARS[$d];
            if ($a === '' && $d === 1) $a = 'snowman';   // door 1 always gives the snowman
            if ($a !== '') $plan[$d] = $a;
        }
        $order = self::AVATAR_POOL;
        usort($order, fn($a, $b) => strcmp(md5("av:$uid:$year:$a"), md5("av:$uid:$year:$b")));
        $free = array_values(array_diff($order, $plan));
        foreach (self::AVATAR_DAYS as $d) if (!isset($plan[$d]) && $free) $plan[$d] = array_shift($free);
        ksort($plan);
        return $plan;
    }
    private const AVATAR_RANDOM_FROM = 1796544000;   // 6 December 2026, 10:00 Riga: openings before this were saved without an avatar

    /** Today in the app's time zone; 'advent_today' => 'YYYY-MM-DD' in config.php fakes the date for testing. */
    private static function today(): string
    {
        $t = (string) Config::get('advent_today', '');
        return preg_match('/^\d{4}-\d{2}-\d{2}$/', $t) ? $t : Stats::today();
    }

    /** The year and day of the calendar (1-24 December), or null outside it. */
    private static function season(string $today): ?array
    {
        [$y, $m, $d] = array_map('intval', explode('-', $today));
        if ($m === 12 && $d <= 24) return ['year' => $y, 'day' => $d];   // the calendar ends on 24 December (teacher, 29 November)
        return null;
    }

    public static function content(): array
    {
        static $c = null;
        if ($c === null) { $f = __DIR__ . '/../content/advent.php'; $c = is_file($f) ? (require $f) : []; }
        return $c;
    }

    private static function opened(int $uid, int $year): array
    {
        $out = [];
        // a door opened by its own 10-question practice does not use up today's answers, so it is left out of the count (opened_on = 'task')
        foreach (Db::all('SELECT day, opened_on, via FROM advent_opens WHERE user_id = ? AND year = ?', [$uid, $year]) as $r) $out[(int) $r['day']] = ($r['via'] ?? '') === 'task' ? 'task' : (string) $r['opened_on'];
        return $out;
    }

    private static function answersToday(int $uid, string $today): int
    {
        return (int) Db::val('SELECT answers FROM activity WHERE user_id = ? AND day = ?', [$uid, $today]);
    }

    /** Doors a practice unlocked that the learner has not opened yet (teacher, 2 December: unlocked is not opened). */
    private static function unlocked(int $uid, int $year): array
    {
        $v = (string) Db::kvGet('advent_unlocked:' . $uid . ':' . $year);
        return $v === '' ? [] : array_map('intval', explode(',', $v));
    }

    private static function unlock(int $uid, int $year, int $day): void
    {
        $u = self::unlocked($uid, $year);
        if (!in_array($day, $u, true)) { $u[] = $day; sort($u); }
        Db::kvSet('advent_unlocked:' . $uid . ':' . $year, implode(',', $u));
    }

    /**
     * The last answers from other practice (up to 10, 1 = right, 0 = wrong), oldest first. Any 10 in a row with 7 or more right
     * open the next closed door, so no answer is lost (teacher, 6 December; before: blocks of 10 that started again from 0).
     */
    private static function window(int $uid, int $year): string
    {
        $w = Db::kvGet('advent_win:' . $uid . ':' . $year);
        if ($w !== null && $w !== false) return preg_replace('/[^01]/', '', (string) $w);
        $v = (string) Db::kvGet('advent_pool:' . $uid . ':' . $year);   // the old block, kept as it was
        $p = array_map('intval', explode(',', $v . ',0,0'));
        $n = max(0, min(self::TASK_LEN, $p[0])); $c = max(0, min($n, $p[1]));
        return str_repeat('0', $n - $c) . str_repeat('1', $c);
    }

    /** How many more answers (all right) the window still needs: 0 = it opens a door now. */
    public static function needFor(string $w): int
    {
        for ($k = 0; $k <= self::TASK_LEN; $k++) {
            $last = substr($w, -self::TASK_LEN);
            if (strlen($last) >= self::TASK_LEN && substr_count($last, '1') >= self::TASK_PASS) return $k;
            $w .= '1';
        }
        return self::TASK_LEN;
    }

    /** [answers in the window, right among them, answers still needed] */
    private static function pool(int $uid, int $year): array
    {
        $w = substr(self::window($uid, $year), -self::TASK_LEN);
        return [strlen($w), substr_count($w, '1'), self::needFor($w)];
    }

    /** What the session summary shows while a door is still closed (teacher, 6 December): null outside Advent or when every door is open. */
    public static function summaryLine(int $uid): ?array
    {
        $s = self::season(self::today());
        if (!$s) return null;
        $opened = self::opened($uid, $s['year']);
        $day = self::nextDoor($s, $opened, self::unlocked($uid, $s['year']));
        if ($day === null) {
            // every door up to today is open or unlocked, so this practice could not open one: say so, or the learner thinks it broke (teacher, 15 December)
            $waiting = array_values(array_filter(self::unlocked($uid, $s['year']), fn($d) => !isset($opened[$d])));
            return ['all_done' => true, 'waiting' => $waiting, 'last' => $s['day'] >= 24];
        }
        [$n, $c, $need] = self::pool($uid, $s['year']);
        return ['day' => $day, 'today' => $day === min($s['day'], 24), 'answers' => $n, 'correct' => $c, 'need' => $need, 'pass' => self::TASK_PASS, 'len' => self::TASK_LEN];
    }

    /** The door other practice opens next: today's if closed, else the earliest missed one; null when all are open. */
    private static function nextDoor(array $season, array $opened, array $unlocked = []): ?int
    {
        $today = min($season['day'], 24);
        $closed = fn($d) => !isset($opened[$d]) && !in_array($d, $unlocked, true);
        if ($closed($today)) return $today;
        for ($d = 1; $d < $today; $d++) if ($closed($d)) return $d;
        return null;
    }

    /**
     * An answer in any practice that is not a door practice (teacher, 2 December). Every 10 answers make a block; with 7 or more
     * right the next closed door opens. Returns what the summary shows for an opened door, or null.
     */
    public static function practiceAnswer(int $uid, bool $ok): ?array
    {
        $today = self::today();
        $s = self::season($today);
        if (!$s) return null;
        $day = self::nextDoor($s, self::opened($uid, $s['year']), self::unlocked($uid, $s['year']));
        if ($day === null) return null;   // every door up to today is open or unlocked: nothing to count
        $w = substr(self::window($uid, $s['year']) . ($ok ? '1' : '0'), -self::TASK_LEN);
        $key = 'advent_win:' . $uid . ':' . $s['year'];
        if (strlen($w) < self::TASK_LEN || substr_count($w, '1') < self::TASK_PASS) { Db::kvSet($key, $w); return null; }
        Db::kvSet($key, '');   // the door opens: the next door counts new answers
        $c = substr_count($w, '1');
        self::unlock($uid, $s['year'], $day);   // unlocked, not opened: the learner opens it in the calendar (teacher, 2 December)
        Usage::record($uid, [['advent', $day . '-practice']]);
        return ['day' => $day, 'open' => true, 'correct' => $c, 'pass' => self::TASK_PASS];
    }

    /** Answers today still needed to open this door now (0 = it can open), or null when it cannot open yet (a future day). */
    private static function need(int $day, array $season, array $opened, int $answers, string $today): ?int
    {
        if ($day > $season['day'] || $day > 24) return null;
        if (in_array($day, $season['unlocked'] ?? [], true)) return 0;   // unlocked by a practice: it can open now
        return self::TASK_LEN;   // the door's own practice: 10 questions (taskDone); other practice is counted in practiceAnswer
    }

    /** What the home page needs; null outside the season or for teachers. */
    public static function state(int $uid): ?array
    {
        $today = self::today();
        $s = self::season($today);
        if (!$s) return null;
        $opened = self::opened($uid, $s['year']);
        $s['unlocked'] = self::unlocked($uid, $s['year']);
        $answers = self::answersToday($uid, $today);
        $c = self::content();
        $next = self::nextDoor($s, $opened, $s['unlocked']);
        [$poolN, $poolC, $poolNeed] = self::pool($uid, $s['year']);
        $doors = [];
        $plan = self::avatarPlan($uid, $s['year']);
        for ($d = 1; $d <= 24; $d++) {
            $isOpen = isset($opened[$d]);
            $door = ['day' => $d, 'open' => $isOpen, 'need' => $isOpen ? null : self::need($d, $s, $opened, $answers, $today)];
            if ($isOpen) $door['content'] = self::publicDoor($c[$d] ?? [], $plan[$d] ?? null);
            $doors[] = $door;
        }
        return ['today' => $s['day'] <= 24 ? $s['day'] : null, 'doors' => $doors, 'answers_today' => $answers, 'missed_cost' => self::TASK_LEN,
            'task_len' => self::TASK_LEN, 'task_pass' => self::TASK_PASS,
            'next_door' => $next, 'pool' => ['answers' => $poolN, 'correct' => $poolC, 'need' => $poolNeed], 'avatars' => self::unlockedAvatars($uid)];
    }

    /** The teacher's preview (teacher, 3 December): all 24 doors open with their content, nothing is saved. */
    public static function teacherState(): array
    {
        $s = self::season(self::today());
        $c = self::content();
        $doors = [];
        $plan = [1 => 'snowman'] + array_combine(self::AVATAR_DAYS, self::AVATAR_POOL);   // the preview shows each winter avatar once
        for ($d = 1; $d <= 24; $d++) $doors[] = ['day' => $d, 'open' => true, 'need' => null, 'content' => self::publicDoor($c[$d] ?? [], $plan[$d] ?? null)];
        return ['today' => $s && $s['day'] <= 24 ? $s['day'] : null, 'doors' => $doors, 'answers_today' => 0, 'missed_cost' => self::TASK_LEN,
            'task_len' => self::TASK_LEN, 'task_pass' => self::TASK_PASS, 'next_door' => null, 'pool' => ['answers' => 0, 'correct' => 0], 'avatars' => [], 'preview' => true];
    }

    /** Before a door practice starts: the door must be a missed one that is still closed. */
    public static function checkTask(int $uid, int $day): void
    {
        $s = self::season(self::today());
        if (!$s || $day < 1 || $day > $s['day']) throw new ApiError('This door opens on ' . $day . ' December.', 400);
        if (isset(self::opened($uid, $s['year'])[$day])) throw new ApiError('This door is already open.', 400);
        if (in_array($day, self::unlocked($uid, $s['year']), true)) throw new ApiError('This door is already unlocked. Press it to open it.', 400);
    }

    /** A door practice was started: remember which door it opens. */
    public static function taskStarted(int $sid, int $day): void
    {
        Db::kvSet('advent_task:' . $sid, (string) $day);
    }

    /** A door practice was finished: with TASK_PASS right answers or more its door opens. Returns what the summary shows, or null. */
    public static function taskDone(int $uid, int $sid, int $correct): ?array
    {
        $day = (int) Db::kvGet('advent_task:' . $sid);
        if ($day < 1) return null;
        Db::kvSet('advent_task:' . $sid, null);
        if ($correct < self::TASK_PASS) return ['day' => $day, 'open' => false, 'correct' => $correct, 'pass' => self::TASK_PASS];
        $today = self::today();
        $s = self::season($today);
        if (!$s) return null;
        if (!isset(self::opened($uid, $s['year'])[$day])) {
            self::unlock($uid, $s['year'], $day);   // unlocked, not opened: the learner opens it in the calendar (teacher, 2 December)
            Usage::record($uid, [['advent', $day . '-task']]);
        }
        return ['day' => $day, 'open' => true, 'correct' => $correct, 'pass' => self::TASK_PASS];
    }

    private static function publicDoor(array $d, ?string $avatar = null): array
    {
        if ($avatar !== null) {   // an avatar door: this learner's avatar and its name in the text
            $d['avatar'] = $avatar;
            [$nEn, $nLv] = self::AVATAR_NAMES[$avatar] ?? [$avatar, $avatar];
            foreach (['en', 'lv'] as $k) if (isset($d[$k])) $d[$k] = str_replace(['{avatar}', '{avatar_lv}'], [$nEn, $nLv], $d[$k]);
            if (strpos((string) ($d['en'] ?? ''), $nEn) === false) {   // a door with its own content (a poem, words): the avatar line first
                $d['en'] = '**A ' . $nEn . " joins your avatars!**\n" . ($d['en'] ?? '');
                $d['lv'] = '**Tavos avataros ienāk ' . $nLv . "!**\n" . ($d['lv'] ?? '');
            }
        }
        $en = trim((string) ($d['en'] ?? $d['text_en'] ?? $d['text'] ?? ''));
        $lv = trim((string) ($d['lv'] ?? $d['text_lv'] ?? ''));
        $out = ['type' => $d['type'] ?? 'tip', 'title' => $d['title'] ?? '', 'en' => $en !== '' ? $en : $lv, 'lv' => $lv !== '' ? $lv : $en];   // never an empty door: one language stands in for the other (2 December)
        foreach (['avatar', 'art', 'link', 'quiz', 'poem', 'after', 'after_lv', 'ask', 'ask_lv', 'pics'] as $k) if (isset($d[$k])) $out[$k] = $d[$k];
        return $out;
    }

    public static function open(int $uid, int $day): array
    {
        $today = self::today();
        $s = self::season($today);
        if (!$s || $day < 1 || $day > 24) throw new ApiError('The Advent calendar is not open now.', 400);
        $opened = self::opened($uid, $s['year']);
        $s['unlocked'] = self::unlocked($uid, $s['year']);
        if (!isset($opened[$day])) {
            $need = self::need($day, $s, $opened, self::answersToday($uid, $today), $today);
            if ($need === null) throw new ApiError('This door opens on ' . $day . ' December.', 400);
            if ($need > 0) throw new ApiError('Practise ' . $need . ' questions, 7 or more right, to unlock this door.', 400);
            try {
                $give = in_array($day, self::AVATAR_DAYS, true) ? (self::avatarPlan($uid, $s['year'])[$day] ?? null) : null;
                Db::insert('advent_opens', ['user_id' => $uid, 'year' => $s['year'], 'day' => $day, 'opened_on' => $today, 'via' => 'task', 'created_at' => time(), 'avatar' => $give]);
            } catch (Throwable $e) {
                // opened twice at the same moment (two tabs): the first one counts
            }
            Usage::record($uid, [['advent', (string) $day . ($day === $s['day'] ? '' : '-late')]]);
        }
        $avatar = in_array($day, self::AVATAR_DAYS, true) || $day === 1 ? (self::avatarPlan($uid, $s['year'])[$day] ?? null) : null;
        return ['door' => self::publicDoor(self::content()[$day] ?? [], $avatar), 'state' => self::state($uid)];
    }

    /** Winter avatars this learner has opened, any year. */
    public static function unlockedAvatars(int $uid): array
    {
        $out = [];
        foreach (array_unique(array_map('intval', array_column(Db::all('SELECT DISTINCT year FROM advent_opens WHERE user_id = ?', [$uid]), 'year'))) as $y) {
            $opened = array_flip(array_map('intval', array_column(Db::all('SELECT day FROM advent_opens WHERE user_id = ? AND year = ?', [$uid, $y]), 'day')));
            foreach (self::avatarPlan($uid, $y) as $d => $a) if (isset($opened[$d])) $out[] = $a;
        }
        return array_values(array_unique($out));
    }

    /** A winter avatar may be chosen only after its door was opened. */
    public static function checkAvatar(int $uid, ?string $avatar): void
    {
        if ($avatar === null || $avatar === '') return;
        $pic = explode('-', $avatar)[0];
        if (in_array($pic, Auth::AVATAR_WINTER, true) && !in_array($pic, self::unlockedAvatars($uid), true)) throw new ApiError('Open its door in the Advent calendar first.', 400);
    }

    /** The tip of the day: the same for everyone on one day, a new one each day. */
    public static function tip(): ?array
    {
        $f = __DIR__ . '/../content/tips.php';
        $t = is_file($f) ? (require $f) : [];
        if (!$t) return null;
        $n = (int) floor(strtotime(self::today() . ' 12:00:00 UTC') / 86400);
        [$theme, $en, $lv] = $t[$n % count($t)];
        return ['theme' => $theme, 'en' => $en, 'lv' => $lv];
    }
}
