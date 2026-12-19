<?php
// JSON API. One entry point: api.php?r=<route>
ob_start();   // anything a server file prints by mistake (a blank line around <?php) is held back, so CSV exports can drop it
require __DIR__ . '/src/bootstrap.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function out($data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function body(): array
{
    $raw = file_get_contents('php://input');
    $d = $raw ? json_decode($raw, true) : [];
    return is_array($d) ? $d : [];
}

/** At most $max hits per $window seconds for one key (counted in the login_attempts table). */
function throttle(string $key, int $max, int $window, string $message): void
{
    if ((int) Db::val('SELECT COUNT(1) FROM login_attempts WHERE akey = ? AND at > ?', [$key, time() - $window]) >= $max) throw new ApiError($message, 429);
    Db::insert('login_attempts', ['akey' => $key, 'at' => time()]);
}

try {
    $route = $_GET['r'] ?? '';
    $method = $_SERVER['REQUEST_METHOD'];
    if ($method === 'POST' && ($_SERVER['HTTP_X_EF'] ?? '') !== '1') throw new ApiError('Bad request.', 400);
    $in = $method === 'POST' ? body() : [];

    switch ($route) {
        case 'config':
            out([
                'site_name' => Config::get('site_name', 'English Fever'),
                'privacy_url' => Config::get('privacy_url', '#'),
                'wp_login_url' => Config::get('wp_login_url', ''),
                'register_url' => Config::get('register_url', ''),
                'wall_on' => Stats::wallOn(),   // the activity wall replaces the XP leaderboard on 1 January 2027 (teacher, 19 December)
                'site_url' => Config::get('site_url', ''),
                'dashboard_url' => Config::get('dashboard_url', ''),
                'site_logo' => Config::get('site_logo', ''),   // the main website's logo in the top bar; empty = the WordPress logo file (teacher, 15 December)
                'research' => Research::enabled(),
                'research_info_url' => (string) Config::get('research_info_url', ''),
                'research_text' => (string) Config::get('research_text', ''),
                'research_text_lv' => (string) Config::get('research_text_lv', ''),
                'sso' => strlen((string) Config::get('sso_secret', '')) >= 32 && Config::get('sso_secret') !== 'CHANGE-ME',
                'contact_email' => Config::get('contact_email', ''),
                'beta' => (bool) Config::get('beta_notice', true), // "test version" notice for everyone; set 'beta_notice' => false in config.php to remove it
                'version' => is_file(__DIR__ . '/src/version.php') ? (string) ((require __DIR__ . '/src/version.php')['version'] ?? 'dev') : 'dev',
            ]);

        case 'meta':
            $m = Content::liveMeta();
            $lc = Content::levelCounts();
            out(['levels' => $m['levels'], 'full_levels' => Content::FULL_LEVELS, 'level_counts' => $lc['all'], 'skill_counts' => $lc['by_skill'], 'areas' => $m['areas'], 'skills' => $m['skills'], 'bloom' => $m['bloom'], 'placement_length' => Engine::PLACEMENT_LEN, 'placement_sizes' => Engine::PLACEMENT_SIZES, 'new_points' => $m['new_points'] ?? []]);

        case 'me':
            $u = Auth::user();
            $welcome = null;
            if ($u && !empty($_SESSION['welcome'])) { $welcome = $_SESSION['welcome']; unset($_SESSION['welcome']); }
            out(['user' => $u ? Auth::publicUser($u) : null, 'welcome' => $welcome]);

        case 'guest':
            $u = Auth::createGuest((string) ($in['nickname'] ?? ''), (int) ($in['t'] ?? 0), (string) ($in['website'] ?? ''));
            out(['user' => Auth::publicUser($u)]);

        case 'logout':
            Auth::logout();
            out(['ok' => true]);

        case 'account/profile':
            $u = Auth::require();
            $upd = [];
            if (isset($in['nickname']) && $in['nickname'] !== $u['nickname']) {
                $n = Auth::validNickname((string) $in['nickname']);
                $key = mb_strtolower($n);
                if ($u['provider'] !== 'guest' && Db::val('SELECT COUNT(1) FROM users WHERE nickname_key = ? AND id <> ?', [$key, $u['id']])) throw new ApiError('This name is taken. Try another.', 409);
                $upd['nickname'] = $n;
                if ($u['provider'] !== 'guest') $upd['nickname_key'] = $key;
            }
            if (isset($in['nickname'])) $upd['nick_set'] = 1;
            if (array_key_exists('avatar', $in)) { $upd['avatar'] = Auth::validAvatar($in['avatar'] === null ? null : (string) $in['avatar']); Advent::checkAvatar((int) $u['id'], $upd['avatar']); }
            if (isset($in['show_on_board']) && $u['provider'] !== 'guest') $upd['show_on_board'] = $in['show_on_board'] ? 1 : 0;
            if (isset($in['lang'])) $upd['lang'] = $in['lang'] === 'lv' ? 'lv' : 'en';
            if (array_key_exists('goal_days', $in)) $upd['goal_days'] = in_array((int) $in['goal_days'], [1, 2, 3, 4, 5, 6, 7], true) ? (int) $in['goal_days'] : null;
            if (array_key_exists('mood', $in)) $upd['mood'] = Auth::validMood($in['mood'] === null ? null : (string) $in['mood']);
            if (isset($in['self_level']) && in_array($in['self_level'], ['A2', 'B1', 'B2', 'C1', 'unknown'], true)) { $upd['self_level'] = $in['self_level']; $upd['self_level_at'] = time(); }
            if ($upd) Db::update('users', $upd, 'id = ?', [$u['id']]);
            out(['user' => Auth::publicUser(Db::one('SELECT * FROM users WHERE id = ?', [$u['id']]))]);

        case 'account/research':
            $u = Auth::require();
            Research::join($u, !empty($in['join']));
            out(['user' => Auth::publicUser(Db::one('SELECT * FROM users WHERE id = ?', [$u['id']]))]);

        case 'account/delete':
            $u = Auth::require();
            if (empty($in['confirm'])) throw new ApiError('Please confirm.', 400);
            foreach (['attempts', 'psessions', 'skill_state', 'activity', 'conditions', 'reports', 'likes', 'badges'] as $t) Db::q("DELETE FROM $t WHERE user_id = ?", [$u['id']]);
            Db::q('DELETE FROM teacher_mine WHERE student_id = ? OR teacher_id = ?', [$u['id'], $u['id']]);
            Db::q('DELETE FROM users WHERE id = ?', [$u['id']]);
            Auth::logout();
            out(['ok' => true]);

        case 'account/export':
            $u = Auth::require();
            $data = [
                'user' => ['nickname' => $u['nickname'], 'provider' => $u['provider'], 'joined' => $u['created_at']],
                'attempts' => Db::all('SELECT item_id, skill, level, bloom, correct, answer, time_ms, created_at FROM attempts WHERE user_id = ? ORDER BY id', [$u['id']]),
                'activity' => Db::all('SELECT day, seconds, answers, xp FROM activity WHERE user_id = ? ORDER BY day', [$u['id']]),
                'badges' => Db::all('SELECT badge, n, first_at FROM badges WHERE user_id = ? ORDER BY first_at', [$u['id']]),
                'study' => ['status' => (int) $u['research'] === Research::DECLINED ? 'not taking part' : ($u['provider'] === 'guest' ? 'not in the study (guest)' : 'taking part (anonymised; can say no under Your data → Research)')],
            ];
            out($data);

        case 'dashboard':
            $u = Auth::require();
            out(Stats::dashboard((int) $u['id']) + ['report_news' => Reports::forLearner((int) $u['id'])]);

        case 'notices':   // the bell: report answers, platform news, the mini survey (teacher, 12 December)
            $u = Auth::require();
            out(Notices::forUser($u));

        case 'survey/answer':
            $u = Auth::require();
            Notices::answer((int) $u['id'], isset($in['mood']) ? (int) $in['mood'] : null, isset($in['grammar']) ? (int) $in['grammar'] : null, (string) ($in['comment'] ?? ''));
            out(['ok' => true]);

        case 'advent':   // the Advent calendar (1-24 December) and the tip of the day
            $u = Auth::require();
            out(['advent' => $u['role'] === 'teacher' ? Advent::teacherState() : Advent::state((int) $u['id']), 'tip' => Advent::tip()]);

        case 'advent/open':
            $u = Auth::require();
            out(Advent::open((int) $u['id'], (int) ($in['day'] ?? 0)));

        case 'path':   // My learning path: the course-book order and what this learner has mastered
            $u = Auth::require();
            $p = Path::forUser((int) $u['id']);
            // what the recommended training will really be (teacher, 15 December: Home named the step, the practice was a review)
            $rv = Path::reviewPlan((int) $u['id']);
            $p['review'] = $rv ? $rv['steps'] : null;
            out($p);

        case 'heartbeat':
            $u = Auth::require();
            $req = max(0, min(60, (int) ($in['seconds'] ?? 0)));   // the page sends one every 30 s
            $last = $_SESSION['last_hb'] ?? 0;
            $now = time();
            $credit = $last ? min($req, max(0, $now - $last + 2)) : min($req, 15);
            $_SESSION['last_hb'] = $now;
            if ($credit > 0 && (int) $u['track_time'] === 1) Stats::addActivity((int) $u['id'], $credit, 0, 0); // opted-out learners: time is not recorded
            Wp::afterResponse((int) $u['id'], false);
            out(['ok' => true, 'pulse' => Stats::pulse()]);

        case 'session/start':
            $u = Auth::require();
            throttle('sess:' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '?'), 150, 3600, 'Too many new sessions from this connection. Please wait a little.');
            // the recommended training on My learning path (teacher, 6 November): every other time a review of what was learnt before
            if (!empty($in['recommended']) && in_array($in['source'] ?? '', ['path', 'path_check'], true) && ($rv = Path::reviewPlan((int) $u['id']))) {
                $in = ['mode' => 'practice', 'skills' => $rv['topics'], 'levels' => $rv['levels'], 'length' => 10, 'source' => 'path_review'];
            }
            if (($in['source'] ?? '') === 'reported') {   // "Try it": the corrected versions of the tasks this learner reported (teacher, 4 December)
                $ids = [];
                foreach (Reports::forLearner((int) $u['id'])['fixed'] as $f) if ($f['task']) $ids[] = $f['task']['id'];
                $want = array_map('strval', (array) ($in['items'] ?? []));
                if ($want) $ids = array_values(array_intersect($ids, $want));
                if (!$ids) throw new ApiError('These tasks are not available any more.', 404);
                out(Engine::startList((int) $u['id'], $ids, 'reported'));
            }
            if (($in['source'] ?? '') === 'new_set') {   // "New sets to check" (teacher, 18 December): the tasks of one new set, as a learner sees them
                Auth::requireAdmin();
                $set = array_values(array_filter(CustomItems::newSets((int) $u['id']), fn($x) => $x['key'] === (string) ($in['set'] ?? '')))[0] ?? null;
                if (!$set) throw new ApiError('This set is not available any more.', 404);
                out(Engine::startList((int) $u['id'], $set['items'], 'new_set'));
            }
            if (($in['source'] ?? '') === 'fix_now') out(Engine::startFixNow((int) $u['id'], (int) ($in['from'] ?? 0)));
            if (($in['source'] ?? '') === 'skipped') out(Engine::startSkipped((int) $u['id'], (int) ($in['from'] ?? 0)));   // "Back to skipped" after a practice (teacher, 16 December)   // "Let's fix these right away" (teacher, 12 December)
            if (($in['source'] ?? '') === 'history') {   // "Try it" on a skipped task in My earlier practices (teacher, 6 December)
                $id = (string) ($in['item'] ?? '');
                if (!Db::val("SELECT 1 FROM attempts WHERE user_id = ? AND item_id = ? AND answer = '(skipped)'", [(int) $u['id'], $id])) throw new ApiError('Not found.', 404);
                out(Engine::startList((int) $u['id'], [$id], 'history'));
            }
            if (($in['source'] ?? '') === 'advent') {   // one extra practice of 10 questions opens a missed door (teacher, 1 December)
                $day = (int) ($in['day'] ?? 0);
                Advent::checkTask((int) $u['id'], $day);
                $r = Engine::start((int) $u['id'], 'smart', [], null, Advent::TASK_LEN, null, 'advent');
                Advent::taskStarted((int) $r['session']['id'], $day);
                $r['session']['advent_day'] = $day;
                out($r);
            }
            $started = Engine::start((int) $u['id'], (string) ($in['mode'] ?? 'practice'), (array) ($in['skills'] ?? []), $in['level'] ?? null, (int) ($in['length'] ?? 10), isset($in['levels']) ? (array) $in['levels'] : null, isset($in['source']) ? (string) $in['source'] : null, isset($in['point']) ? (string) $in['point'] : null);
            if (($in['source'] ?? '') === 'path_review') $started['review'] = true;   // the page then does not name the step it was started from
            out($started);

        case 'event':   // what the learner opens and presses (Usage page): a fixed list of names, no text
            $u = Auth::require();
            out(['ok' => Usage::record((int) $u['id'], (array) ($in['events'] ?? []))]);

        case 'teacher/usage':
            Auth::requireAdmin();
            out(Usage::summary(max(1, min(365, (int) ($_GET['days'] ?? 30)))));

        case 'teacher/usage-export':
            Auth::requireAdmin();
            while (ob_get_level() > 0) ob_end_clean();
            header('Content-Type: text/csv; charset=utf-8');
            header('Content-Disposition: attachment; filename="practice-usage-' . date('Y-m-d') . '.csv"');
            echo "\xEF\xBB\xBF" . Usage::export();
            exit;

        case 'session/resume':
            $u = Auth::require();
            out(['resume' => Engine::resume((int) $u['id'])]);

        case 'session/current':
            $u = Auth::require();
            out(Engine::current((int) $u['id'], (int) ($_GET['id'] ?? 0)));

        case 'session/answer':
            $u = Auth::require();
            // no person answers 45 tasks in a minute; scripts do. Guests also have a daily limit that points to registering.
            if ((int) Db::val('SELECT COUNT(1) FROM attempts WHERE user_id = ? AND created_at > ?', [$u['id'], time() - 60]) >= 45) throw new ApiError('Slow down a little.', 429);
            $dayCap = $u['provider'] === 'guest' ? 600 : 3000;
            if ((int) Db::val('SELECT COUNT(1) FROM attempts WHERE user_id = ? AND created_at > ?', [$u['id'], time() - 86400]) >= $dayCap) {
                throw new ApiError($u['provider'] === 'guest' ? 'You have done a lot of practice today as a guest. Create a free account to keep going.' : 'That is a lot for one day. Come back tomorrow.', 429);
            }
            Engine::feedbackTime((int) $u['id'], (int) ($in['session_id'] ?? 0), (int) ($in['fb_ms'] ?? 0));   // reading time of the previous feedback (research)
            $res = Engine::answer((int) $u['id'], (int) ($in['session_id'] ?? 0), (string) ($in['item_id'] ?? ''), $in['answer'] ?? '', (int) ($in['time_ms'] ?? 0), !empty($in['skip']));
            if (!empty($in['card'])) {   // the rule card was opened before this answer (research)
                $aid = Db::val('SELECT MAX(id) FROM attempts WHERE user_id = ? AND item_id = ?', [(int) $u['id'], (string) ($in['item_id'] ?? '')]);
                if ($aid) Db::q('UPDATE attempts SET card = 1 WHERE id = ?', [(int) $aid]);
            }
            Wp::afterResponse((int) $u['id'], !empty($res['done']));
            out($res);

        case 'session/bonus':
            $u = Auth::require();
            out(Engine::bonus((int) $u['id'], (int) ($in['session_id'] ?? 0)));

        case 'session/quit':
            $u = Auth::require();
            $sum = Engine::quit((int) $u['id'], (int) ($in['session_id'] ?? 0));
            Wp::afterResponse((int) $u['id'], true);
            out(['summary' => $sum]);

        case 'session/discard':   // Quit without saving (teacher, 15 December)
            $u = Auth::require();
            Engine::discard((int) $u['id'], (int) ($in['session_id'] ?? 0));
            out(['ok' => true]);

        case 'session/summary':
            $u = Auth::require();
            out(['summary' => Engine::summary((int) $u['id'], (int) ($_GET['id'] ?? 0))]);

        case 'history':   // the learner's earlier practices (teacher, 6 December)
            $u = Auth::require();
            out(Engine::history((int) $u['id'], (int) ($_GET['page'] ?? 0)));

        case 'history/session':
            $u = Auth::require();
            out(Engine::historySession((int) $u['id'], (int) ($_GET['id'] ?? 0)));

        case 'badges':   // the learner's own badge collection (Profile)
            $u = Auth::require();
            out(['badges' => $u['provider'] === 'guest' ? [] : Stats::badges((int) $u['id'])]);

        case 'leaderboard':
            $u = Auth::require();
            if ((Research::arms($u)['leaderboard'] ?? 'on') === 'off') throw new ApiError('Not available.', 403);
            out(Stats::leaderboard((int) $u['id'], ($_GET['period'] ?? 'week') === 'all' ? 'all' : 'week'));

        case 'wp/summary':
            $wpUid = (int) ($_GET['uid'] ?? 0);
            if (!Wp::configured() && strlen((string) Config::get('sso_secret', '')) < 32) throw new ApiError('Not set up.', 503);
            if (!Wp::verify((string) ($_SERVER['HTTP_X_EF_TIME'] ?? ''), 'summary:' . $wpUid, (string) ($_SERVER['HTTP_X_EF_SIGN'] ?? ''))) throw new ApiError('Forbidden.', 403);
            out(Wp::summary($wpUid));

        case 'report':
            $u = Auth::require();
            throttle('report:' . $u['id'], 30, 86400, 'Thank you! That is a lot of reports for one day. Please try again tomorrow.');
            Reports::save($u, (string) ($in['item_id'] ?? ''), (string) ($in['reason'] ?? ''), (string) ($in['comment'] ?? ''));
            out(['ok' => true]);

        case 'report/told':   // the learner closed the card about their fixed reports (teacher, 4 December)
            $u = Auth::require();
            Reports::told((int) $u['id'], (array) ($in['item_ids'] ?? []));
            out(['ok' => true]);

        case 'like':   // thumbs up under the feedback (teacher, 30 October): one per learner and task, no text
            $u = Auth::require();
            throttle('like:' . $u['id'], 300, 86400, 'Thank you!');
            Reports::like($u, (string) ($in['item_id'] ?? ''));
            out(['ok' => true]);

        case 'teacher/reports':
            Auth::requireAdmin();
            out(Reports::forTeacher((string) ($_GET['status'] ?? 'open')));

        case 'teacher/report-status':
            Auth::requireAdmin();
            Reports::setStatus((string) ($in['item_id'] ?? ''), (string) ($in['status'] ?? ''));
            out(['ok' => true, 'open' => Reports::openCount()]);

        case 'teacher/reports-export':
            Auth::requireAdmin();
            while (ob_get_level() > 0) ob_end_clean();   // a stray blank line from a server file (e.g. config.php) must not start the CSV (export of 26 October)
            header('Content-Type: text/csv; charset=utf-8');
            header('Content-Disposition: attachment; filename="reported-tasks-' . date('Y-m-d') . '.csv"');
            echo "\xEF\xBB\xBF" . Reports::exportCsv();
            exit;

        case 'teacher/new-sets':   // "New sets to check" on Grammar rules (teacher, 18 December)
            $u = Auth::requireAdmin();
            out(['sets' => array_map(fn($x) => array_diff_key($x, ['items' => 1]), CustomItems::newSets((int) $u['id']))]);

        case 'teacher/items':
            Auth::requireAdmin();
            out(['items' => CustomItems::listAll(), 'topics' => array_map(fn($s) => $s['label'], Content::meta()['skills'])]);

        case 'teacher/items-import':
            Auth::requireAdmin();
            out(CustomItems::import((string) ($in['csv'] ?? ''), !empty($in['confirm'])));

        case 'teacher/items-import-prepared':
            Auth::requireAdmin();
            out(CustomItems::importPrepared(!empty($in['confirm'])));

        case 'teacher/items-status':
            Auth::requireAdmin();
            $ids = is_array($in['ids'] ?? null) ? array_slice($in['ids'], 0, 3000) : [];
            out(['ok' => true, 'changed' => CustomItems::setStatus($ids, (string) ($in['status'] ?? ''))]);

        case 'teacher/items-template':
            Auth::requireAdmin();
            while (ob_get_level() > 0) ob_end_clean();   // a stray blank line from a server file (e.g. config.php) must not start the CSV (export of 26 October)
            header('Content-Type: text/csv; charset=utf-8');
            header('Content-Disposition: attachment; filename="tasks-template.csv"');
            echo CustomItems::template();
            exit;

        case 'teacher/sync-status':
            Auth::requireTeacher();
            out(Wp::status());

        case 'teacher/evidence':   // numbers only: does "slip or gap" and "locked in" work? open it in the browser while signed in as a teacher
            Auth::requireAdmin();
            out(Mistakes::evidence());

        case 'teacher/students':
            $t = Auth::requireTeacher();
            out(Stats::teacherStudents((int) $t['id'], !Auth::isAdmin($t)) + ['admin' => Auth::isAdmin($t)]);

        case 'teacher/student':
            $t = Auth::requireTeacher();
            out(Stats::teacherStudent((int) ($_GET['id'] ?? 0), (int) $t['id'], !Auth::isAdmin($t)));

        case 'teacher/test-account':   // the teacher's own or a test account: left out of evidence, research and usage numbers (teacher, 1 November)
            Auth::requireAdmin();
            Db::q("UPDATE users SET is_test = ? WHERE id = ? AND role = 'student'", [!empty($in['test']) ? 1 : 0, (int) ($in['user_id'] ?? 0)]);
            out(['ok' => true]);

        case 'teacher/mine':
            $t = Auth::requireAdmin();
            $sid = (int) ($in['user_id'] ?? 0);
            if (!Db::one("SELECT id FROM users WHERE id = ? AND role = 'student'", [$sid])) throw new ApiError('Student not found.', 404);
            Db::q('DELETE FROM teacher_mine WHERE teacher_id = ? AND student_id = ?', [$t['id'], $sid]);
            if (!empty($in['mine'])) Db::insert('teacher_mine', ['teacher_id' => (int) $t['id'], 'student_id' => $sid, 'added_at' => time()]);
            out(['ok' => true]);

        case 'teacher/moderate':
            Auth::requireAdmin();
            $sid = (int) ($in['user_id'] ?? 0);
            $target = Db::one("SELECT id, provider FROM users WHERE id = ? AND role = 'student'", [$sid]);
            if (!$target) throw new ApiError('Student not found.', 404);
            if (isset($in['hide'])) Db::update('users', ['board_hidden' => $in['hide'] ? 1 : 0], 'id = ?', [$sid]);
            if (!empty($in['reset_name'])) {
                $n = 'Learner ' . random_int(1000, 9999);
                Db::update('users', ['nickname' => $n, 'nickname_key' => $target['provider'] === 'guest' ? $n . '#' . bin2hex(random_bytes(4)) : mb_strtolower($n)], 'id = ?', [$sid]);
            }
            out(['ok' => true]);

        case 'teacher/export':
            $t = Auth::requireTeacher();
            $view = in_array($_GET['view'] ?? '', ['mine', 'registered'], true) ? $_GET['view'] : 'all';
            if (!Auth::isAdmin($t)) $view = 'course';   // other teachers: only the learners in their own courses (teacher, 14 December)
            while (ob_get_level() > 0) ob_end_clean();   // a stray blank line from a server file (e.g. config.php) must not start the CSV (export of 26 October)
            header('Content-Type: text/csv; charset=utf-8');
            header('Content-Disposition: attachment; filename="practice-attempts-' . $view . '-' . date('Y-m-d') . '.csv"');
            echo "\xEF\xBB\xBF" . Stats::exportAttempts($view, (int) $t['id']);
            exit;

        case 'teacher/research':
            Auth::requireAdmin();
            out(Research::summary());

        case 'teacher/research-export':
            Auth::requireAdmin();
            $file = (string) ($_GET['file'] ?? '');
            $stamp = date('Y-m-d');
            if ($file === 'readme') {
                header('Content-Type: text/plain; charset=utf-8');
                header('Content-Disposition: attachment; filename="research-readme-' . $stamp . '.txt"');
                echo Research::codebook();
                exit;
            }
            $csv = match ($file) {
                'people' => Research::people(), 'days' => Research::days(), 'answers' => Research::answers(), 'events' => Research::events(),
                default => throw new ApiError('Not found.', 404),
            };
            while (ob_get_level() > 0) ob_end_clean();   // a stray blank line from a server file (e.g. config.php) must not start the CSV (export of 26 October)
            header('Content-Type: text/csv; charset=utf-8');
            header('Content-Disposition: attachment; filename="research-' . $file . '-' . $stamp . '.csv"');
            echo "\xEF\xBB\xBF" . $csv;
            exit;

        default:
            throw new ApiError('Not found.', 404);
    }
} catch (ApiError $e) {
    out(['error' => $e->getMessage()], $e->status);
} catch (Throwable $e) {
    error_log('[practice] ' . $e);
    out(['error' => 'Something went wrong. Please try again.'] + (Config::get('debug') ? ['detail' => $e->getMessage() . ' @' . $e->getFile() . ':' . $e->getLine()] : []), 500);
}
