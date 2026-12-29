import { ORGANIZATION_ID } from "@/lib/site-schema";

/**
 * Repairs the YouTube VideoObject nodes stored in WordPress (schema audit, issue VD).
 * They pointed at thumbnails and a logo from the old theme (404), one embedded a
 * different video than it named, and the testimonials all had the same duration.
 */

// Real lengths on YouTube, for videos whose stored duration is wrong.
const DURATION = {
  "V-nQSTZvdyQ": "PT1M54S",
  "9e8EkgN5wTY": "PT1M44S",
  "37-FefoJpcI": "PT1M1S",
};

const YOUTUBE_ID = /(?:[?&]v=|youtu\.be\/|\/embed\/)([\w-]{11})/;

/** Fixes every VideoObject inside a parsed JSON-LD value, in place. */
export function repairVideoNodes(node) {
  if (Array.isArray(node)) return node.forEach(repairVideoNodes);
  if (!node || typeof node !== "object") return;
  if (node["@type"] !== "VideoObject") return Object.values(node).forEach(repairVideoNodes);

  const id = (YOUTUBE_ID.exec(node.contentUrl) || YOUTUBE_ID.exec(node.embedUrl))?.[1];
  if (!id) return;
  node.embedUrl = `https://www.youtube.com/embed/${id}`;
  // Keep a stored YouTube thumbnail; anything else becomes the one the page shows.
  if (!String(node.thumbnailUrl).includes(`ytimg.com/vi/${id}/`)) {
    node.thumbnailUrl = [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`];
  }
  if (DURATION[id]) node.duration = DURATION[id];
  node.publisher = { "@id": ORGANIZATION_ID };
}
