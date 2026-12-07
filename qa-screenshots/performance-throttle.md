# Throttled-load spot check

Run against the synchronized `production/` static site in a clean browser context at 390 × 844, with cache disabled and Chromium network emulation at 400 kbit/s down, 200 kbit/s up, and 250 ms RTT. Resource totals include HTML, CSS, JS, fonts and images requested for this viewport.

| Initial language | Requests | Transferred | DOM ready | Load event | LCP | CLS | Failed requests |
|---|---:|---:|---:|---:|---:|---:|---:|
| English | 10 | 161,863 B | 2.57 s | 3.84 s | 2.96 s | 0.00035 | 0 |
| Persian | 13 | 359,234 B | 2.57 s | 7.74 s | 2.58 s | 0.0272 | 0 |

The Persian-only supplied logo SVG is 148,668 B; the exact flag is 2,395 B. Neither is requested on an initial English visit. All resources are same-origin/local. This is a repeatable lab spot check, not a production-host guarantee.
