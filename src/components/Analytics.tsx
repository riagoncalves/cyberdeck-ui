import Script from 'next/script';

// Cloudflare Web Analytics: cookieless, so no consent banner is needed.
// The token comes from the build environment (set it in Netlify), so local
// and preview builds without it don't load the beacon at all.
const TOKEN = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

/** Loads the Cloudflare beacon, which also tracks client-side route changes. */
export function Analytics() {
  if (!TOKEN) return null;

  return (
    <Script
      src='https://static.cloudflareinsights.com/beacon.min.js'
      data-cf-beacon={JSON.stringify({ token: TOKEN, spa: true })}
      strategy='afterInteractive'
    />
  );
}
