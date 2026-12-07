# Final polish performance spot-check

**Run:** Chromium at 390 × 844 px, cache disabled, 400 kbit/s download, 200 kbit/s upload, 250 ms RTT. This is a browser spot-check against the local static site; resource-byte totals are uncompressed response bodies (not transfer-encoded byte counts).

| Language | Requests | Response bytes | LCP | CLS | Failed requests |
|---|---:|---:|---:|---:|---:|
| English | 11 | 175,110 B | 3.11 s | 0.000 | 0 |
| Persian | 13 | 365,911 B | 2.70 s | 0.026 | 0 |

All requests were local. English uses the new 6,570-byte supplied mobile logo. Persian retains the previous supplied 148,668-byte mobile logo. A first-render language-pending state now prevents the English fallback copy from flashing before persisted Persian text is applied; no external runtime requests or additional libraries were introduced.
