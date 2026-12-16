# MEVRA: December 2026 generated-photography batch

Branch: `assets/generated-photography`, cut from `main` at 50e8fb0. Fifteen files already had uncommitted edits (upload, cart, order and media-privacy hardening, with tests). They are committed separately on the same branch.

## 1. Asset reconciliation

| | Count |
|---|---|
| Canonical plan (`image_generation_prompts.json`, PR-001 to PR-196) | **196** (the brief said 179; the repository's plan has 196) |
| Files in the ZIP | 51 images + manifest.csv + README.txt |
| Individual photographs | 35 |
| Contact sheets and preview boards (never used as product images) | 14 |
| Earlier reference boards | 2 (byte-identical to two of the contact sheets) |
| SHA-256 and dimensions verified against the ZIP's manifest.csv | 35 of 35 |
| Integrated, matched to a PR slot | 27 |
| Integrated, provisional (needs human check) | 4 (Nonpareil almonds, PR-050 to PR-053) |
| Matched to no PR slot | 3 (#1 almond bowl, used as the almonds category tile; #33 makhana lifestyle near-duplicate, used on the makhana tile and community page; #35 makhana pouch near-duplicate, not placed) |
| Rejected | 1 (#22: baked-in "Mevra" wordmark, product name and unverified claim badges such as "No Added Preservatives" and "Rich in Vitamin E") |
| On the site from an earlier batch | 1 (PR-001, desktop hero) |
| **Missing** | **164** (P0 41, P1 106, P2 15, P3 2) |

The complete 196-image library has **not** been delivered. Per-PR status: `docs/asset-registry.csv`.

### How files were mapped
The ZIP filenames carry no PR IDs; its README says the mapping was not asserted. Each canonical product prompt prescribes a distinct composition:

| Shot | Composition |
|---|---|
| 01 main | Heap in front of a windowed pouch |
| 02 detail | Edge-to-edge macro |
| 03 lifestyle | Brass-rimmed bowl on oak with chai and a reaching hand |
| 04 flatlay | Overhead spread with a brass scoop |
| 05 scale | Open palm beside a bowl |
| 06 editorial | Spill from a tipped brass measure onto sandstone |

Each image was matched by product subject and that composition. The deterministic record is `docs/generated-photo-mapping.json`.

The almond images come in pairs, and the files do not say which variety each one shows. Independence gets the only pouch and macro shots, plus the first image of each remaining pair. Nonpareil gets the second image of each pair, marked provisional. Grade claims (W320, 23/25, 4-sut) cannot be verified from any image.

### Coverage by product
| Product | Slots filled | Still procedural renders |
|---|---|---|
| Soft Kimia Dates 500 g | 6 / 6 | none |
| Cashew W320 500 g | 6 / 6 | none |
| Afghan Green Raisins 250 g | 6 / 6 | none |
| Almonds Independence 23/25 500 g | 6 / 6 | none |
| Almonds Nonpareil 250 g | 4 / 6 (provisional) | main, detail |
| Makhana 4-Sut 100 g | 3 / 6 | flatlay, scale, editorial |
| Four Seed Mix, Trail Mix | 0 / 6 | all |

Five bundles show these photographs automatically as component images.

### Optimisation
- Source: 1254×1254 PNG (the brief targeted 2048 px). Output: 1200×1200 sRGB WebP at quality 82, 51 to 395 KB per file. Downscaled only; nothing was upscaled.
- `next/image` serves responsive widths (360 to 1600) and WebP on request.
- Visual checks of all 35 individual images: no borders, no collage layouts, no watermarks. Baked-in text appears only on #22.
- Originals are kept in `source-assets/generated-2026-12/`. Each replaced render is backed up at the same path under `source-assets/replaced-renders/`.
- Re-run with `node tools/assets/ingest.mjs <unzipped folder>` (idempotent). Regenerate the registry with `node tools/assets/report.mjs`.

## 2. Missing assets and human verification

### Missing P0 (41)
| Area | PR IDs |
|---|---|
| Hero | PR-002 mobile, PR-004 alternate |
| Explainer | PR-009 graded and dated |
| Gifting banners | PR-015, PR-016 |
| B2B banner | PR-019 |
| Category heroes | PR-022, PR-026, PR-030, PR-034, PR-038 |
| Nonpareil | PR-048 main, PR-049 detail |
| Four Seed Mix | PR-078, PR-079 |
| Trail Mix | PR-084, PR-085 |
| Gifting | PR-117, PR-118, PR-119, PR-120, PR-122, PR-123, PR-125, PR-126, PR-128, PR-132, PR-135 |
| B2B | PR-139, PR-140, PR-149, PR-153 |
| Standards | PR-155, PR-156, PR-157, PR-160, PR-162, PR-164, PR-167 |
| Bundles | PR-171, PR-172 |

The 106 missing P1 and 15 missing P2 slots are listed in the CSV. Until real images arrive, the site keeps the labelled procedural renders in those slots.

### Needs a person to confirm
1. **Almond variety in PR-042 to PR-053.** Confirm whether each image shows Independence or Nonpareil. Swap files if needed and update the mapping JSON.
2. **Approval to publish AI imagery at all.** The first library's START_HERE asks for founder approval of AI images; the deck's slide 30 asks for real photography. Both questions are still open.
3. **Packaging.** The pouches in the "main" shots are blank AI concepts, not real packaging. The gallery already says "Illustrative visual. Actual pack and contents may look different."
4. **Unconfirmed compositions.** Four Seed Mix and Trail Mix recipes are marked "PROPOSED COMPOSITION - confirm with founder" in the plan.
5. **Business facts the site shows as missing.** FSSAI licence, manufacturer/packer/marketer, nutrition panels, lab reports and origin certificates. None was invented.

### Category imagery
Ten category images (tile and header for almonds, cashews, dates, raisins and makhana) and one community image are crops of the same verified originals. They are listed under `derived` in the mapping file and do **not** count towards any PR entry.

## 3. QA (17 Dec 2026, production build)
| Check | Result |
|---|---|
| Typecheck | Pass |
| Lint | 0 errors, 1 warning (unused variable in tools/render/catalogue.mjs) |
| Unit tests | 20 of 20 |
| Browser end-to-end suite | 201 of 201, against a throw-away database. Covers search, filters, cart, checkout, orders, accounts, gifting, B2B, admin roles and access |
| Production build | Pass |
| Route crawl | 216 pages: every one returns 200 except the deliberate 404 test; 381 distinct internal links, none broken; no broken images |
| Accessibility (axe-core, WCAG 2.2 AA and best practice) | 0 violations on 216 pages (before: heading order on 40) |
| Sideways overflow at 320, 375, 430, 768, 1024, 1440 and 1920 px | 0 pages (before: 36 flagged at narrow widths) |
| SEO | Every page has one H1, a unique title and a description. Canonicals are on every indexable page |
| `npm audit` (production dependencies) | 0 vulnerabilities |

Automated accessibility checks do not replace testing with a screen reader, which was not done.

### Lighthouse (mobile emulation, local machine)
| Page | Performance | Accessibility | Best practices | SEO | LCP | Blocking time | CLS |
|---|---|---|---|---|---|---|---|
| / | 63 | 100 | 100 | 100 | 3.4 s | 1,800 ms | 0 |
| /shop | 86 | 100 | 100 | 100 | 1.2 s | 570 ms | 0 |
| /collections/almonds | 95 | 100 | 100 | 100 | 2.0 s | 240 ms | 0 |
| /products/soft-kimia-dates | 83 | 100 | 100 | 100 | 2.1 s | 630 ms | 0 |
| /gifting | 87 | 100 | 100 | 100 | 1.4 s | 500 ms | 0 |
| /business | 94 | 100 | 100 | 100 | 1.6 s | 280 ms | 0 |

These are single runs on a busy laptop and vary: an earlier run of the fixed home page scored 72. Home started at 59 with 18,790 ms of blocking time. The live 3D hero is still the heaviest thing on the site.

## 4. Production readiness
**The code passes every check above. The shop is not ready to take public orders**, because these depend on the business:

| | |
|---|---|
| **Needs credentials or third parties** | Online payments (no provider is connected and nothing simulates one; cash on delivery works), email and WhatsApp providers, managed Postgres, durable upload storage, an HTTPS domain. |
| **Needs real business information** | Legal entity, address, phone, email, GSTIN, FSSAI licence, social links, nutrition panels, lab reports, grievance officer, jurisdiction, legal review. The site marks each gap instead of inventing it. |
| **Needs images** | 164 of 196 planned images. Those slots keep labelled 3D renders. |
| **Needs a decision** | Publishing AI images, and the almond variety check in section 2. |

When replacing an image under the same file name on a live site, clear `.next/cache/images`; browsers may also keep the old copy for up to 7 days.

## 5. Change log
| Area | Change |
|---|---|
| Product images | 31 photographs placed, with originals, backups, hashes and mapping kept |
| Category and community pages | 11 photographic crops |
| 3D scenes (`src/three/kit.ts`, `src/components/scene.tsx`) | Shaders compile in the background. Drawing at once had frozen the home page for many seconds on Windows. Machines without a GPU keep the still image |
| Scroll reveal (`globals.css`) | Content no longer fades in half-transparent, which failed contrast checks |
| Listings | Sort control fits 320 px screens |
| Headings | Correct order on listings, bundles, grading guide, refill and academy |
| Search metadata | No repeated grade in product titles; fuller descriptions for journal, academy, recipes, occasions and legal pages; two long titles shortened |
| Breadcrumbs | Unique keys when a category and product share a name |
| Admin | Photo previews work for unapproved submissions; the asset registry reads its status from the manifest |
| Tests | 320 px overflow and product-title checks added |
| Tools | `tools/assets/ingest.mjs`, `tools/assets/report.mjs` |
