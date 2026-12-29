/**
 * FAQPage JSON-LD built from the FAQs a page actually SHOWS (schema audit, 3.1).
 *
 * A page or post with a FAQ section gets FAQPage markup automatically; nothing has to
 * be added in WordPress. Hand-written FAQPage blocks stored there are ignored, because
 * they drifted away from the visible questions and answers.
 */

const LD_JSON = /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi;
const IS_FAQ = /"@type"\s*:\s*\[?\s*"FAQPage"/;

const ENTITIES = {
  amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " ", ndash: "–", mdash: "—",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", hellip: "…", pound: "£", euro: "€",
};

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? match;
    const hex = code[1].toLowerCase() === "x";
    return String.fromCodePoint(parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10));
  });
}

export function htmlToText(html) {
  return decodeEntities(
    String(html || "")
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<\/?(p|div|br|li|ul|ol|h[1-6]|table|tr|td|th|blockquote)\b[^>]*>/gi, " ")
      .replace(/<[^>]*>/g, "")
  )
    .replace(/\s+/g, " ")
    .trim();
}

// `parts` as rendered by components/common/FaqAccordion.js: string | { bold } | { text, href }.
const partsToText = (value) =>
  (Array.isArray(value) ? value.map((p) => (typeof p === "string" ? p : p.bold || p.text || "")).join("") : String(value || ""))
    .replace(/\s+/g, " ")
    .trim();

function answerText(item) {
  if (item.answerHtml) return htmlToText(item.answerHtml);
  return [item.answer, ...(item.answerList || [])].map(partsToText).filter(Boolean).join(" ");
}

/** FAQPage for the visible accordion `items`, or null when there are none. */
export function buildFaqSchema(items) {
  const mainEntity = (items || [])
    .map((item) => ({ question: htmlToText(item.question), answer: answerText(item) }))
    .filter((item) => item.question && item.answer)
    .map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    }));
  return mainEntity.length ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity } : null;
}

const normalize = (html) => htmlToText(html).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

/**
 * FAQPage for a blog post, built from its FAQ fields. Any FAQPage <script> pasted into
 * the post content is taken out. The few posts whose FAQs are written in the body
 * instead of the fields still rely on that pasted block, and keep only the entries
 * whose question AND answer are both in the body.
 * Returns { html, faqSchema }.
 */
export function syncPostFaqSchema(content, visibleFaqs) {
  const stored = [];
  const html = String(content || "").replace(LD_JSON, (script, body) => {
    if (!IS_FAQ.test(body)) return script;
    stored.push(body);
    return "";
  });
  if (visibleFaqs.length) return { html, faqSchema: buildFaqSchema(visibleFaqs) };
  if (!stored.length) return { html, faqSchema: null };

  const bodyText = normalize(html);
  const matching = stored.flatMap((body) => {
    try {
      return [].concat(JSON.parse(body).mainEntity || []);
    } catch {
      return [];
    }
  })
    .map((q) => ({ question: q.name, answerHtml: q.acceptedAnswer?.text }))
    .filter((q) => q.question && q.answerHtml && bodyText.includes(normalize(q.question)) && bodyText.includes(normalize(q.answerHtml)));
  return { html, faqSchema: buildFaqSchema(matching) };
}
