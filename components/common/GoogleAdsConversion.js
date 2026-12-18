import Script from "next/script";

const ADS_ID = "AW-998603638";

/**
 * Google Ads tag snippet requested by the SEO team for /thank-you/ ONLY —
 * render it nowhere else. Same as their snippet:
 *
 *   <script async src="https://www.googletagmanager.com/gtm.js?id=AW-998603638"></script>
 *   <script>
 *     window.dataLayer = window.dataLayer || [];
 *     function gtag(){dataLayer.push(arguments);}
 *     gtag('js', new Date());
 *   </script>
 *
 * It does NOT send a conversion event, so it does not record a lead by itself.
 * (Tag Manager GTM-K9WNLJ5 already loads this Ads tag site-wide.)
 */
export default function GoogleAdsConversion() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-ads-gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
    </>
  );
}
