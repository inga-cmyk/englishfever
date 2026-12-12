<?php
// The bell (teacher, 12 December): answers to the learner's reports, platform news (content/news.php) and now and then a mini survey
// ("How are you doing?", "How is your grammar going?"). The survey is part of the existing privacy policy: used only to improve
// the platform and its UX. Nothing here is shown to other learners.

final class Notices
{
    public const SURVEY_EVERY = 28 * 86400;   // at most once in 4 weeks (answered or "Not now")
    public const NEWS_DAYS = 60;

    public static function news(): array
    {
        $f = __DIR__ . '/../content/news.php';
        $all = is_file($f) ? (array) require $f : [];
        $from = date('Y-m-d', time() - self::NEWS_DAYS * 86400);
        return array_values(array_filter($all, fn($n) => ($n['date'] ?? '') >= $from && ($n['date'] ?? '') <= date('Y-m-d')));
    }

    /** The survey is due for a registered learner with at least 3 practice days, once in 4 weeks. */
    public static function surveyDue(array $u): bool
    {
        if (($u['provider'] ?? '') === 'guest' || ($u['role'] ?? '') === 'teacher') return false;
        $uid = (int) $u['id'];
        if ((int) Db::val('SELECT COUNT(1) FROM activity WHERE user_id = ? AND answers > 0', [$uid]) < 3) return false;
        $last = (int) Db::val('SELECT MAX(created_at) FROM survey WHERE user_id = ?', [$uid]);
        return time() - $last >= self::SURVEY_EVERY;
    }

    public static function forUser(array $u): array
    {
        return ['news' => self::news(), 'survey' => self::surveyDue($u), 'reports' => Reports::forLearner((int) $u['id'])];
    }

    /** mood, grammar: 1-5 or null (Not now = both null); comment: optional, at most 300 characters. */
    public static function answer(int $uid, ?int $mood, ?int $grammar, string $comment): void
    {
        $ok = fn($v) => $v !== null && $v >= 1 && $v <= 5 ? $v : null;
        $comment = trim(mb_substr(preg_replace('/\s+/u', ' ', $comment), 0, 300, 'UTF-8'));
        if ((int) Db::val('SELECT COUNT(1) FROM survey WHERE user_id = ? AND created_at > ?', [$uid, time() - 86400]) >= 3) throw new ApiError('Thank you, we have your answer.', 429);
        Db::insert('survey', ['user_id' => $uid, 'mood' => $ok($mood), 'grammar' => $ok($grammar), 'comment' => $comment !== '' ? $comment : null, 'created_at' => time()]);
    }
}
