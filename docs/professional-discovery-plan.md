# Professional discovery: 90-day organic search plan

**Objective:** Earn first-page organic Google visibility for relevant non-branded professional searches, initially in Sri Lanka. This is a target, not a ranking guarantee. Do not treat branded name queries as the primary KPI.

## Baseline and scope
- Google Search Console, Sep 8–Dec 8 2026, returned no role-related queries; low-volume queries can be hidden, so absence does not establish a ranking of zero.
- Five expertise hubs and eleven project case studies already exist. Use those pages rather than duplicate keyword/location landing pages.
- Prior Lighthouse lab test: mobile blog 43/100 and MCP article 55/100, with LCP around 14–15 s; homepage mobile 75/100. Retest after changes; field INP and Core Web Vitals are not established.
- Public search surfaced local individual portfolio competitors (adithyabandara.com, chamuditha.com, thisaraanjana.tech, rumeasiyan.com), not a verified Sri Lanka Google rank report or backlink analysis.

## Query-to-page priorities
| Hub | Primary query | Related intent |
| --- | --- | --- |
| /en/ai-engineer | AI Engineer Sri Lanka | Agentic AI engineer, RAG developer, MCP developer |
| /en/data-scientist | Data Scientist Sri Lanka | Healthcare data science, payment prediction, predictive analytics |
| /en/ai-architect | AI Architect Sri Lanka | AI solutions architect, enterprise AI architecture |
| /en/machine-learning-engineer | Machine Learning Engineer Sri Lanka | Applied ML, computer vision, model evaluation |
| /en/full-stack-developer | Full Stack AI Developer Sri Lanka | Full-stack engineering, SaaS and API development |

## Delivery milestones
1. Days 1–14: verify deployment, canonical signals, sitemap and crawlability; add contextual reciprocal article links; inspect all five hubs. Request indexing in Search Console manually if needed. Do not misuse Google's Indexing API.
2. Days 15–30: review non-branded query/page data. Improve relevant existing articles and case studies with reproducible tests, model methodology, limitations, architecture diagrams or demo links derived from verified public repositories. Measure mobile performance; reduce unnecessary decorative work.
3. Days 31–60: seek real independent citations through relevant event/competition profiles, professional communities, open-source contributions and technical articles. Use authentic attributable evidence only, with no confidential employer information. Obtain permission before submitting external posts or contacting third parties.
4. Days 61–90: identify observed queries approaching positions 11–30, improve the page that best satisfies intent, and work toward top 10 for selected specialist queries. Broader searches come later. Do not create doorway pages, buy links, use fake reviews or promise results.

## Measurement and decision rules
Weekly: compare rolling 28-day and previous 28-day Search Console data by query and page, with country segmentation when sufficient data exists. Report non-branded impressions, clicks, CTR, observed average positions, number of observed role-related queries and indexed hubs. Keep name queries separate. Where data is sparse use a 90-day window and disclose suppression/lag. Verify localized actual search positions only with a suitable rank source; public search samples are not Google rank measurements. Assess AI mentions separately and never start paid checks without approval.
- Not indexed: inspect Google-selected canonical, sitemap and actual response, then request indexing via Search Console UI when appropriate.
- Indexed but no role impressions: improve evidence and acquire relevant independent references; do not endlessly rewrite title tags.
- Impressions but low CTR: review search intent and snippet relevance.
- Position 11–30 on a meaningful query: strengthen the best matching page with genuine evidence and contextual links.
- Top 10: confirm sustained impressions and relevant organic visits, not a single personalized result.

## Execution log — December 12, 2026
- Sitemap submitted successfully in Search Console (38 discovered URLs, user screenshot); user reports submitting indexing requests for homepage and all five expertise hubs. Actual indexing remains subject to Google recrawl.
- Production smoke tests passed Dec 11 for 38 URLs and five crawler identities; no new application-code changes are needed for these checks. https://github.com/Thanuka9/Portfolio/actions/runs/48714819499
- Owned repository documentation links verified: Job Hunter to AI engineering; Sustainable Vision to ML engineering; Portfolio README to all three core hubs; ReviewRadar to its case study, data science hub and technical article; Kapruka Flow to its MCP technical article. These are not independent referring domains.
- First outreach prospects (no messages sent): AI Tinkerers Colombo (https://colombo.aitinkerers.org/), Agentic AI Foundation Sri Lanka (https://aaifsl.org/), Colombo AI Conclave (https://aiconclave.lk/). Check current speaker call eligibility and propose a reproducible Kapruka Flow demonstration or a technical model-evaluation talk. No claimed affiliation, award or endorsement.
- Proposed talk: 'Building a multilingual MCP shopping agent with deterministic budget constraints'. Demonstrate intent parsing, cart planning and visible tool calls using public project code and synthetic inputs. Seek an editorial project link only where useful to attendees; obtain user approval before outreach.
- Search Console final query/page rows for Nov 12–Dec 9 report no professional role terms; volume, localized rankings and independent backlink counts not established. No paid rank or keyword checks initiated.

## Technical release controls
Branch, typecheck, build, SEO smoke checks and live rollout verification before claiming success. Preserve existing functionality and privacy restrictions. Old .careers redirect configuration exists but DNS/ownership remains external; do not alter records without access. Mobile decorative animations are a separate optimization, not a ranking guarantee.

Reference: https://developers.google.com/search/docs/essentials ; https://developers.google.com/search/docs/fundamentals/seo-starter-guide

## Execution log — December 26, 2026

The December 26 private Search Console review identified early visibility for the core AI engineering hub and two healthcare search opportunities within positions 11–30. Prioritize the matching existing pages. Sparse observations do not establish stable rankings or localized Sri Lankan placement.

- Preserve existing URLs and metadata on the AI Engineer hub; add specific traceability and retrieval evidence from the public Job Hunter README. Align the full-stack hub's title with its actual AI projects.
- Improve the healthcare research article and case study with a concise title, reciprocal links, reported model-comparison values and explicit distinctions between bill-level prediction and aggregate forecasting. Add a validation checklist framed as future work, not completed experiments. Correct the relative MAE reduction and avoid unverified deployment or privacy-compliance claims.
- Defer the article chart library until a chart approaches the viewport; render chart data as a native table even before hydration, and keep it available if a plot fails. Load the existing assistant on first click; retain a lightweight launcher. Remove article entrance blur and simplify mobile translucent panels. No dependency changes.
- Baseline production Next.js build reported 224 kB first-load JS for article detail routes (blog listing 126 kB). Compare the optimized build using the same environment and disclose that these are bundle estimates, not mobile Lighthouse or field LCP. Run typecheck, build and the strengthened production-HTML smoke test; verify interactive behavior on a real mobile browser before assuming performance improved.
- The new domain root returned HTTP 308 to /en. Both legacy .careers hosts returned upstream-connection HTTP 503 during a public check; verify registrar ownership, DNS and hosting forwarding separately. Existing Next.js legacy redirect remains in place; it does not help until the host reaches the deployment.
- Independent authority remains unverified. A practical next contribution is a publicly reproducible MCP demo using synthetic shopping requests, no real checkout or personal information, and explicit constraints/limitations. DevFest Sri Lanka main conference (Jan 3): https://gdg.community.dev/events/details/google-gdg-sri-lanka-presents-devfest-sri-lanka-2026-main-conference/ ; do not infer a speaking slot, submit an application or claim affiliation without approval.
