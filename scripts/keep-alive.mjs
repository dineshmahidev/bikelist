/**
 * Keep-alive ping script for Render free-tier web services (prevents 15-minute idle spin-down).
 * Usage: node scripts/keep-alive.mjs
 */
const URLS = [
  'https://bikelist.onrender.com/up',
  'https://financepro-api-2ofw.onrender.com/api/health',
];
const INTERVAL_MS = 12 * 60 * 1000;

async function pingAll() {
  for (const url of URLS) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
      console.log(`[${new Date().toISOString()}] ${res.status} ${url}`);
    } catch (err) {
      console.error(`[${new Date().toISOString()}] FAIL ${url}: ${err.message}`);
    }
  }
}

await pingAll();
setInterval(pingAll, INTERVAL_MS);
