// Урок хранится один раз сразу на четырёх языках: любой текст может быть строкой
// или объектом { uk, ru, en, vi }. Вызвать сразу после загрузки урока, до показа.
// После этого весь остальной код работает с обычным одноязычным уроком.
type Lang = "uk" | "ru" | "en" | "vi";

const isTextMap = (v: Record<string, unknown>) =>
  "uk" in v && Object.keys(v).every((k) => k === "uk" || k === "ru" || k === "en" || k === "vi");

function pick(value: unknown, lang: Lang): unknown {
  if (Array.isArray(value)) return value.map((v) => pick(v, lang));
  if (!value || typeof value !== "object") return value;
  const map = value as Record<string, unknown>;
  if (isTextMap(map)) return pick(map[lang] ?? map.uk, lang);
  return Object.fromEntries(Object.entries(map).map(([k, v]) => [k, pick(v, lang)]));
}

export function localizeLesson<T extends { words?: unknown[]; wordsScreen?: unknown }>(lesson: T, lang: Lang): T {
  const out = pick(lesson, lang) as T;
  for (const w of (out.words ?? []) as Record<string, any>[]) {
    if (w.translation) w.uk = w.translation;
    if (w.example?.translation) w.exampleUk = w.example.translation;
  }
  return out;
}
