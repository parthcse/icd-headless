"use client";

import { useEffect } from "react";
import Script from "next/script";

const ADS_ID = "AW-998603638";
const CONVERSION_LABEL = "zirECP2zg88dEPb2ldwD";

/**
 * Google Ads conversion for the contact form ("Submit lead form (icecubedigital.com)").
 *
 * Render it ONLY on /thank-you/. It loads the Google tag for the Ads account
 * and reports one conversion each time the page is shown. The event runs in an
 * effect rather than a one-shot inline <script> so a second submission in the
 * same visit (client-side navigation back to this page) is counted too.
 */
export default function GoogleAdsConversion() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    // gtag.js reads the dataLayer queue, so it must push `arguments` itself.
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("event", "conversion", { send_to: `${ADS_ID}/${CONVERSION_LABEL}` });
  }, []);

  return <Script src={`https://www.googletagmanager.com/gtm.js?id=${ADS_ID}`} strategy="afterInteractive" />;
}
