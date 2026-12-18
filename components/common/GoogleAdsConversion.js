import Script from "next/script";

const SEND_TO = "AW-998603638/zirECP2zg88dEPb2ldwD";

/**
 * Google Ads lead conversion for /thank-you/ ONLY — render it nowhere else.
 * The Ads tag (AW-998603638) is already loaded site-wide, so this adds just the
 * event snippet from the SEO team:
 *
 *   <!-- Event snippet for Submit lead form(icecubedigital.com) conversion page -->
 *   <script>
 *     gtag('event', 'conversion', {'send_to': 'AW-998603638/zirECP2zg88dEPb2ldwD'});
 *   </script>
 *
 * The only addition is a guard that defines gtag() if the site-wide tag has not
 * already done so, so the event can never throw "gtag is not defined".
 */
export default function GoogleAdsConversion() {
  return (
    <Script id="google-ads-conversion-event" strategy="afterInteractive">
      {`if (typeof gtag === 'undefined') {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){dataLayer.push(arguments);};
}
gtag('event', 'conversion', {'send_to': '${SEND_TO}'});`}
    </Script>
  );
}
