/**
 * Cyrillic letters that look exactly like Latin ones were pasted into WordPress copy
 * ("Wеbsitе" with a Cyrillic "е"), so search engines and screen readers see broken words
 * (schema audit, CY1/CY2). Everything read from WordPress passes through here.
 */
const LOOKALIKES = {
  а: "a", е: "e", о: "o", р: "p", с: "c", х: "x", у: "y", і: "i", ѕ: "s", ј: "j",
  А: "A", В: "B", Е: "E", К: "K", М: "M", Н: "H", О: "O", Р: "P", С: "C", Т: "T", Х: "X", І: "I",
};

const CYRILLIC = /[\u0400-\u04FF]/;
// URLs are matched first and kept: some image files really have these letters in their name.
const URL_OR_CYRILLIC = /https?:[^\s"'<>]+|\/wp-content\/[^\s"'<>]+|[\u0400-\u04FF]/g;

function toLatin(text) {
  if (!CYRILLIC.test(text)) return text;
  return text.replace(URL_OR_CYRILLIC, (match) => LOOKALIKES[match] ?? match);
}

/** Copy of a JSON value with the look-alike letters in every string made Latin. */
export function latinize(value) {
  if (typeof value === "string") return toLatin(value);
  if (Array.isArray(value)) return value.map(latinize);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, latinize(item)]));
  }
  return value;
}
