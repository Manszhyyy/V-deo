// «Путь наверх» · Серия 8 — the season-1 finale of a flat 2D sports-drama short about a fictional fighter (no real people; organisations named only, no logos).
// The viewers chose А: retire as the champion. The press conference: the belt on the table, «Я ухожу»; Палач shouts «Трус!»; you walk away without a word.
// Back to the old basement: the coach takes out your first torn gloves; a sign on the door «Школа бокса. Вход бесплатный»; a month later thirty kids;
// a boy goes down in sparring and gets up at eight. At night a message from an unknown number: a photo of the basement and «Чемпионы не уходят. Их уносят».
// The end card: «2 СЕЗОН».
//@@CFG
const EP = { title: 'ПУТЬ НАВЕРХ · СЕРИЯ 8', next: '2 сезон — скоро' };
const BEATS = [['v1', 'recap', 3.4], ['v2', 'press', 5.4], ['v3', 'taunt', 4.0], ['v4', 'quiet', 3.4], ['v5', 'back', 3.4], ['v6', 'gloves', 4.0], ['v7', 'sign', 4.3], ['v8', 'kids', 4.4], ['v9', 'spar', 4.4], ['v11', 'smile', 3.0], ['v12', 'night', 3.2], ['v13', 'photo', 5.4], ['v10', 'choice']];
const CH = [['А', 'Завершить карьеру', '#ff4a4a'], ['Б', 'Реванш', '#4ad0ff']];
const RED = { v1: ['чемпионом.'], v4: ['нечего', 'доказывать.'], v5: ['подвал.'], v6: ['первые', 'перчатки.'], v8: ['тридцать', 'ребят.'], v9: ['восемь.'], v11: ['себя.'], v12: ['незнакомого', 'номера.'] };
//@@SCENES
