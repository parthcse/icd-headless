import { getPageSchemaByUri, getYoastMetadataByUri } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/faq-schema";
import { buildServiceSchema, cleanServiceNodes, hasServiceSchema } from "@/lib/service-schema";
import { repairVideoNodes } from "@/lib/video-schema";

/**
 * Renders a page's own JSON-LD schema, pulled from the WordPress ACF
 * `seoSchemaData` field (see lib/seo.js → getPageSchemaByUri). Rendered near
 * the bottom of the page (before the footer). Renders nothing when the page
 * has no schema value.
 *
 * The stored value is normally a full <script type="application/ld+json">…</script>
 * block (possibly several). We extract the JSON body of each block and re-emit
 * it inside a clean React <script>. If the value has NO <script> wrapper, we
 * treat the whole value as the JSON body and wrap it — so the schema is always
 * valid even when the editor pasted only the JSON.
 *
 * Product nodes are always dropped (this site sells services). On pages listed in
 * lib/service-schema-data.js the old Service nodes are replaced by one generated
 * Service (see lib/service-schema.js).
 *
 * FAQPage markup is built from `faqs`, the items the page shows; a FAQPage stored in
 * WordPress is ignored (see lib/faq-schema.js).
 *
 * @param {{ uri: string, description?: string, faqs?: object[] }} props - WP path with trailing slash,
 *   e.g. "/ai-in-ecommerce-solutions/". `description` is the fallback page
 *   description for the generated Service (Yoast's is preferred).
 */
/**
 * Recursively delete every `aggregateRating` from a parsed JSON-LD node. The
 * per-page CMS schema (e.g. a Product) often carries its OWN aggregateRating,
 * which is self-assigned review markup the site no longer emits (lib/site-schema.js
 * carries none), so we strip it out of the per-page schema here.
 */
function stripAggregateRating(node) {
  if (Array.isArray(node)) {
    node.forEach(stripAggregateRating);
  } else if (node && typeof node === "object") {
    delete node.aggregateRating;
    Object.values(node).forEach(stripAggregateRating);
  }
}

/**
 * Escape raw control characters that sit INSIDE a JSON string literal.
 *
 * WordPress editors paste schema with real newlines/tabs inside string values,
 * which is invalid JSON — `JSON.parse` throws "Bad control character in string
 * literal". That used to make us give up and emit the block untouched, so its
 * aggregateRating survived and duplicated the site-wide one (and Google got
 * malformed JSON-LD). Escaping them first makes the block parseable so it can be
 * cleaned and re-emitted as valid JSON.
 */
function escapeControlChars(text) {
  let out = "";
  let inString = false;
  let escaped = false;
  for (const ch of text) {
    if (escaped) {
      out += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\") {
      out += ch;
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      out += ch;
      continue;
    }
    const code = ch.charCodeAt(0);
    if (inString && code < 0x20) {
      out += ch === "\n" ? "\\n" : ch === "\r" ? "\\r" : ch === "\t" ? "\\t" : `\\u${code.toString(16).padStart(4, "0")}`;
      continue;
    }
    out += ch;
  }
  return out;
}

export default async function PageSchema({ uri, description, faqs }) {
  const raw = await getPageSchemaByUri(uri);
  const managed = hasServiceSchema(uri);
  if (!raw && !managed && !faqs?.length) return null;

  const re = /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi;
  const bodies = [];
  let m;
  while ((m = re.exec(raw))) {
    const body = m[1].trim();
    if (body) bodies.push(body);
  }
  // No <script> wrapper found → the raw value is the JSON body itself.
  if (bodies.length === 0 && raw) bodies.push(raw);

  // Remove any per-page aggregateRating so it doesn't duplicate the site-wide one.
  // Two passes: parse as-is, then retry after escaping raw control characters
  // (CMS-pasted schema is frequently invalid JSON for exactly that reason).
  // A block that still won't parse is DROPPED rather than emitted: it is broken
  // JSON-LD that Google can't use anyway, and emitting it re-introduces the
  // duplicate rating. Fix the source field in WordPress and it returns.
  const state = { hasService: false };
  const cleaned = bodies
    .map((body) => {
      for (const candidate of [body, escapeControlChars(body)]) {
        try {
          const parsed = JSON.parse(candidate);
          stripAggregateRating(parsed);
          repairVideoNodes(parsed);
          const kept = cleanServiceNodes(parsed, uri, state);
          return kept ? JSON.stringify(kept) : null;
        } catch {
          /* try the next candidate */
        }
      }
      return null;
    })
    .filter(Boolean);

  // Service pages: add the generated Service unless the CMS already carries a
  // valid one (the SEO-authored city pages).
  if (managed && !state.hasService) {
    const yoast = await getYoastMetadataByUri(uri);
    const service = buildServiceSchema(uri, yoast?.description || description);
    if (service) cleaned.push(JSON.stringify(service));
  }

  const faqSchema = buildFaqSchema(faqs);
  if (faqSchema) cleaned.push(JSON.stringify(faqSchema));

  return (
    <>
      {cleaned.map((body, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Escape any stray "</script>" so the JSON can't close the tag early.
          dangerouslySetInnerHTML={{ __html: body.replace(/<\/script>/gi, "<\\/script>") }}
        />
      ))}
    </>
  );
}
