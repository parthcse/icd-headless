"use client";

import { useEffect } from "react";

const CONVERSION = "AW-998603638/zirECP2zg88dEPb2ldwD";

/**
 * Google Ads conversion for the contact form ("Submit lead form (icecubedigital.com)").
 *
 * Render it ONLY on /thank-you/. The Google tag for AW-998603638 itself is
 * already loaded on every page by Tag Manager (GTM-K9WNLJ5), so this does not
 * load it again — it only reports the conversion. It runs in an effect, not a
 * one-shot inline <script>, so a second submission in the same visit (client-side
 * navigation back to this page) is counted too.
 */
export default function GoogleAdsConversion() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    // gtag() must push `arguments` (not an array) for the Google tag to read it.
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag("event", "conversion", { send_to: CONVERSION });
  }, []);

  return null;
}
