# Throttled-load spot check

Run against the synchronized `production/` static site in a clean browser context at 390 × 844, with cache disabled and Chromium network emulation at 400 kbit/s down, 200 kbit/s up, and 250 ms RTT. Resource totals include HTML, CSS, JS, fonts, and images transferred for this viewport.

| Initial language | Requests | Transferred | DOM ready | Load event | LCP | CLS | Failed requests |
|---|---:|---:|---:|---:|---:|---:|---:|
| English | 10 | 164,046 B | 2.56 s | 3.93 s | 2.94 s | 0.00035 | 0 |
| Persian | 13 | 313,207 B | 2.56 s | 6.89 s | 2.57 s | 0.0272 | 0 |

The Persian-only full logo is 100,458 B and the exact flag is 2,395 B; neither is requested on an initial English visit. All resources are same-origin/local. This is a repeatable lab spot check, not a production-host guarantee.
