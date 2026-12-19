<?php
// PDO wrapper. Works with SQLite (local testing) and MySQL (Hostinger).

final class Db
{
    public static PDO $pdo;
    public static string $driver;

    public static function connect(array $cfg): void
    {
        self::$driver = $cfg['driver'];
        if (self::$driver === 'sqlite') {
            $path = $cfg['sqlite'];
            @mkdir(dirname($path), 0775, true);
            self::$pdo = new PDO('sqlite:' . $path);
            self::$pdo->exec('PRAGMA foreign_keys = ON');
            self::$pdo->exec('PRAGMA journal_mode = WAL');
            self::$pdo->exec('PRAGMA busy_timeout = 5000');
        } else {
            $m = $cfg['mysql'];
            self::$pdo = new PDO(
                "mysql:host={$m['host']};dbname={$m['name']};charset=utf8mb4",
                $m['user'],
                $m['pass']
            );
        }
        self::$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        self::$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        self::$pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);
    }

    public static function q(string $sql, array $p = []): PDOStatement
    {
        $st = self::$pdo->prepare($sql);
        $st->execute($p);
        return $st;
    }

    public static function all(string $sql, array $p = []): array
    {
        return self::q($sql, $p)->fetchAll();
    }

    public static function one(string $sql, array $p = []): ?array
    {
        $r = self::q($sql, $p)->fetch();
        return $r === false ? null : $r;
    }

    public static function val(string $sql, array $p = [])
    {
        $r = self::q($sql, $p)->fetch(PDO::FETCH_NUM);
        return $r === false ? null : $r[0];
    }

    public static function insert(string $table, array $row): int
    {
        $cols = array_keys($row);
        $sql = "INSERT INTO $table (" . implode(',', $cols) . ') VALUES (' . implode(',', array_fill(0, count($cols), '?')) . ')';
        self::q($sql, array_values($row));
        return (int) self::$pdo->lastInsertId();
    }

    public static function update(string $table, array $row, string $where, array $wp = []): void
    {
        $set = implode(',', array_map(fn($c) => "$c = ?", array_keys($row)));
        self::q("UPDATE $table SET $set WHERE $where", array_merge(array_values($row), $wp));
    }

    public static function ensureColumn(string $table, string $col, string $ddl): void
    {
        if (self::$driver === 'mysql') {
            $has = (int) self::val('SELECT COUNT(1) FROM information_schema.columns WHERE table_schema = DATABASE() AND table_name = ? AND column_name = ?', [$table, $col]);
        } else {
            $has = 0;
            foreach (self::all("PRAGMA table_info($table)") as $r) if ($r['name'] === $col) $has = 1;
        }
        if (!$has) self::$pdo->exec("ALTER TABLE $table ADD COLUMN $col $ddl");
    }

    public static function kvGet(string $k): ?string
    {
        $v = self::val('SELECT v FROM kv WHERE k = ?', [$k]);
        return $v === null ? null : (string) $v;
    }

    public static function kvSet(string $k, ?string $v): void
    {
        if (self::val('SELECT COUNT(1) FROM kv WHERE k = ?', [$k])) self::q('UPDATE kv SET v = ? WHERE k = ?', [$v, $k]);
        else self::q('INSERT INTO kv (k, v) VALUES (?, ?)', [$k, $v]);
    }

    /** Create tables if they do not exist yet. Runs fully only when Db.php changed since the last run. */
    public static function migrate(): void
    {
        $my = self::$driver === 'mysql';
        $pk = $my ? 'BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
        $tail = $my ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4' : '';
        $str = $my ? 'VARCHAR(191)' : 'TEXT';
        $big = $my ? 'BIGINT' : 'INTEGER';
        $int = $my ? 'INT' : 'INTEGER';
        $txt = $my ? 'MEDIUMTEXT' : 'TEXT';

        // Speed (9 December): the full check below costs about 50 database queries. It runs once after each upload of a
        // changed Db.php (its fingerprint is kept in kv), not on every request. A new table or column here changes the
        // file, so the next request after the upload runs the check again by itself.
        $sig = md5_file(__FILE__) . ':' . self::$driver;
        try {
            if (self::kvGet('schema_sig') === $sig) return;
        } catch (Throwable $e) {
            // a new database: the kv table does not exist yet
        }

        $tables = [
            "CREATE TABLE IF NOT EXISTS users (
                id $pk,
                provider $str NOT NULL,
                external_id $str NULL,
                nickname $str NOT NULL,
                nickname_key $str NOT NULL,
                pass_hash $str NULL,
                full_name $str NULL,
                role $str NOT NULL DEFAULT 'student',
                show_on_board $int NOT NULL DEFAULT 1,
                nick_set $int NOT NULL DEFAULT 1,
                must_change $int NOT NULL DEFAULT 0,
                track_time $int NOT NULL DEFAULT 1,
                sso_at $big NOT NULL DEFAULT 0,
                board_hidden $int NOT NULL DEFAULT 0,
                avatar $str NULL,
                lang $str NULL,
                research $int NOT NULL DEFAULT 0,
                research_at $big NOT NULL DEFAULT 0,
                research_base $int NOT NULL DEFAULT 0,
                created_at $big NOT NULL,
                last_seen $big NOT NULL DEFAULT 0
            )$tail",
            "CREATE TABLE IF NOT EXISTS psessions (
                id $pk,
                user_id $big NOT NULL,
                mode $str NOT NULL,
                skills $txt NOT NULL,
                level $str NULL,
                target_len $int NOT NULL,
                n $int NOT NULL DEFAULT 0,
                n_correct $int NOT NULL DEFAULT 0,
                xp $int NOT NULL DEFAULT 0,
                state $txt NOT NULL,
                started_at $big NOT NULL,
                ended_at $big NULL
            )$tail",
            "CREATE TABLE IF NOT EXISTS attempts (
                id $pk,
                user_id $big NOT NULL,
                psession_id $big NOT NULL,
                item_id $str NOT NULL,
                skill $str NOT NULL,
                level $str NOT NULL,
                bloom $int NOT NULL,
                correct $int NOT NULL,
                answer $txt NULL,
                time_ms $int NOT NULL DEFAULT 0,
                xp $int NOT NULL DEFAULT 0,
                created_at $big NOT NULL
            )$tail",
            "CREATE TABLE IF NOT EXISTS skill_state (
                user_id $big NOT NULL,
                skill $str NOT NULL,
                theta DOUBLE PRECISION NOT NULL,
                n $int NOT NULL DEFAULT 0,
                n_correct $int NOT NULL DEFAULT 0,
                updated_at $big NOT NULL,
                PRIMARY KEY (user_id, skill)
            )$tail",
            "CREATE TABLE IF NOT EXISTS activity (
                user_id $big NOT NULL,
                day $str NOT NULL,
                seconds $int NOT NULL DEFAULT 0,
                answers $int NOT NULL DEFAULT 0,
                xp $int NOT NULL DEFAULT 0,
                PRIMARY KEY (user_id, day)
            )$tail",
            "CREATE TABLE IF NOT EXISTS events (
                id $pk,
                user_id $big NOT NULL,
                ev $str NOT NULL,
                detail $str NULL,
                created_at $big NOT NULL
            )$tail",
            "CREATE TABLE IF NOT EXISTS login_attempts (
                id $pk,
                akey $str NOT NULL,
                at $big NOT NULL
            )$tail",
            "CREATE TABLE IF NOT EXISTS sync_wp (
                user_id $big NOT NULL,
                day $str NOT NULL,
                seconds $int NOT NULL DEFAULT 0,
                answers $int NOT NULL DEFAULT 0,
                base_seconds $int NOT NULL DEFAULT 0,
                synced_at $big NOT NULL,
                PRIMARY KEY (user_id, day)
            )$tail",
            "CREATE TABLE IF NOT EXISTS teacher_mine (
                teacher_id $big NOT NULL,
                student_id $big NOT NULL,
                added_at $big NOT NULL,
                PRIMARY KEY (teacher_id, student_id)
            )$tail",
            "CREATE TABLE IF NOT EXISTS conditions (
                user_id $big NOT NULL,
                factor $str NOT NULL,
                arm $str NOT NULL,
                seq $int NOT NULL DEFAULT 0,
                assigned_at $big NOT NULL,
                PRIMARY KEY (user_id, factor)
            )$tail",
            "CREATE TABLE IF NOT EXISTS reports (
                id $pk,
                user_id $big NOT NULL,
                item_id $str NOT NULL,
                reason $str NOT NULL,
                comment $txt NULL,
                answer $txt NULL,
                correct $int NULL,
                status $str NOT NULL DEFAULT 'new',
                created_at $big NOT NULL,
                updated_at $big NOT NULL
            )$tail",
            "CREATE TABLE IF NOT EXISTS likes (
                user_id $big NOT NULL,
                item_id $str NOT NULL,
                created_at $big NOT NULL,
                PRIMARY KEY (user_id, item_id)
            )$tail",
            "CREATE TABLE IF NOT EXISTS custom_items (
                id $pk,
                item_id $str NOT NULL UNIQUE,
                skill $str NOT NULL,
                level $str NOT NULL,
                bloom $int NOT NULL,
                kind $str NOT NULL,
                data $txt NOT NULL,
                status $str NOT NULL DEFAULT 'draft',
                created_at $big NOT NULL,
                updated_at $big NOT NULL
            )$tail",
            "CREATE TABLE IF NOT EXISTS kv (
                k $str NOT NULL PRIMARY KEY,
                v $txt NULL
            )$tail",
            // the learner's own badge collection, seen only in their Profile (teacher, 19 December): wall titles, ⚡/⏳, old leaderboard medals
            "CREATE TABLE IF NOT EXISTS badges (
                user_id $big NOT NULL,
                badge $str NOT NULL,
                n $int NOT NULL DEFAULT 1,
                first_at $big NOT NULL,
                last_day $str NOT NULL,
                PRIMARY KEY (user_id, badge)
            )$tail",
            "CREATE TABLE IF NOT EXISTS advent_opens (
                user_id $big NOT NULL,
                year $int NOT NULL,
                day $int NOT NULL,
                opened_on $str NOT NULL,
                created_at $big NOT NULL,
                PRIMARY KEY (user_id, year, day)
            )$tail",
            "CREATE TABLE IF NOT EXISTS survey (
                id $pk,
                user_id $big NOT NULL,
                mood $int NULL,
                grammar $int NULL,
                comment $txt NULL,
                created_at $big NOT NULL
            )$tail",
            "CREATE TABLE IF NOT EXISTS sso_used (
                nonce $str NOT NULL PRIMARY KEY,
                exp $big NOT NULL
            )$tail",
        ];
        foreach ($tables as $sql) {
            self::$pdo->exec($sql);
        }
        self::ensureColumn('attempts', 'for_item', "$str NULL");
        self::ensureColumn('attempts', 'err', "$str NULL");   // the error types this answer is evidence for (docs/ERROR-TYPES.md)   // Second Chance: the mistake this task stood for (nothing is changed in earlier rows)
        self::ensureColumn('attempts', 'note', "$txt NULL");
        self::ensureColumn('custom_items', 'src_file', "$str NULL");   // the prepared file a task came from: importing that file again retires its tasks the file no longer has (teacher, 24 November)
        self::ensureColumn('custom_items', 'replaced_by', "$str NULL");   // the corrected task that retired this one: a learner who reported it is shown the new version (teacher, 4 December)
        self::ensureColumn('reports', 'status_at', "$big NULL");   // when the teacher marked it fixed or not a problem
        self::ensureColumn('reports', 'told_at', "$big NULL");     // when the learner saw the card about it
        self::ensureColumn('psessions', 'source', "$str NULL");   // where the learner started it: path, surprise, rule card ... (Usage page; teacher, 28 October)   // accepted with a tip (spelling, apostrophe, capital): the teacher sees it next to the answer (teacher, 28 October)
        self::ensureColumn('users', 'track_time', "$int NOT NULL DEFAULT 1"); // databases created before these columns existed
        self::ensureColumn('users', 'sso_at', "$big NOT NULL DEFAULT 0");
        self::ensureColumn('users', 'board_hidden', "$int NOT NULL DEFAULT 0");
        self::ensureColumn('users', 'avatar', "$str NULL");
        self::ensureColumn('users', 'lang', "$str NULL");
        // research data (teacher, 1 November): what an answer can only be judged with, recorded at the time; never filled in afterwards
        self::ensureColumn('attempts', 'exposure', "$int NULL");    // 1 = the first time this learner meets this task, 2 = the second ...
        self::ensureColumn('attempts', 'served_why', "$str NULL");  // new | again_after_wrong | again_after_right | second_chance | bonus
        self::ensureColumn('attempts', 'app_ver', "$str NULL");     // the app version (src/version.php) when the answer was given
        self::ensureColumn('attempts', 'lang', "$str NULL");        // explanation language set for the learner then (en | lv)
        self::ensureColumn('attempts', 'fb_ms', "$int NULL");       // time from the feedback to Next (reading the explanation), sent with the next answer
        self::ensureColumn('users', 'is_test', "$int NOT NULL DEFAULT 0");
        self::ensureColumn('attempts', 'card', "$int NULL");
        self::ensureColumn('attempts', 'ai', "$txt NULL");   // the AI check of an open writing answer: its verdict and the changed words (research: compare with the pattern check)   // 1 = the rule card was opened during this task, before the answer (teacher, 2 November)   // the teacher's own and test accounts: left out of evidence, research and exports
        self::ensureColumn('users', 'mood', "$str NULL");
        self::ensureColumn('users', 'wall_title', "$str NULL");   // the one activity-wall title, chosen again after every finished practice (teacher, 19 December)
        self::ensureColumn('users', 'goal_days', "$int NULL");   // how many days a week the learner means to practise, chosen in Profile (teacher, 18 December): 1 to 7 days, a dropdown (18 December)
        self::ensureColumn('users', 'self_level', "$str NULL");   // the level the learner says they have, asked on the first visit (teacher, 6 November): A2 B1 B2 C1 or unknown
        self::ensureColumn('users', 'self_level_at', "$int NULL");   // a saying under the avatar, chosen from a fixed list (Auth::MOODS)
        self::ensureColumn('users', 'research', "$int NOT NULL DEFAULT 0");
        self::ensureColumn('users', 'research_at', "$big NOT NULL DEFAULT 0");
        self::ensureColumn('users', 'research_base', "$int NOT NULL DEFAULT 0");
        self::ensureColumn('advent_opens', 'via', "$str NULL");   // 'task' = a missed door opened by one extra 10-question practice (teacher, 1 December)
        self::ensureColumn('advent_opens', 'avatar', "$str NULL");   // the winter avatar this door gave (random order per learner, teacher 6 December)
        $indexes = [
            ['users', 'ux_users_nick', 'nickname_key', true],
            ['users', 'ix_users_ext', 'provider, external_id', false],
            ['attempts', 'ix_att_user', 'user_id, created_at', false],
            ['attempts', 'ix_att_sess', 'psession_id', false],
            ['psessions', 'ix_ps_user', 'user_id, started_at', false],
            ['events', 'ix_ev_user', 'user_id, created_at', false],
            ['events', 'ix_ev_time', 'created_at', false],
            ['login_attempts', 'ix_la', 'akey, at', false],
        ];
        foreach ($indexes as [$t, $n, $cols, $uniq]) {
            $u = $uniq ? 'UNIQUE ' : '';
            try {
                if ($my) {
                    $exists = self::val("SELECT COUNT(1) FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = ? AND index_name = ?", [$t, $n]);
                    if (!$exists) self::$pdo->exec("CREATE {$u}INDEX $n ON $t ($cols)");
                } else {
                    self::$pdo->exec("CREATE {$u}INDEX IF NOT EXISTS $n ON $t ($cols)");
                }
            } catch (Throwable $e) {
                // index already exists or cannot be created; the app still works
            }
        }
        self::kvSet('schema_sig', $sig);
    }
}
