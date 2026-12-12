<?php
// Grades answers on the server. The browser never sees the correct answers.
//
// Spelling policy (config 'spelling', default 'forgiving'):
//   - capital letters never matter (a tip is shown for names, days and "I")
//   - a missing apostrophe (dont, isnt, im) is accepted, with a tip
//   - a typo is accepted only in a word the learner can copy from the task, or in the form of a verb given in the task
//     ("arrive" -> arriving: ariving), only as one slip INSIDE the word, in or next to the stem
//     (never at its end, where grammar lives: finish/finished, likes/liked, has/had), with a tip
//   'strict' accepts none of the last two.

final class Grader
{
    /** Apostrophe-less forms that cannot be anything else (so not "were", "ill", "its", "hes"). */
    private const APOSTROPHE = [
        'dont' => "don't", 'doesnt' => "doesn't", 'didnt' => "didn't", 'isnt' => "isn't", 'arent' => "aren't",
        'wasnt' => "wasn't", 'werent' => "weren't", 'hasnt' => "hasn't", 'havent' => "haven't", 'hadnt' => "hadn't",
        'wont' => "won't", 'cant' => "can't", 'couldnt' => "couldn't", 'wouldnt' => "wouldn't", 'shouldnt' => "shouldn't",
        'mustnt' => "mustn't", 'im' => "I'm", 'ive' => "I've", 'youre' => "you're", 'theyre' => "they're",
        'weve' => "we've", 'youve' => "you've", 'theyve' => "they've",
    ];

    public static function forgiving(): bool
    {
        return Config::get('spelling', 'forgiving') !== 'strict';
    }

    public static function norm(string $s): string
    {
        $s = mb_strtolower($s, 'UTF-8');
        $s = strtr($s, ['é' => 'e', 'è' => 'e', 'ê' => 'e', 'ë' => 'e', 'á' => 'a', 'à' => 'a', 'â' => 'a', 'ä' => 'a', 'í' => 'i', 'ï' => 'i', 'ó' => 'o', 'ö' => 'o', 'ô' => 'o', 'ú' => 'u', 'ü' => 'u', 'ç' => 'c', 'ñ' => 'n']);   // café = cafe, naïve = naive: an accent alone never makes an answer wrong
        $s = str_replace(["\u{2019}", "\u{2018}", "\u{00B4}", '`'], "'", $s);
        $s = preg_replace('/\bwon\'t\b/u', 'will not', $s);
        $s = preg_replace('/\bcan\'t\b/u', 'cannot', $s);
        $s = preg_replace('/\bshan\'t\b/u', 'shall not', $s);
        $s = preg_replace('/n\'t\b/u', ' not', $s);
        $s = preg_replace('/\'m\b/u', ' am', $s);
        $s = preg_replace('/\'re\b/u', ' are', $s);
        $s = preg_replace('/\'ve\b/u', ' have', $s);
        $s = preg_replace('/\'ll\b/u', ' will', $s);
        $s = str_replace(',', ' ', $s);
        $s = preg_replace('/[.!?;:]+\s*$/u', '', trim($s));
        $s = preg_replace('/\s+/u', ' ', $s);
        return trim($s);
    }

    private static function rx(string $pattern): string
    {
        return '~' . str_replace('~', '\~', $pattern) . '~iu';
    }

    /** dont -> don't, im -> I'm ... Returns [text with apostrophes, list of the corrected forms]. */
    public static function restoreApostrophes(string $s): array
    {
        $fixed = [];
        $out = preg_replace_callback('/(?<![\p{L}\'])([\p{L}]+)(?![\p{L}\'])/u', function ($m) use (&$fixed) {
            $k = mb_strtolower($m[1], 'UTF-8');
            if (isset(self::APOSTROPHE[$k])) {
                $fixed[] = self::APOSTROPHE[$k];
                return self::APOSTROPHE[$k];
            }
            return $m[1];
        }, str_replace(["\u{2019}", "\u{2018}"], "'", $s));
        return [$out, array_values(array_unique($fixed))];
    }

    /**
     * @param array $item  full item from the bank
     * @param mixed $answer string (mcq/text/write) or array of strings (gap)
     * @return array{correct:bool, show:string, specific:?string, notes:array}
     */
    public static function grade(array $item, $answer): array
    {
        switch ($item['kind']) {
            case 'mcq':
                $ok = is_string($answer) && $answer === $item['correct'];
                return [
                    'correct' => $ok,
                    'show' => $item['correct'],
                    'specific' => (!$ok && is_string($answer)) ? ($item['wrong_why'][$answer] ?? null) : null,
                    'specific_lv' => (!$ok && is_string($answer)) ? ($item['wrong_why_lv'][$answer] ?? null) : null,
                    'err' => (!$ok && is_string($answer)) ? ($item['wrong_err'][$answer] ?? null) : null,   // the error type of this wrong option, when the task names one
                    'notes' => [],
                ];

            case 'gap':
            case 'text':
                $given = is_array($answer) ? array_map('strval', $answer) : [(string) $answer];
                $blanks = $item['answers'];
                $prompt = self::promptWords($item['q']);
                $notes = [];
                $ok = count($given) === count($blanks);
                if ($ok) {
                    foreach ($blanks as $i => $accepted) {
                        $m = self::matchBlank($given[$i], $accepted, $item['kind'] === 'gap', $prompt);
                        if ($m === null) {
                            $ok = false;
                            break;
                        }
                        $notes = array_merge($notes, $m);
                    }
                }
                // Correct the mistake: the corrected words alone count as well as the whole sentence (teacher, 11 November: the evidence is the corrected form)
                if (!$ok && $item['kind'] === 'text' && count($given) === 1 && count($blanks) === 1
                    && ($whole = self::correctedPart($item['q'], $given[0], $blanks[0])) !== null) {
                    $ok = true;
                    $notes = ['The whole sentence: ' . $whole];
                }
                $show = implode(' / ', array_map(fn($b) => $b[0], $blanks));
                $specific = null;
                $specificLv = null;
                $err = null;
                $near = false;
                if ($ok && $item['kind'] === 'text') {
                    $notes = array_merge($notes, self::capitalNotes($given[0], $blanks[0][0]));
                    // Keep punctuation tolerance, but teach a supplementary which-clause's comma.
                    // Inspect the matched answer, not just the model: another accepted version
                    // may have a different structure and need no comma before which.
                    foreach ($blanks[0] as $accepted) {
                        if (self::norm($given[0]) !== self::norm($accepted)) continue;
                        if (preg_match('/,\s*which\b/iu', $accepted)
                            && preg_match('/\bwhich\b/iu', $given[0])
                            && !preg_match('/,\s*which\b/iu', $given[0])) {
                            $notes[] = 'Add a comma before which to separate the extra-information clause.';
                        }
                        break;
                    }
                }
                // a second correct form has its own explanation (teacher, 6 November): shown only to whoever wrote that form
                $alt = false;
                if ($ok && !empty($item['answer_notes'])) {
                    $mine = self::norm(implode(' / ', $given));
                    foreach ($item['answer_notes'] as $an) {
                        if (self::norm((string) $an[0]) === $mine) { $specific = $an[1]; $specificLv = $an[2] ?? null; $alt = true; break; }
                    }
                }
                if (!$ok) {
                    $notes = [];
                    $hay = [mb_strtolower(implode(' / ', $given), 'UTF-8'), self::norm(implode(' / ', $given))];
                    foreach ($item['hints'] ?? [] as $hint) {
                        foreach ($hay as $h) {
                            if (@preg_match(self::rx($hint[0]), $h) === 1) {
                                $specific = $hint[1];
                                $specificLv = $hint[2] ?? null;
                                $err = $hint[3] ?? null;   // the error type this hint recognises, when it names one
                                break 2;
                            }
                        }
                    }
                    // a typical mistake in the learner's own words comes first (Cowork test: "I must to finish" was told to change must → had)
                    if ($specific === null && ($t = self::typical(implode(' ', $given), array_merge(...$blanks))) !== null) {
                        [$specific, $specificLv, $err] = $t;
                    }
                    if ($specific === null && trim(implode('', $given)) === '') {
                        $specific = 'You did not type an answer.';
                    }
                    // a whole sentence that is right except for one word: say which word, instead of explaining the grammar again
                    if ($specific === null && $item['kind'] === 'text' && count($given) === 1 && ($nm = self::nearMiss($given[0], $blanks[0])) !== null) {
                        $near = true;
                        $specific = "Almost: your sentence is right except for one word. You wrote “{$nm[0]}”, the answer has “{$nm[1]}”.";
                        $specificLv = "Gandrīz: teikums ir pareizs, izņemot vienu vārdu. Tu uzrakstīji “{$nm[0]}”, atbildē ir “{$nm[1]}”.";
                    }
                    // the right sentence with one content word left out (teacher, 23 November, c-4270 "how to get to the town"): still wrong, but say which word
                    if ($specific === null && $item['kind'] === 'text' && count($given) === 1 && ($mw = self::missingWord($given[0], $blanks[0])) !== null) {
                        $near = true;
                        $specific = "Almost: your sentence is right, but one word is missing: “{$mw}”.";
                        $specificLv = "Gandrīz: teikums ir pareizs, bet trūkst viena vārda: “{$mw}”.";
                    }
                }
                return ['correct' => $ok, 'show' => $show, 'specific' => $specific, 'specific_lv' => $specificLv, 'err' => $err, 'near' => $near, 'alt' => $alt, 'notes' => array_values(array_unique($notes))];

            case 'order':
                // the learner drags cards into order: the same cards must all be used once, and the sentence must be an accepted one
                $given = is_array($answer) ? array_map('strval', $answer) : preg_split('/\s+/u', trim((string) $answer), -1, PREG_SPLIT_NO_EMPTY);
                $want = explode(' ', $item['sentence']);
                $a = array_map(fn($x) => mb_strtolower($x, 'UTF-8'), $given); $b = array_map(fn($x) => mb_strtolower($x, 'UTF-8'), $want); sort($a); sort($b);   // the cards show proper names with a capital: compare without case
                $nice = $item['display_answer'] ?? self::nice($item['sentence']);
                if (!empty($item['extra']) && in_array(self::norm(implode(' ', $given)), array_map([self::class, 'norm'], $item['answers'][0]), true)) return ['correct' => true, 'show' => $nice, 'specific' => null, 'notes' => []];   // with extra cards, another accepted answer may use other cards
                if ($a !== $b && !empty($item['extra'])) { $usedExtra = array_intersect($a, array_map(fn($x) => mb_strtolower($x, 'UTF-8'), $item['extra'])); return ['correct' => false, 'show' => $nice, 'specific' => $usedExtra ? 'Not quite: some cards are not needed.' : null, 'specific_lv' => $usedExtra ? 'Ne gluži: dažas kartītes nav vajadzīgas.' : null, 'notes' => []]; }
                if ($a !== $b) return ['correct' => false, 'show' => $nice, 'specific' => 'Use every card once.', 'specific_lv' => 'Izmanto katru kartīti vienu reizi.', 'notes' => []];
                $acc = array_map([self::class, 'norm'], $item['answers'][0]);
                return ['correct' => in_array(self::norm(implode(' ', $given)), $acc, true), 'show' => $nice, 'specific' => null, 'notes' => []];

            case 'match':
                $given = is_array($answer) ? array_map('strval', array_values($answer)) : [];
                $marks = [];
                foreach ($item['pairs'] as $i => $p) $marks[] = (($given[$i] ?? null) === $p[1]);
                $ok = count($given) === count($item['pairs']) && !in_array(false, $marks, true);
                $bad = [];
                foreach ($item['pairs'] as $i => $p) if (!$marks[$i]) $bad[] = $p[0];
                return [
                    'correct' => $ok, 'marks' => $marks,
                    'show' => implode(' | ', array_map(fn($p) => $p[0] . ' = ' . $p[1], $item['pairs'])),
                    'specific' => (!$ok && count($given) === count($item['pairs'])) ? rtrim('Look again at: ' . implode(' / ', array_slice($bad, 0, 3)), '.') . '.' : null,   // no "car.." (6 December)
                    'notes' => [],
                ];

            case 'write':
                $text = trim((string) (is_array($answer) ? ($answer[0] ?? '') : $answer));
                $words = preg_split('/\s+/u', $text, -1, PREG_SPLIT_NO_EMPTY);
                if (count($words) < 3) {
                    return ['correct' => false, 'show' => $item['model'], 'specific' => 'Write a full sentence (at least 3 words).', 'notes' => []];
                }
                $notes = [];
                if (self::forgiving()) {
                    [$text, $fixed] = self::restoreApostrophes($text);
                    foreach ($fixed as $f) $notes[] = "Use an apostrophe: $f.";
                }
                $msgs = [];
                $msgsLv = [];
                // a common mistake the form check alone misses (tester's report, 16 November: *I have never saw* got a green tick):
                // have / has + a past simple form where the 3rd form is different
                if (preg_match('/\b(have|has|haven\'t|hasn\'t|\'ve|\'s)\s+(?:(?:never|ever|just|already|not|always|recently|finally)\s+)?(' . implode('|', array_keys(self::PAST_NOT_PP)) . ')\b/iu', $text, $pm)) {
                    $pp = self::PAST_NOT_PP[strtolower($pm[2])];
                    $msgs[] = "After *have / has* use the 3rd form: *$pp*, not *{$pm[2]}*.";
                    $msgsLv[] = "Aiz *have / has* lieto 3. formu: *$pp*, nevis *{$pm[2]}*.";
                }
                foreach ($item['must'] as $m) {
                    if (@preg_match(self::rx($m[0]), $text) !== 1) {
                        $msgs[] = $m[1];
                        $msgsLv[] = $m[2] ?? null;
                    }
                }
                return [
                    'correct' => count($msgs) === 0,
                    'show' => $item['model'],
                    'specific' => count($msgs) ? implode(' ', $msgs) : null,
                    'specific_lv' => (count($msgs) && !in_array(null, $msgsLv, true)) ? implode(' ', $msgsLv) : null,
                    'notes' => count($msgs) ? [] : $notes,
                ];
        }
        return ['correct' => false, 'show' => '', 'specific' => null, 'notes' => []];
    }

    /**
     * A "Correct the mistake" answer that gives only the corrected part: a run of words of an accepted sentence that covers
     * every word changed from the wrong sentence (for a removed word, the words on both sides of the gap: "help me" for
     * "Can you help to me?"). Returns the accepted sentence, or null.
     */
    public static function correctedPart(string $q, string $given, array $accepted): ?string
    {
        if (!preg_match('/^Correct the (?:mistake|sentence)[^:]{0,40}:\s*(.+)$/iu', trim($q), $m)) return null;
        $g = preg_split('/\s+/u', self::norm($given), -1, PREG_SPLIT_NO_EMPTY);
        $w = preg_split('/\s+/u', self::norm($m[1]), -1, PREG_SPLIT_NO_EMPTY);
        if (!$g) return null;
        foreach ($accepted as $acc) {
            $a = preg_split('/\s+/u', self::norm($acc), -1, PREG_SPLIT_NO_EMPTY);
            $p = 0;
            while ($p < count($a) && $p < count($w) && $a[$p] === $w[$p]) $p++;
            $sfx = 0;
            while ($sfx < count($a) - $p && $sfx < count($w) - $p && $a[count($a) - 1 - $sfx] === $w[count($w) - 1 - $sfx]) $sfx++;
            $from = $p; $to = count($a) - $sfx;          // the changed words of the accepted sentence: [$from, $to)
            if ($from === $to) { $from = max(0, $from - 1); $to = min(count($a), $to + 1); }   // a word was removed: both neighbours
            if ($from >= $to) continue;
            for ($i = 0; $i <= $from; $i++) {
                $j = $i + count($g);
                if ($j < $to || $j > count($a)) continue;
                if (array_slice($a, $i, count($g)) === $g) return $acc;
            }
        }
        return null;
    }

    /** Past simple forms whose 3rd form is different (have + these is a mistake): past => 3rd form. */
    private const PAST_NOT_PP = ['saw' => 'seen', 'went' => 'gone', 'did' => 'done', 'ate' => 'eaten', 'wrote' => 'written', 'took' => 'taken',
        'gave' => 'given', 'spoke' => 'spoken', 'drove' => 'driven', 'rode' => 'ridden', 'broke' => 'broken', 'chose' => 'chosen', 'forgot' => 'forgotten',
        'knew' => 'known', 'grew' => 'grown', 'flew' => 'flown', 'drew' => 'drawn', 'threw' => 'thrown', 'began' => 'begun', 'drank' => 'drunk',
        'swam' => 'swum', 'sang' => 'sung', 'rang' => 'rung', 'ran' => 'run', 'came' => 'come', 'became' => 'become', 'fell' => 'fallen',
        'woke' => 'woken', 'wore' => 'worn', 'stole' => 'stolen', 'hid' => 'hidden', 'shook' => 'shaken', 'was' => 'been', 'were' => 'been'];

    /** Words that are always written with a capital letter. A word-order task is stored lower case, so they are put back when it is shown. */
    private const PROPER = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'mondays', 'tuesdays', 'wednesdays', 'thursdays', 'fridays', 'saturdays', 'sundays',
        'january', 'february', 'march', 'april', 'june', 'july', 'august', 'september', 'october', 'november', 'december',
        'latvia', 'latvian', 'riga', 'london', 'paris', 'rome', 'berlin', 'madrid', 'spain', 'spanish', 'italy', 'italian', 'germany', 'german', 'france', 'french', 'english', 'ecuador', 'canada', 'brazil',
        'japan', 'japanese', 'asia', 'europe', 'america', 'australia', 'china', 'chinese', 'india', 'korea', 'korean', 'netherlands', 'poland', 'russian', 'estonia', 'lithuania', 'sweden', 'finland',
        'picasso', 'adele', 'eiffel', 'everest', 'alps', 'baltic', 'atlantic', 'christmas', 'tom', 'ben', 'anna', 'sam', 'maria', 'kate', 'lena', 'jon', 'max', 'mia', 'mark', 'jack', 'ziya', 'mo', 'jo', 'tim', 'dan', 'lucy', 'novak'];

    /** One word of an order task as it is written in a sentence (not the first word: that gets its capital in nice()). */
    public static function properCase(string $w): string
    {
        $l = mb_strtolower($w, 'UTF-8');
        if (preg_match('/^i(\'(m|ll|ve|d))?$/u', $l)) return 'I' . mb_substr($l, 1, null, 'UTF-8');
        if (in_array($l, ['uk', 'usa', 'un', 'eu'], true)) return mb_strtoupper($l, 'UTF-8');
        if (in_array($l, self::PROPER, true)) return mb_strtoupper(mb_substr($l, 0, 1, 'UTF-8'), 'UTF-8') . mb_substr($l, 1, null, 'UTF-8');
        return $w;
    }

    /** A word-order answer is stored lower case without punctuation. Show it as a normal sentence. */
    private static function nice(string $s): string
    {
        $q = preg_match('/^(could|can|do|does|did|would|will|is|are|was|were|have|has|what|where|when|why|how|who|which)\b/i', $s);
        $s = implode(' ', array_map([self::class, 'properCase'], explode(' ', $s)));
        return mb_strtoupper(mb_substr($s, 0, 1, 'UTF-8'), 'UTF-8') . mb_substr($s, 1, null, 'UTF-8') . ($q ? '?' : '.');
    }

    /** Words the learner can see in the task (they may be copied, so a typo in them is just a typo). */
    private static function promptWords(string $q): array
    {
        $set = [];
        foreach (preg_split('/[^\p{L}\p{N}\']+/u', mb_strtolower($q, 'UTF-8'), -1, PREG_SPLIT_NO_EMPTY) as $w) $set[$w] = true;
        return $set;
    }

    /** @return array|null  null = no match; otherwise a list of spelling tips (empty when exact) */
    /** Every reading of a contracted answer: 'd = would / had, 's = is / has (only after a pronoun, so a possessive like Tom's is left alone). */
    private static function forms(string $s): array
    {
        $out = [$s];
        foreach ([['/\b(i|you|he|she|it|we|they|that|there|who|what)\'d\b/u', ['would', 'had']], ['/\b(he|she|it|that|there|who|what|where|how|here)\'s\b/u', ['is', 'has']]] as [$rx, $alts]) {
            $guard = 0;
            while ($guard++ < 6) {
                $next = []; $changed = false;
                foreach ($out as $x) {
                    if (preg_match($rx, $x, $m, PREG_OFFSET_CAPTURE)) {
                        $changed = true;
                        foreach ($alts as $alt) $next[] = substr($x, 0, $m[0][1]) . $m[1][0] . ' ' . $alt . substr($x, $m[0][1] + strlen($m[0][0]));
                    } else {
                        $next[] = $x;
                    }
                }
                $out = array_values(array_unique($next));
                if (!$changed || count($out) > 32) break;
            }
        }
        return $out;
    }

    /**
     * An indirect question asked politely (teacher, 3 December: "Could you tell me whether the results ..." was marked wrong).
     * The start the task allows (Could you tell me / Do you know ...) is read apart from the rest: Excuse me, please and
     * happen to are free, and whether = if, so the task lists each core once and any accepted start goes with any core.
     * The learner's start must be one the accepted answers use; the rest must be an accepted rest.
     */
    private const POLITE = '/^(?:(?:excuse me|sorry|hello|hi) )?(?:(could|can|would) you (?:please )?tell me|do you (?:happen to )?know|i (?:was )?wonder(?:ing)?|i would like to know)(?: please)? (.+?)(?: please)?$/u';

    private static function politeSplit(string $s): ?array
    {
        if (!preg_match(self::POLITE, $s, $m, PREG_OFFSET_CAPTURE)) return null;
        $start = substr($s, 0, $m[2][1]);
        $start = preg_replace(['/^(?:excuse me|sorry|hello|hi) /u', '/ (?:please|happen to)\b/u', '/^i (?:was )?wonder(?:ing)?\b/u'], ['', '', 'i wonder'], trim($start));
        $m[2] = $m[2][0];
        $rest = preg_replace('/\bwhether(?! or\b| to\b)/u', 'if', $m[2]);
        return [$start, $rest];
    }

    private static function politeMatch(string $g, array $acc): bool
    {
        $mine = self::politeSplit($g);
        if ($mine === null) return false;
        $starts = []; $rests = [];
        foreach ($acc as $a) {
            $p = self::politeSplit($a);
            if ($p === null) continue;
            $starts[$p[0]] = true;
            foreach (self::forms($p[1]) as $f) $rests[$f] = true;
        }
        if (!isset($starts[$mine[0]])) return false;
        foreach (self::forms($mine[1]) as $f) if (isset($rests[$f])) return true;
        return false;
    }

    private static function matchBlank(string $given, array $accepted, bool $isGap, array $prompt): ?array
    {
        $g = self::norm($given);
        if ($g === '') {
            return null;
        }
        $variants = static function (string $s) use ($isGap): array {
            $v = [$s];
            if ($isGap) {
                // A learner who retypes the pronoun that is already in the sentence is not wrong.
                $stripped = preg_replace('/^(i|you|he|she|it|we|they)\s+/u', '', $s);
                if ($stripped !== $s) $v[] = $stripped;
            }
            return $v;
        };
        $acc = array_map([self::class, 'norm'], $accepted);
        $accAll = [];   // 'd is would or had, 's is is or has: both the answer and the key are read both ways, so I'd known / I had known match
        foreach ($acc as $a) foreach (self::forms($a) as $f) $accAll[] = $f;
        $hit = static function (string $x) use ($accAll): bool {
            foreach (self::forms($x) as $f) if (in_array($f, $accAll, true)) return true;
            return false;
        };
        foreach ($variants($g) as $v) {
            if ($hit($v)) return [];
        }
        if (!$isGap && self::politeMatch($g, $acc)) return [];
        if (!self::forgiving()) {
            return null;
        }

        $notes = [];
        [$fixedText, $fixed] = self::restoreApostrophes($given);
        if ($fixed) {
            $g2 = self::norm($fixedText);
            foreach ($fixed as $f) $notes[] = "Use an apostrophe: $f.";
            foreach ($variants($g2) as $v) {
                if ($hit($v)) return $notes;
            }
            $g = $g2;
        }
        foreach ($variants($g) as $v) {
            foreach ($acc as $k => $a) {
                $t = self::typoMatch($v, $a, $prompt);
                if ($t === null && !$isGap) $t = self::pluralSlip($v, $a, $prompt, $accepted[$k]);
                if ($t === null && !$isGap) $t = self::wordSwap($v, $a, $prompt, $accepted[$k]);
                if ($t !== null) return array_merge($notes, $t);
            }
        }
        return null;
    }

    public const PREPOSITIONS = ['on', 'in', 'at', 'for', 'with', 'by', 'from', 'about', 'of', 'during', 'after', 'before', 'without', 'near'];
    public const DETERMINERS = ['the', 'my', 'your', 'his', 'her', 'our', 'their', 'these', 'those'];

    /**
     * A plural -s left off a noun that the task already contains and that follows a preposition ("on sunday" for "on Sundays") is a
     * copying slip, not a grammar error. Only there: after a preposition (with or without the, my ...) the word is never the subject,
     * so a missing -s cannot hide a verb-agreement mistake.
     * @return array|null a tip, or null when the answers differ in anything else
     */
    private static function pluralSlip(string $given, string $accepted, array $prompt, string $acceptedRaw): ?array
    {
        $g = explode(' ', $given);
        $a = explode(' ', $accepted);
        if (count($g) !== count($a)) return null;
        $diff = [];
        foreach ($a as $i => $w) if ($g[$i] !== $w) $diff[] = $i;
        if (count($diff) !== 1) return null;
        $i = $diff[0];
        $w = $a[$i];
        if (mb_strlen($w, 'UTF-8') < 5 || !isset($prompt[$w]) || !in_array($w, [$g[$i] . 's', $g[$i] . 'es'], true)) return null;
        $prev = $a[$i - 1] ?? '';
        $prev2 = $a[$i - 2] ?? '';
        $afterPreposition = in_array($prev, self::PREPOSITIONS, true) || (in_array($prev, self::DETERMINERS, true) && in_array($prev2, self::PREPOSITIONS, true));
        return $afterPreposition ? ["Check the ending: {$g[$i]} → " . self::shown($w, $acceptedRaw) . '.'] : null;
    }

    /** The word as it is written in the accepted answer (capital letter kept), for messages. */
    /**
     * Typical mistakes of Latvian learners (teacher's list) found in a wrong typed answer: [note, Latvian note, error type], or null.
     * A pattern counts only when no accepted answer has it too, so a correct use (I don't know if he will come) is never flagged.
     */
    public static function typical(string $given, array $accepted): ?array
    {
        $g = ' ' . mb_strtolower(str_replace(['’', '‘'], "'", $given), 'UTF-8') . ' ';
        $acc = array_map(fn($a) => ' ' . mb_strtolower(str_replace(['’', '‘'], "'", (string) $a), 'UTF-8') . ' ', $accepted);
        $has = function (string $rx) use ($acc) { foreach ($acc as $a) if (preg_match($rx, $a)) return true; return false; };
        $rules = [
            ['/\b(must|can|could|should|might|may|will|would) to ([a-z]+)/u', 'MODAL',
                fn($m) => ["After *{$m[1]}* use the verb without *to*: *{$m[1]} {$m[2]}*.", "Pēc *{$m[1]}* darbības vārdu lieto bez *to*: *{$m[1]} {$m[2]}*."]],
            ['/\bsince (a|an|one|two|three|four|five|six|seven|eight|nine|ten|many|several|a few|\d+) (years?|months?|weeks?|days?|hours?|minutes?)\b/u', 'DURATION',
                fn($m) => ["For a length of time use *for*: *for {$m[1]} {$m[2]}*. *Since* needs a starting point: *since 2019*.", "Laika ilgumam lieto *for*: *for {$m[1]} {$m[2]}*. Pēc *since* vajag sākuma brīdi: *since 2019*."]],
            ['/\b(when|as soon as|before|after|until|once|if|unless) (?:[a-z\']+ ){1,3}?will\b/u', 'TIME-CLAUSE',
                fn($m) => ["After *{$m[1]}* use the present simple, not *will*: *{$m[1]} I arrive*.", "Pēc *{$m[1]}* lieto Present Simple, nevis *will*: *{$m[1]} I arrive*."]],
            ['/^ (what|where|when|why|how often|how much|how many|how long|how) (you|we|they|i|he|she|it|(?:my|your|his|her|our|their|the) [a-z]+) (?!are|is|am|was|were|can|could|will|would|should|have|has|had|must|might|may)[a-z]+/u', 'DO',
                fn($m) => ["A question needs *do / does / did* before the subject: *What do you do?*", "Jautājumā pirms teikuma priekšmeta vajag *do / does / did*: *What do you do?*"]],
            ['/\b(i\'m|i am|you\'re|you are|we\'re|we are|they\'re|they are|he\'s|he is|she\'s|she is|it\'s|it is) (agree|disagree|depend|depends)\b/u', 'BE-VERB',
                fn($m) => ["*Agree* and *depend* are verbs, so no *am / is / are*: *I agree*, *it depends*.", "*Agree* un *depend* ir darbības vārdi, tāpēc bez *am / is / are*: *I agree*, *it depends*."]],
        ];
        foreach ($rules as [$rx, $code, $note]) {
            if (preg_match($rx, $g, $m) && !$has($rx)) { [$en, $lv] = $note($m); return [$en, $lv, $code]; }
        }
        return null;
    }

    private static function shown(string $token, string $raw): string
    {
        foreach (preg_split('/\s+/u', $raw, -1, PREG_SPLIT_NO_EMPTY) as $x) {
            $x = trim($x, '.,?!;:"');
            if (mb_strtolower($x, 'UTF-8') === $token) return $x;
        }
        return $token;
    }

    /** The accepted answer that differs from the given one in exactly one word: [what was written, what the answer has], or null. */
    private static function nearMiss(string $given, array $accepted): ?array
    {
        $g = explode(' ', self::norm($given));
        foreach ($accepted as $raw) {
            $a = explode(' ', self::norm($raw));
            if (count($a) !== count($g)) continue;
            $diff = [];
            foreach ($a as $i => $w) if ($g[$i] !== $w) $diff[] = $i;
            if (count($diff) === 1) return [$g[$diff[0]], self::shown($a[$diff[0]], $raw)];
        }
        return null;
    }

    /** The accepted sentence with exactly one word left out (not a word that every accepted version can do without). Returns that word or null. */
    private static function missingWord(string $given, array $accepted): ?string
    {
        $g = self::norm($given);
        if ($g === '') return null;
        foreach ($accepted as $raw) {
            $a = explode(' ', self::norm($raw));
            if (count($a) < 3) continue;
            foreach ($a as $i => $w) {
                $b = $a; unset($b[$i]);
                if (implode(' ', $b) === $g) return self::shown($w, $raw);
            }
        }
        return null;
    }

    /** Words that carry grammar: a different one is a grammar answer, never a "word slip". */
    private const GRAMMAR_WORDS = ['a','an','the','some','any','much','many','few','little','no','not','this','that','these','those','each','every','all','both',
        'either','neither','my','your','his','her','its','our','their','i','you','he','she','it','we','they','me','him','us','them','mine','yours','hers','ours','theirs',
        'myself','yourself','himself','herself','itself','ourselves','themselves','who','whom','whose','which','what','where','when','why','how','if','unless','than','as',
        'so','such','too','enough','very','more','most','less','least','already','yet','still','just','ever','never','since','for','ago','during','while','until','till',
        'be','am','is','are','was','were','been','being','have','has','had','do','does','did','will','would','shall','should','can','could','may','might','must','ought',
        'used','going','to','and','but','or','because','although','though','there','here','one','ones','other','another','else','own','same','only','also','even',
        'on','in','at','by','with','from','about','of','after','before','without','near','into','onto','over','under','up','down','out','off','through','across','along','towards'];

    /**
     * A sentence task (not a gap): the grammar is right but ONE content word copied from the task is replaced by another word
     * ("He hasn't finished his job." for "... his work."). Not a grammar mistake (teacher, 12 December): counted as correct with a
     * note, and so it never goes to Second Chance. Only when the replaced word is in the task, both words are content words
     * (not on GRAMMAR_WORDS), and the new word is not another form of it (work / worked, child / children).
     */
    private static function wordSwap(string $given, string $accepted, array $prompt, string $acceptedRaw = ''): ?array
    {
        $g = explode(' ', $given);
        $a = explode(' ', $accepted);
        if (count($g) !== count($a) || count($a) < 4) return null;
        $diff = [];
        foreach ($a as $i => $w) if ($g[$i] !== $w) $diff[] = $i;
        if (count($diff) !== 1) return null;
        $w = $a[$diff[0]]; $x = $g[$diff[0]];
        $clean = fn($s) => trim($s, ".,!?;:'\"");
        $wc = $clean($w); $xc = $clean($x);
        if ($wc === '' || $xc === '' || !isset($prompt[$wc])) return null;
        if (in_array($wc, self::GRAMMAR_WORDS, true) || in_array($xc, self::GRAMMAR_WORDS, true)) return null;
        if (mb_strlen($wc, 'UTF-8') < 3 || mb_strlen($xc, 'UTF-8') < 3 || !preg_match('/^\p{L}+$/u', $xc)) return null;
        $p = 0; $max = min(strlen($wc), strlen($xc));
        while ($p < $max && $wc[$p] === $xc[$p]) $p++;
        if ($p >= 3) return null;   // the same word in another form: that is grammar
        foreach (preg_split('/\s+/u', $acceptedRaw) as $j => $rw) if ($j > 0 && mb_strtolower(trim($rw, ".,!?;:'\""), 'UTF-8') === $wc && preg_match('/^\p{Lu}/u', $rw)) return null;   // a name (Peter): a person, not a word slip
        if (levenshtein($wc, $xc) <= 2 || count_chars($wc, 3) === count_chars($xc, 3)) return null;   // a misspelling (paly), not another word: the typo rules decide
        if ($w !== $wc && $x === $xc) return null;   // punctuation lost with it: not just a word
        return ["Grammar correct! Use the word from the task: $wc (not $xc)."];
    }

    /** Same words except for at most two typos in words copied from the task. Null if not. */
    private static function typoMatch(string $given, string $accepted, array $prompt): ?array
    {
        $g = explode(' ', $given);
        $a = explode(' ', $accepted);
        if (count($g) !== count($a)) return null;
        $notes = [];
        foreach ($a as $i => $word) {
            if ($g[$i] === $word) continue;
            $at = mb_strlen($word, 'UTF-8') >= 5 ? self::oneTypo($g[$i], $word) : -1;
            if ($at >= 0 && (isset($prompt[$word]) || $at <= self::stemLength($word, $prompt))) {
                $notes[] = "Spelling: {$g[$i]} → $word.";
                continue;
            }
            if (isset($prompt[$word]) && self::keySlip($g[$i], $word)) {   // a word copied from the task, one key next to the right one (wheh for when, report of 12 November)
                $notes[] = "Spelling: {$g[$i]} → $word.";
                continue;
            }
            return null;
        }
        return ($notes && count($notes) <= 2) ? $notes : null;
    }

    private const KEYROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
    /**
     * One letter of a word of 4 or more letters hit on a neighbouring key (same length, no other change). Not a last letter that can be an ending
     * (s, d, e, r, t, y, n).
     */
    private static function keySlip(string $s, string $t): bool
    {
        if (mb_strlen($t, 'UTF-8') < 4 || strlen($s) !== strlen($t) || !preg_match('/^[a-z]+$/', $s . $t)) return false;
        $diff = [];
        for ($i = 0; $i < strlen($t); $i++) if ($s[$i] !== $t[$i]) $diff[] = $i;
        if (count($diff) !== 1) return false;
        $i = $diff[0]; $a = $s[$i]; $b = $t[$i];
        if ($i === strlen($t) - 1 && strpos('sdertyn', $a) !== false) return false;   // a last letter that can be an ending (likes, liked, were/wers) is grammar, not a slip
        foreach (self::KEYROWS as $r => $row) {
            $pa = strpos($row, $a); $pb = strpos($row, $b);
            if ($pa !== false && $pb !== false && abs($pa - $pb) === 1) return true;
        }
        $pos = [];
        foreach (self::KEYROWS as $r => $row) foreach ([$a, $b] as $c) if (($p = strpos($row, $c)) !== false) $pos[$c] = [$r, $p];
        if (count($pos) === 2 && abs($pos[$a][0] - $pos[$b][0]) === 1 && abs($pos[$a][1] - $pos[$b][1]) <= 1) return true;
        return false;
    }

    /**
     * How much of a correct word is the stem of a verb that the task gives ("arrive" gives the stem "arriv" of arriving,
     * "play" gives "play" of played, "stop" gives "stop" of stopped). 0 when no word of the task shares at least 4 letters.
     */
    private static function stemLength(string $word, array $prompt): int
    {
        $best = 0;
        foreach (array_keys($prompt) as $p) {
            $p = (string) $p;
            if (mb_strlen($p, 'UTF-8') < 4) continue;
            $n = 0;
            $max = min(mb_strlen($p, 'UTF-8'), mb_strlen($word, 'UTF-8'));
            while ($n < $max && mb_substr($p, $n, 1, 'UTF-8') === mb_substr($word, $n, 1, 'UTF-8')) $n++;
            if ($n >= 4) $best = max($best, $n);
        }
        return $best;
    }

    /**
     * One adjacent swap, or one letter wrong/missing/extra that is NOT the last letter of the correct word.
     * @return int the position of the slip, or -1 when the words are not one typo apart
     */
    private static function oneTypo(string $s, string $t): int
    {
        $s = preg_split('//u', $s, -1, PREG_SPLIT_NO_EMPTY);
        $t = preg_split('//u', $t, -1, PREG_SPLIT_NO_EMPTY);
        $ls = count($s);
        $lt = count($t);
        if (abs($ls - $lt) > 1) return -1;
        $i = 0;
        while ($i < min($ls, $lt) && $s[$i] === $t[$i]) $i++;
        if ($i === $ls && $i === $lt) return -1;
        if ($ls === $lt) {
            if ($i + 1 < $lt && $s[$i] === $t[$i + 1] && $s[$i + 1] === $t[$i] && array_slice($s, $i + 2) === array_slice($t, $i + 2)) return $i; // swap
            return ($i < $lt - 1 && array_slice($s, $i + 1) === array_slice($t, $i + 1)) ? $i : -1;                                                 // wrong letter
        }
        if ($ls === $lt + 1) return ($i < $ls - 1 && array_slice($s, $i + 1) === array_slice($t, $i)) ? $i : -1;                                   // extra letter
        return ($i < $lt - 1 && array_slice($s, $i) === array_slice($t, $i + 1)) ? $i : -1;                                                         // missing letter
    }

    /** Tips for capital letters in names, days, months and "I" (never a mistake). */
    private static function capitalNotes(string $given, string $accepted): array
    {
        $notes = [];
        $given = str_replace(["\u{2019}", "\u{2018}"], "'", $given);
        $accepted = str_replace(["\u{2019}", "\u{2018}"], "'", $accepted);
        $inner = preg_replace('/^\s*\S+/u', '', $accepted);                  // not the first word
        $inner = preg_replace('/[.!?]\s+\S+/u', ' ', $inner);               // not a word after a full stop
        if (preg_match_all('/(?<![\p{L}])([\p{Lu}][\p{L}]+)(?![\p{L}])/u', $inner, $m)) {
            foreach (array_unique($m[1]) as $w) {
                $lc = mb_strtolower($w, 'UTF-8');
                if (!preg_match('/(?<![\p{L}])' . preg_quote($w, '/') . '(?![\p{L}])/u', $given)
                    && preg_match('/(?<![\p{L}])' . preg_quote($lc, '/') . '(?![\p{L}])/u', $given)) {
                    $notes[] = "Capital letter: $w.";
                }
            }
        }
        if (preg_match('/(?<![\p{L}])I(?![\p{L}])/u', $accepted) && preg_match('/(?<![\p{L}])i(?![\p{L}])/u', $given)) {
            $notes[] = 'Write I with a capital letter.';
        }
        return $notes;
    }
}
