"use client";
import { useEffect } from "react";

/**
 * Pushes `event` to the GTM dataLayer when a CTA button pointing at `href` is
 * clicked. GA4 receives it once GTM has a Custom Event trigger for that name.
 */
export default function TrackButtonClicks({ href, event }) {
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.("a.btn");
      if (!link || link.getAttribute("href") !== href) return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event,
        button_location: link.closest(".special-hero") ? "hero" : "closing_band",
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [href, event]);
  return null;
}
