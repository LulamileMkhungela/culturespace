# Culture Space

**Culture Space** is a South African culture and heritage platform: a curated shop, a journal, and a home for future Culture Space TV and language-learning experiences.

> *Wear your roots. Know your story.*

## Product experience

- **282-item catalogue** across clothing, knitwear, footwear, accessories, beadwork, home & living, pottery, art, music, sport and cultural goods.
- **Shop browsing** uses five product groups with optional product-type filters, a Culture Space movement/style hierarchy, culture/language facets and team filters. Sport and discipline filters are nested under Culture / language rather than Quick browse. A single-select year/period dropdown shares the results toolbar with live search. It offers researched cultural-history periods plus calendar years from **1980 through 2026 inclusive, ascending**, and defaults to **2026**. Numeric years match exact item-year metadata when present and also match explicitly tagged cultural eras; timeless `Traditional / Heritage` items remain relevant across years. This is year/era relevance, not a claim about manufacture date. Historical movement periods return only explicitly tagged products. “All years” includes every catalogue item, including undated and pre-1980 items. Facet counts are direct matching-product counts. Men, Women, Kids and Unisex remain distinct.
- **Live shop search** filters products as the shopper types and suggests matching cultures, product groups, product types, Culture Space subcategories and historical periods. Selecting a suggestion applies the corresponding filter; searches cover catalogue names, descriptions, stories, tags and culture/style labels.
- **Cautious sport facets:** the 2026 reference hierarchy includes professional football, cricket, netball, rugby and basketball competitions with their team rosters. Competition and team counts are clearly distinguished from catalogue matches. Reference membership never becomes product metadata: sport results require explicit product sport/team/competition associations and exact catalogue-year matches. An announced 2026/27 roster may appear as a reference snapshot before its season starts, but it does not make a 2026 product association. Brand associations are not inferred; archive results still depend on the selected brand and applicable year/era relevance matching explicit catalogue metadata.
- **Brand & heritage archive** with a 28-label filter. Archive listings are enquiry-only: stock, sourcing, authenticity, price and delivery must be confirmed before any sale. Brand names are identifiers, not claims of official collaboration or current inventory. The research pass did not establish a verifiable South African apparel label for “Navara”, so it is not listed as a confirmed brand.
- **Product pages** with image gallery, size/colour selection, culture notes and story; normal listings can be added to the local cart, while archive listings offer an enquiry flow.
- **Persistent cart and wishlist**, responsive navigation, quick search, category/era tiles and mobile filters.
- **Checkout options:** Yoco hosted card checkout, cash/card on delivery, and WhatsApp order confirmation when a verified business number is configured.
- **The Journal**, About, Contact/FAQ, newsletter preview, and Culture Space TV / Learn sections.

The interface uses a warm editorial palette, South African heritage motifs and local image assets. Product discovery takes cues from the supplied references: Old School's collection-led merchandising, MAXHOSA AFRICA's story-rich product detail, local maker marketplaces' cultural specificity, UI UX Pro Max's design-system guidance, and the DESIGN.md format from VoltAgent. These references informed the direction; their code and assets were not copied.

## Sports-season reference data

`src/data/sport-seasons.js` keeps researched competition membership separate from the product catalogue. Selecting a sport and exact calendar year can reveal a dated roster snapshot; the upcoming 2026/27 SA20 roster is surfaced from 2026 as a future reference because it was announced in that year. Sport-product results remain strict exact catalogue-year matches, and choosing a season team or competition never creates a product match. Outside sport browsing, calendar-year results can also include explicitly tagged culture-era and timeless heritage items. Lists are snapshots, not live standings or promises about a future season.

- **Football:** 2026/27 PSL top two tiers and cups use the [PSL season calendar](https://www.psl.co.za/news/article/5615294-psl-confirms-the-202627-season-calend), [MTN8 quarter-final field](https://www.psl.co.za/news/article/5615384-mtn8-quarterfinal-tickets-now-on-sale), [Carling Knockout last-16 fixtures](https://www.psl.co.za/news/article/5616364-carling-knockout-cup-last-16-fixture) and [Motsepe Foundation Championship fixtures](https://farpost.co.za/2026/07/29/nfd-fixtures-released-new-club-name-confirmed-and-status-deal-collapses). Only Gauteng’s ABC Motsepe streams are represented: [Stream A table](https://inqaku.com/leagues/view?season_id=17711&stream_id=27999) and a [Stream B table snapshot](https://diskizone.com/MatchDetails/MatchDetails?matchId=3273336); Stream B is secondary-source evidence and is marked for rechecking. The 2026 Hollywoodbets Super League streams follow SAFA’s [opening-festival results](https://www.safa.net/general-news/safa-and-hollywoodbets-host-a-successful-inaugural-womens-football-festival/), [September stream report](https://www.safa.net/general-news/city-lads-ladies-register-first-win-of-the-season-in-the-hollywoodbets-super-league/) and [late-season fixtures](https://www.safa.net/caf/tears-of-joy-and-agony-await-in-mpumalanga-amplified-festival/). The earlier [12 May iDiski Times preview](https://www.idiskitimes.co.za/super-league/official-2026-hlwb-schedule-announced/) assigns UJ/Ezemvelo and Copperbelt/Richmond to the opposite streams; the snapshot follows SAFA’s later in-season reporting.
- **Netball:** the 2026 Telkom Netball League divisions and separately labelled invitational sides follow [Netball South Africa’s 2026 roster](https://netball-sa.org.za/the-wait-is-over-tnl-2026-is-here/).
- **Cricket:** 2026/27 men’s Division 1, Division 2 / 3-Day Series, and YesPlay Pro20 Cup pools use [CSA division lists](https://cricket.co.za/domestic-division/division-1-men/), [CSA Division 2](https://cricket.co.za/domestic-division/division-2-men/), [domestic fixtures](https://www.cricket.co.za/domestic-cricket-south-africa/) and [Pro20 coverage](https://www.cricket.co.za/super-8s-spots-up-for-grabs-in-final-round-of-yesplay-pro20-cup/). CSA’s current Division 2 team profile uses the name [Wenbro Impalas](https://cricket.co.za/domestic-team/wenbro-impalas/); an [earlier CSA notice](https://cricket.co.za/limpopo-and-mpumalanga-awarded-first-class-status/) used “Limpopo Impalas.” The current women’s Pro Series snapshot is sourced to [CSA coverage](https://www.cricket.co.za/champions-and-challengers-reset-as-hollywoodbets-pro-series-returns/). The six-team [Betway SA20 Season 5 roster](https://www.sa20.co.za/teams) is an announced 2026/27 reference, with fixtures starting in January 2027 ([official schedule](https://www.sa20.co.za/news/betway-sa20-season-5-fixtures-announced)).
- **Basketball:** the 2026 men’s BNL and women’s WBNL season references use the [official BNL site](https://bnlsa.com/) for the season/finals and [2026 standings snapshots](https://www.afrobasket.com/south-africa/basketball-league-bnl_2026.aspx); the women’s roster snapshot is [secondary-source data](https://www.afrobasket.com/South-Africa/basketball.aspx?women=1) and marked for rechecking.
- **Rugby:** 2026 SA Cup and Currie Cup divisions, plus the South African 2026/27 URC franchises, use [SA Rugby’s SA Cup](https://springboks.rugby/tournaments/sa-cup), [Currie Cup Premier Division](https://springboks.rugby/tournaments/carling-currie-cup-premier-division), [Currie Cup First Division](https://springboks.rugby/tournaments/carling-currie-cup-first-division) and [URC](https://springboks.rugby/tournaments/vodacom-united-rugby-championship) competition pages.

## Cultural movement taxonomy

`src/data/culture-space-subcategories.js` contains the verified Culture Space subcategories, spelling variants, timeline options and source notes. Product matching requires an explicit movement tag or association; timeline filters are cultural-history links, not product manufacture dates.

- **Pantsula:** sources describe roots in the 1950s–60s, establishment in the 1970s and broader dominance in township youth culture in the 1980s. The period filters surface the 12 catalogue items explicitly tagged Pantsula. See [Impilo Mapantsula](https://lifeinprogress.ch/assets/Uploads/PANTSULA-1-WEB-VERSION.pdf), the [Fowler Museum at UCLA](https://fowler.ucla.edu/a-look-back-pantsula-4-lyf-popular-dance-and-fashion-in-johannesburg/) and [The Guardian](https://www.theguardian.com/stage/2018/oct/08/pantsula-dance-south-africa-via-kanana).
- **Kwaito:** academic sources place its youth-culture rise in post-apartheid South Africa without establishing one precise start year. The 1990s timeline filter returns only products explicitly tagged Kwaito. See Gavin Steingo’s [peer-reviewed study](https://collaborate.princeton.edu/en/publications/south-african-music-after-apartheid-kwaito-the-party-politic-and-/) and Tuulikki Pietilä’s [study of the “Kwaito Nation”](https://www.tandfonline.com/doi/abs/10.1080/03007766.2011.634097).
- **Izikhothane / Zikhothane:** there is no consensus on an exact emergence year; researchers trace the practice as far back as 2005 in East Rand townships. The subcategory is searchable, but no existing product is tagged to it. See [The Conversation’s research-based history](https://theconversation.com/izikhothane-a-deeper-history-of-a-south-african-youth-subculture-where-luxury-items-are-trashed-214164).
- **Amabhinca / Mabhinca:** the academic study describes a contemporary Zulu township subculture but gives no precise start year. A separate 2021 report documents public media visibility from 2017; that is a visibility milestone, not an origin date. No current catalogue product is reliably tagged to this movement. See the [African Identities study](https://www.tandfonline.com/doi/full/10.1080/14725843.2024.2324108) and [The Purpose report](https://thepurpose.co.za/history-repeats-itself-as-amabhinca-continues-to-fly-high-flag-of-maskandi/).
- **Potshwa:** remains omitted for now because searches found no reliable source identifying the intended movement or spelling; no category or date is inferred.
- The former catalogue title “Amabhinca Xhosa Heritage Print Dress” conflicted with the research: Amabhinca is described as a contemporary Zulu township subculture, whereas the product is tagged Xhosa/umbhaco. The visible product name and copy have been corrected to Xhosa heritage, and it is not counted as an Amabhinca item.

## Tech stack

- React 18, Vite and React Router
- Node.js and Express API
- Yoco Checkout API (server-side checkout creation and signed webhook confirmation)
- LocalStorage for the browser cart and wishlist
- JSON order file for this prototype (`server/orders.json`)

## Run locally

```bash
npm ci
cp .env.example .env
npm run dev
```

The Vite app runs on port `5173` and proxies `/api` to the Express server on port `4000`.

```bash
npm test
npm run build
```

To serve the production build locally, run `npm run build` followed by `npm start`.

## GitHub Pages deployment

The `Deploy Culture Space to GitHub Pages` workflow builds the Vite frontend with the `/culturespace/` project-site base path and publishes the static `dist` output. The repository's Pages deployment source must be **GitHub Actions** in Settings → Pages. Most client-side routes use hash URLs on GitHub Pages, such as `/culturespace/#/discover`. The Journal and its story detail pages are also pre-rendered as static HTML at clean URLs such as `/culturespace/stories/` and `/culturespace/stories/language-of-beads/`; use those URLs with Figma or other importers that do not execute JavaScript, because URL fragments are not sent to their fetchers. If an importer does not follow directory URLs, use the explicit file `/culturespace/stories/index.html`. A generated `404.html` fallback also redirects older clean-path links. Local Express deployments retain normal browser routes. GitHub Pages only hosts the frontend; the Express order and checkout API must be deployed separately before accepting orders.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `PORT` | Express port; defaults to `4000`. |
| `YOCO_SECRET_KEY` | Server-only Yoco Checkout API key (`sk_test_...` or `sk_live_...`). Never expose it as a `VITE_*` variable. |
| `YOCO_WEBHOOK_SECRET` | Yoco signing secret (`whsec_...`) used to verify payment events. |
| `PUBLIC_BASE_URL` | Canonical public site URL. Required as HTTPS for production Yoco checkout. |
| `VITE_WHATSAPP_NUMBER` | Optional verified business number, international digits without `+`. Leave blank until confirmed. |

With no Yoco key, **non-production** environments use a clearly labelled demo payment flow. Demo confirmation and cancellation are disabled in production. A live checkout is rejected unless both Yoco secrets and an HTTPS `PUBLIC_BASE_URL` are configured.

## Yoco flow

1. The server validates contact/address data, product IDs, variants, stock and the current catalogue prices; it recalculates shipping and totals rather than trusting the browser.
2. The server creates the checkout through Yoco and redirects the customer to Yoco's hosted payment page.
3. Returning to the site's success URL does **not** mark an order paid. The order page polls briefly while the webhook is verified.
4. `POST /api/webhooks/yoco` checks the untouched request body, versioned HMAC-SHA256 signature, timestamp freshness and available order/amount/currency details before recording payment. Invalid signatures are rejected; transient persistence errors return a retryable 5xx.

Configure Yoco to send Checkout API payment notifications to `https://<your-domain>/api/webhooks/yoco`. Keep both Yoco secrets on the server. Do not enable live payments until the webhook is registered and tested with Yoco's test credentials.

## Order API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check. |
| `POST` | `/api/orders/cod` | Create a cash/card-on-delivery order. |
| `POST` | `/api/orders/whatsapp` | Create a WhatsApp-confirmation order. |
| `POST` | `/api/checkout/yoco` | Create a Yoco checkout or local demo order. |
| `GET` | `/api/orders/:id` | Retrieve an order using its unguessable order ID. Response is marked `no-store`. |
| `POST` | `/api/orders/:id/confirm-demo` | Confirm a pending demo payment in non-production only. |
| `POST` | `/api/orders/:id/cancel` | Cancel a pending demo payment in non-production only. |
| `POST` | `/api/webhooks/yoco` | Verify and process Yoco payment events. |

## Before a commercial launch

This repository is a working prototype, not a complete production commerce operation. Before taking live orders:

- Replace the JSON order store with a transactional database and add authenticated order/admin tools; the file store is not suitable for multi-instance deployments.
- Confirm real stock, prices, product photography, licensing, brand permissions and cultural attribution. Keep source-on-request archive items out of direct checkout until confirmed.
- Configure and test Yoco keys/webhooks and the canonical HTTPS domain; review delivery pricing and returns/privacy terms against actual operations.
- Connect a real newsletter and contact workflow. Newsletter signups in this preview are stored only in the current browser; the contact form opens the visitor's email app.
- Set the verified WhatsApp number only when supplied by the Culture Space team. With no number set, WhatsApp opens its general share flow.

## Socials

- Instagram: [@culturespacesa](https://www.instagram.com/culturespacesa/)
- Facebook: [Culture Space SA](https://www.facebook.com/culturespacesa/)
