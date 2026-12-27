# Changelog

All notable changes to **TryVit** are documented here.

Format based on [Keep a Changelog](https://keepachangelog.com/).
This project uses domain-specific categories aligned with the food database domain.
Adheres to [Semantic Versioning](https://semver.org/).

> **Commit convention:** [Conventional Commits](https://www.conventionalcommits.org/) —
> see [Commit Message Convention](#commit-message-convention) below.

---

## [Unreleased]

### Frontend

- Redesign the app dashboard around search, scanning, recently opened products,
  and saved collections, with responsive layouts and EN/PL/DE content. Keep
  saved-allergen warnings and explicit unavailable evidence; replace home swap
  recommendations and browsing-derived health charts with label-reading guidance.
- Recognize saved favorites and custom lists without product history, retain
  cached dashboard content after failed refreshes, and offer local retry actions.

### Documentation

- Define the prospective Phase 5A.3 route-migration lab-release methodology: exact
  five-run mobile/desktop cohorts, mobile LCP median/p75 gates, mandatory visible
  outlier classification, unchanged Route-JS regression policy, and explicit
  separation from post-launch field Core Web Vitals; evaluate the retained Cycle 3
  cohort without rerunning it.
- Seal the Phase 5A.3 landing Revision Cycle 2 replacement and preserve its rejected
  first candidate separately; retain exact Linux visual, social-preview, motion,
  cross-browser, Route-JS, CI/security, and five-run Lighthouse evidence with a
  truthful `REVISE` disposition for strict mobile performance and 390 px geometry.
- Add the Phase 5A.3 PR 1 source-bound landing evidence packet, including complete
  light/dark, localization, reflow, no-JavaScript and motion media; retained Lighthouse
  samples; rejected font trials; public trademark-similarity screening; and the
  separately governed visual-baseline/route-JS acceptance boundary.
- Document the bounded Phase 5A.3 landing-governance prerequisite, stable route identity,
  readiness-aware metadata/structured-data truth table, and the requirement that draft
  landing PR `#1301` remain untouched until the base-owned judge is merged and certified.
- Record Eric's approved Phase 5A.2 Checkpoint 2 decisions and PR `#1295` squash
  lineage; mark Phase 5A.0–5A.2 complete as non-production gates; preserve the later
  typography, production-performance, localization, legal, accessibility, device, and
  scanner review boundaries; and identify Phase 5A.3 as next planned but separately
  authorized.
- Add the Phase 5A.2 Checkpoint 1 human-selection handoff, candidate and identity
  coverage ledger, blinded-review protocol, validation/performance limits,
  source/artifact inventory, originality/licensing boundary, two independent
  scorecards, review synthesis, and Eric's recorded Source Fold/Evidence Register
  conditional hybrid alongside the immutable 35-file review-evidence package.
- Document the Phase 5A.0f private service-worker response boundary, targeted
  legacy-cache migration, offline fallback, and guarded account-switch proof.
- Record the synchronized Phase 5A.0e five-run Lighthouse and route-JavaScript
  baseline, traced performance causes, deterministic product accessibility
  defects, and the narrow remediation/verification boundary.
- Document the Phase 5A.0d authoritative route-JavaScript, five-run Lighthouse,
  lab-versus-field, and deterministic seven-image visual-baseline protocol,
  including the reviewed exact-head Linux evidence, immutable image hashes, and
  truthful current performance/accessibility debt.
- Document the Phase 5A.0c backend-independent public-provider topology,
  EN/PL/DE request-locale and `html[lang]` contract, landing Server Component
  boundary, anonymous-share degradation, and removal of the public visual-test
  Supabase adapter.
- Add the Phase 5 master experience audit, Living Label design-system
  blueprint, staged implementation roadmap, and complete 54-route / 181-component
  supporting inventory.
- Document the deterministic PostgreSQL data-quality report, metric semantics,
  threshold policy, and intentional baseline-update workflow.
- Reconcile stale documentation references across project docs: update outdated QA/check-count references to current documented values, switch API registry references in `API_CONVENTIONS.md` and `FRONTEND_API_MAP.md` to count-neutral wording, clarify pipeline folder terminology in `copilot-instructions.md`, and mark the stale Next.js upgrade note in `SECURITY.md` as resolved (#1147)

### CI

- Isolate the PR Gate's duplicate warn-only npm audit in a bounded non-required job so
  registry latency cannot cancel the required TypeScript and ESLint context; retain the
  dedicated dependency-audit workflow as the blocking HIGH+ dependency-change gate.
- Keep renderer source-equivalence mutation fixtures distinct from the moving
  authoritative runner baseline, allow a bounded heterogeneous-host wrapper
  budget, and verify Batch 3 public Polish/German routes in locale-specific
  guarded browser contexts.
- Replace copy-based landing identity in the base-owned Route-JS harness with exact
  pathname plus a unique nonvisual marker on the owned main boundary, retaining the
  +10 KiB-or-5% thresholds and all safety/cleanup semantics.
- Add one loopback-only service-worker browser project that proves protected
  content cannot cross logout/account boundaries while every existing visual
  and Lighthouse project retains its service-worker block.
- Replace the false-zero Bundle Size Guard with cold route-specific gzip,
  shared/owned and base/head regression evidence; add five-run guarded public
  and local-authenticated Lighthouse reports plus immutable Linux visual gates.
- Keep the local-authenticated browser gates fail-closed while enabling only the
  loopback Realtime service and exact derived `ws:` CSP source required by the
  existing feature-flag subscription; retain deterministic cleanup and no
  hosted fallback.
- Add a versioned data-quality report and regression gate to deterministic DB
  QA, with JSON/Markdown artifacts and one source of truth for confidence
  thresholds.

### Security

- Update frontend and Python dependencies to patched releases, including Next.js
  `16.5.2`, Sentry `10.75.2`, `urllib3` `2.8.1`, and `soupsieve` `4.0.1`; add
  lockfile floor tests and record the remaining build-time and development-only
  findings in `docs/SECURITY_AUDIT.md`.
- Make the shared Turnstile widget load explicitly and fail closed when the Cloudflare
  script or widget cannot initialize, with localized status announcements and an
  in-place retry that never logs, renders, or persists the challenge token.
- Record the bounded production Turnstile attestation attempt: the temporary admin-only
  route was removed after neither Codex browser nor foreground Edge initialized the
  widget; no token, backend verification, signup, or data mutation occurred.
- Resolve both vulnerable development-only `js-yaml` lockfile branches with compatible
  patched releases, and record both still-open no-patch `extract-zip` alerts
  (`#94` / `GHSA-jmr9-qjv8-65gv` and `#102` / `GHSA-7pqw-9j4j-h8q3`) as the
  same non-invoked browser-download path under TryVit's pinned Playwright/LHCI launcher.
- Restrict 84 privileged administration/operations routines and 21 operational
  relations to `service_role`, with final-schema pgTAP and blocking QA checks
  covering anonymous and ordinary authenticated callers.
- Default `/auth/signup` to a localized invitation-only private-beta state,
  fail auth callbacks closed to the existing recovery path, and retain one
  dormant self-service signup contract that delegates a fresh Turnstile token
  directly to Supabase Auth exactly once.
- Resolve Google controls from hosted Supabase Auth capabilities,
  preserve only normalized `/app` redirect intent across password, OAuth, and
  recovery flows, and keep unknown provider/configuration state fail-closed.

### Fixed

- Version explicit Open Food Facts nutrition bases as `off-observations-v2`,
  preserving unknown for missing/malformed/conflicting declarations and adding a
  hash-bound, reversible existing-source refresh path without altering v1 history.
- Withhold unproven scores from scan-found, sharing, metadata, Open Graph, and
  structured-data surfaces; replace percentage-health claims with explicit
  TryVit Score deltas; gate comparison export/public sharing on field evidence;
  neutralize legacy public list/comparison links; and emit checksum-valid GTIN
  properties while preserving evidence-gated detailed comparisons.
- Make personalized health warnings fail closed when condition-relevant evidence is
  incomplete, match canonical `gluten` allergen tags, and restore active-only,
  region-preferred deterministic barcode matching with explicit cross-country results.
- Replace the placeholder contact address with the monitored TryVit issue tracker and
  withhold affirmative score, confidence, and traffic-light guidance whenever required
  product provenance is provisional or unavailable.
- Wire existing field-level product provenance into product, scan, and comparison
  surfaces; preserve missing nutrition as unavailable evidence; withhold rankings when
  source/freshness evidence is invalid; and expose retryable personalized-allergen
  lookup failures instead of silently treating them as empty.
- Fail product health and alternative-comparison surfaces closed when evidence is
  unavailable, keep missing confidence explicit, and treat application-level list,
  watchlist, and saved-search write failures as real failures with truthful rollback
  feedback and retryable state.
- Route protected HTML/RSC, same-origin APIs, and configured-Supabase GETs
  through a first-match NetworkOnly service-worker policy; replace broad cache
  deletion with targeted private-cache migration and precache the offline page.
- Resolve 6 React Compiler violations (Phase 1 of 2): `static-components`
  in `lists/page.tsx`, `purity` in `scan/page.tsx`,
  `preserve-manual-memoization` in `settings/account/page.tsx`, and
  `refs` violations in `scan/submit/page.tsx`, `AdminHydrator.tsx`, and
  `scan/page.tsx` (×2). Promote 4 of 5 React Compiler lint rules from
  `warn` to default `error` level. The remaining `set-state-in-effect`
  rule (17 pre-existing violations) stays at `warn` and is tracked for
  Phase 2 cleanup. (#1063)

### Changed

- Complete the approved folded-register rollout across Scanner and activity,
  Settings, recipes, ingredients, achievements, anonymous shared views, Learn,
  legal, offline, and forbidden surfaces; preserve evidence-gated scoring,
  truthful unavailable states, privacy boundaries, and existing mutations.
- Extend the approved folded-register product language across product detail, evidence,
  nutrition and alternatives, compare and saved comparisons, watchlist, lists, and list
  detail; preserve unavailable/provisional states, mutation rollback, and evidence-gated
  recommendations while removing partial list-preview health averages.
- Roll the approved folded-register visual system through the authenticated app shell,
  navigation, onboarding, Search, Categories, and shared product records while keeping
  product evidence provisional whenever source confidence is unavailable.
- Replace the generic auth card/illustration treatment with one responsive
  Source Fold account-access system across login, invitation entry, password
  recovery, and reset; retain light/dark, reduced-motion, forced-color,
  autofill, password-manager, and localized EN/PL/DE behavior.
- Rename `frontend/src/middleware.ts` → `frontend/src/proxy.ts` and
  exported function `middleware()` → `proxy()` per Next.js 16 deprecation.
  Eliminates the `middleware.ts` deprecation warning at build time.
  Behavior is identical; matcher unchanged. The unrelated Supabase SSR
  helper at `frontend/src/lib/supabase/middleware.ts` is **not** affected
  (it is a separate `@supabase/ssr` client factory). (#1062)

### Documentation

- Reconcile QA suite/check count drift in `CURRENT_STATE.md` and
  `copilot-instructions.md` to match `RUN_QA.ps1` registry ground truth:
  **49 suites / 776 checks / 20 negative tests** (#1061)

### CI

- Wire `scripts/check_doc_drift.py` (90-day freshness threshold) into
  **Repo Hygiene Verify** for `push`, `schedule`, and `workflow_dispatch`
  events (skipped on `pull_request` — age-based drift is cron-scoped) (#1028)
- Wire `scripts/check_migration_conventions.py` into **Repo Hygiene Verify**
  in forward-only mode: new `--files` flag restricts the check to migrations
  added/modified in the PR diff, avoiding a mass-backfill of ~163 legacy
  headers (#1027)
- Wire `scripts/check_migration_order.py` into **Repo Hygiene Verify** and
  skip `_TEMPLATE.sql` so the template is no longer flagged as an
  ordering violation (#1026)
- Enforce `scripts/check_doc_counts.py --strict` as a CI gate in the
  **Repo Hygiene Verify** workflow so future doc count drift fails the build
  (#1024)
- Tighten `check_doc_counts.py` QA check regex with a `MIN_QA_CHECK_TOTAL = 100`
  threshold to skip per-function sub-counts (e.g., `governance_drift_check`'s
  "8 checks across…"), eliminating false positives (#1023)

### Security

- Revoke `PUBLIC EXECUTE` from `api_submit_product` and
  `api_admin_get_submissions` — write-path + admin functions now require
  `authenticated` or `service_role` (#1021)

### Documentation

- Reconcile count drift across repo — 49 QA suites, 776 QA checks, 20 negative
  tests, 228 migrations aligned between filesystem, `copilot-instructions.md`,
  `CURRENT_STATE.md`, `RUN_QA.ps1`, and `qa.yml` (#1022)

### Added

- Epic #920 — Country-Aware Scanner & Submission Pipeline: 12 issues (#921–#932),
  10 new migrations, `gs1_country_hint()` GS1 prefix → country utility,
  `scan_country` + `suggested_country` columns, region-preferred product matching,
  country-aware quality scoring, cross-country analytics views
  (`v_cross_country_scan_analytics`, `v_cross_country_ean_candidates`,
  `v_submission_country_analytics`), admin mismatch badges, 3 new QA checks
  (view_consistency 13→16), frontend country propagation for scan/submit flows

### Fixed

- Populate `nutri_score_source` for all products — pipeline now sets source
  alongside label, backfill migration covers 8,204 existing scored products
  (7,462 `off_computed` + 742 `unknown`), QA checks 21–22 pass (#893)

### Documentation

- Health-goal personalization design spec (`docs/HEALTH_GOAL_PERSONALIZATION.md`) —
  goal taxonomy (3-tier: condition-driven safety, goal-driven preference, generic
  wellness), personalization model comparison, recommended threshold-warnings +
  highlight-layer model, MVP scope, privacy & GDPR Art.9, copy safety guidelines,
  phased implementation plan, 15 follow-up issues identified (#892)
- ADR-010: Ingredient Language Model — English canonical identity reaffirmed,
  `ingredient_translations` fallback chain documented, source-language text
  trade-offs acknowledged, 5 follow-up issues identified (#890)

### Added

- User product submission UX: scan-miss CTA (`ScanMissSubmitCTA`) shown when
  barcode not found, contributor badge (`ContributorBadge`) displaying tier
  (bronze/silver/gold) based on approved submissions, missing-product CTA on
  category pages linking to submit flow, TanStack Query hooks for submission
  history and contributor stats (`useSubmissionHistory`,
  `useContributorStats`, `useSubmitProduct`). Full i18n coverage (en/pl/de)
  (#867)
- Scheduled weekly data refresh orchestrator (`pipeline/orchestrate.py`):
  `PipelineOrchestrator` class sequences OFF API fetch → SQL execution →
  ingredient enrichment → scoring for all categories per country. Supports
  `--dry-run`, `--stale-only`, `--category` filters, JSON execution reports
  to `pipeline/reports/`. GitHub Actions weekly cron workflow
  (`data-refresh.yml`) with `workflow_dispatch` manual trigger (#866)
- Scoring band distribution materialized view (`mv_scoring_distribution`) for
  10K scale monitoring: pre-aggregated Green/Yellow/Orange/Red/Dark Red bands
  per country and category with product count, percentage, avg/min/max/stddev
  scores. Integrated into `refresh_all_materialized_views()` and
  `mv_staleness_check()`. 12-check non-blocking QA suite
  `QA__scoring_distribution.sql` monitors band concentration, empty bands,
  cross-country divergence, and category dominance (#865)
- Automated retailer product scrapers for PL and DE markets:
  `BaseScraper` ABC with robots.txt compliance, 2s rate limiting, retry logic
  (5xx/429 backoff), CSV export; `BiedronkaScraper` (bfrisco.pl, 16 categories)
  and `REWEScraper` (rewe.de, 17 categories); CLI entry point `pipeline/scrape.py`;
  GitHub Actions weekly workflow; DB migration adds 'scraper' source_type.
  Includes 35-test pytest suite (#863)
- Batch SQL generation for 10K scale: pipeline splits large category runs
  (>batch_size products) into multiple batch files per step (01, 03) with
  independent transactions, stale file cleanup, batch progress headers.
  `--batch-size` CLI flag, backward compatible (≤100 products → single file).
  Includes 26-test pytest suite and structure checker support (#864)
- CSV bulk import tool (`pipeline/csv_importer.py` + `pipeline/csv_import.py`)
  for multi-source 10K expansion: validates EAN checksums, nutrition caps,
  cross-field constraints, formula injection defense, deduplication by name and
  EAN, groups by (category, country), generates standard pipeline SQL via
  `generate_pipeline()`. Includes CSV template and 25-test pytest suite (#862)
- Raise scale guardrails for 10K+ products per country: products 15K→25K,
  nutrition_facts 15K→25K, product_ingredient 200K→250K, ingredient_ref
  10K→15K, product_allergen_info 50K→75K, source_nutrition 30K→50K,
  product_field_provenance 150K→250K (#858)
- Add 7 new food categories to `category_ref`: Pasta & Rice, Soups,
  Coffee & Tea, Frozen Vegetables, Ready Meals, Desserts & Ice Cream,
  Spices & Seasonings (sort_order 23–29, not yet populated) (#858)
- Seed 37 `product_type_ref` entries for 7 new categories (4–6 subtypes +
  "other" fallback per category) (#858)

### Documentation

- Reconcile CURRENT_STATE.md with live data: update branch, SHA, open issues
  (16→1), recently shipped PRs, CI gate status, key metrics snapshot
- Reconcile copilot-instructions.md counts: QA checks 752→756 (15 locations),
  migrations 199→203 (2 locations), pgTAP table 10→17 entries, §3 tree updated

- Scoring band distribution investigation (ADR-009): confirmed formula is correct,
  empty Red/Dark Red bands reflect catalog composition not calibration deficiency.
  Added SCORING_METHODOLOGY.md § 2.10 with observed distribution data. No formula
  or band changes needed (#779)

### Fixed

- Allowlist transient Supabase 502/504 Gateway Timeout errors in CI quality gate
  (console + network errors). Locally, 5xx still fails audits. Fixes flaky
  category-detail test on `/app/categories/dairy`

### Changed

- Tighten calorie back-calculation QA tolerance from ±35% to ±20% per EU FIC
  Regulation 1169/2011 energy value guidance. All 9 previously-documented
  outliers resolved by prior data enrichment (#780)

- Redesign dashboard with HealthSummary (avg TryVit score + band distribution),
  QuickWinCard (swap suggestion for worst product), compact RecentlyViewed list,
  and NewUserWelcome onboarding CTA. Add 18 i18n keys (en/pl/de), 50 tests
  across 5 files (#787)

- Search results now appear instantly as-you-type with 300ms debounce (≥ 2
  chars) — no longer requires pressing Enter or clicking the Search button.
  Explicit submit still works for immediate results (#786)

- Standardize skeleton loading screens — rewrite `ProductProfileSkeleton` to
  match current 2-column grid layout with progressive disclosure, replace all
  `animate-pulse` Tailwind classes with unified `.skeleton` CSS shimmer in
  `ProductHeroImage` and `HealthWarningsCard`, add grid layout test (#789)

### Fixed

- Regenerate all 74 Playwright screenshot baselines — fix 18 broken renders
  (public learn pages, login/signup, admin panels) that were blank or showing
  error states. Screenshots now capture correct content after recent UI fixes
  (#789, #790, #803). Add new P09-learn-tryvit-score screenshot (#794)

- Fix QA CI broken on main — qualify `digest()` as `extensions.digest()` in
  `formula_source_hashes` seeding so pgcrypto works in CI's bare `postgres:17`
  containers where `extensions` is not in `search_path`. Migration
  `20260316000500_fix_digest_extensions_schema.sql` (#773)
- Fix CI `DB Integrity` check — add `ALTER DATABASE postgres SET search_path TO
  public, extensions;` before migration loop in `qa.yml` so `pgcrypto` functions
  resolve correctly in CI's bare postgres container (#773)

### Changed

- Bump 9 frontend dependencies to latest minor/patch: `@sentry/nextjs` 10.40→10.42,
  `@supabase/supabase-js` 2.98→2.99, `@supabase/ssr` 0.8→0.9,
  `lucide-react` 0.574→0.577, `react-hook-form` 7.71.1→7.71.2,
  `@upstash/redis` 1.36.2→1.36.4, `autoprefixer` 10.4.24→10.4.27,
  `postcss` 8.5.6→8.5.8, `@types/node` 22.19.11→22.19.15 (#775)

### Documentation

- Reconcile `CURRENT_STATE.md` with live data — product counts, issue inventory,
  milestones M29–M34, CI status, key metrics (#774)

### Data

- Expand 3 underpopulated DE categories — Plant-Based & Alternatives (16→19),
  Snacks (26→29), Cereals (33→36). OFF API data availability ceiling reached;
  these are the maximum validated German products available. Total DE active
  products: 1,222. EAN coverage: 2,595/2,595 (100%) (#778)

---

## [0.2.0] — 2026-03-09

### Fixed

- Fix enrichment SQL generator portability: replace hardcoded `ingredient_id`
  integers with name-based JOINs on `ingredient_ref`. Unified
  `_gen_resolved_ingredient_batch()` and `_gen_unresolved_ingredient_batch()`
  into single `_gen_ingredient_batch()` that always resolves IDs via
  `JOIN ingredient_ref ir ON lower(ir.name_en) = lower(v.ingredient_name)`.
  Updated `check_enrichment_identity.py` guard to validate both product_id
  and ingredient_id portability. Added 21 new tests in
  `test_enrichment_portability.py`. Root cause of production enrichment gap
  (68% of products missing ingredient data after deploy)

- Fix `api_get_score_history()` CASE type mismatch that crashed when a product
  had more than one history entry — `CASE types numeric and text cannot be
  matched` caused by mixing `->>` (returns text) with a numeric variable in
  CASE branches. Added explicit `::numeric` casts. Migration
  `20260316000100_fix_score_history_case_type.sql` (#620)

### Added

- Add Oils & Vinegars and Spreads & Dips categories for Poland: ~150 new
  products (75 per category) via OFF API pipeline; fix `_dedup()` for
  case-insensitive identity_key matching; add cross-category identity_key
  collision resolution (step 0c) to sql_generator.py; fix `mv_staleness_check()`
  source count bug (was counting deprecated product ingredients as stale);
  2 new migration files; 12 new product_type_ref entries; frontend i18n updates
  (en/pl/de); QA NutriRange expected categories updated for oils/spreads (#594)

### Testing

- Comprehensive Playwright E2E suite for M18-M22 features: 4 new functional
  spec files with 34 tests — product journey (TryVit Score display, progressive
  disclosure, cross-country links, user actions), comparison sharing (grid,
  empty state, save/share flow, public shared view), recipe nutrition (browse
  filters, detail, score badge, ingredient-product linking), search cross-country
  (search basics, autocomplete, country switching, result isolation). All files
  auto-matched by existing `functional` project in Playwright config (#622)

### Tests

- Add pgTAP test suite `score_history_functions.test.sql` — 30 tests covering
  `api_get_score_history` (response keys, values, trend detection, empty history,
  reformulation detection, limit parameter) and auth-error branches for
  `api_watch_product`, `api_unwatch_product`, `api_get_watchlist` (#620)

- Add 17 schema contract assertions for score history and watchlist objects
  (`product_score_history`, `user_watched_products`, 5 API functions,
  `trg_record_score_change` trigger) in `schema_contracts.test.sql` (#620)

### Documentation

- Update COUNTRY_EXPANSION_GUIDE.md for DE full market graduation: DE status
  from "micro-pilot (51 chips)" to "full parity (1,066 products, 19
  categories)"; mark all §2.4/§2.5 prerequisites as complete; update pipeline
  naming examples to match reality (`chips-de/`, `dairy-de/`); update §8
  roadmap table with actual product counts; add §12 "Lessons Learned from DE
  Expansion" with process recommendations, statistics, and pitfalls (#606)

### Added

- Enrich all 1,066 DE products with ingredient and allergen data from Open Food
  Facts API: 2,445 new ingredient_ref entries, 13,676 product_ingredient links,
  2,490 allergen/trace declarations; fix `enrich_ingredients.py` to strip
  `en:yes` language prefixes from OFF vegan/vegetarian fields; expand
  `ci_post_enrichment.sql` from 5 to 19 DE categories with explicit
  `p_country := 'DE'` to prevent score_category defaulting to PL; update
  Coca-Cola Zero QA anchor range (4→13, legitimate enrichment shift from 8
  additives + concern_score=70); DE data completeness average 99%, confidence
  1,017 high / 49 medium / 0 low (#603)

- Expand Germany (DE) from 5 to 19 categories via OFF API pipeline: add 14 new
  DE category pipelines (Alcohol, Baby, Breakfast & Grain-Based, Canned Goods,
  Cereals, Condiments, Frozen & Prepared, Instant & Frozen, Meat, Nuts Seeds &
  Legumes, Plant-Based & Alternatives, Sauces, Seafood & Fish, Snacks) with
  ~650 new products; normalize brand casings across 67 pipeline SQL files to
  eliminate case-duplicate brand_ref entries; update QA multi-country consistency
  check to allowlist all 19 DE categories (#600)

### Scoring

- Implement v3.3 nutrient density bonus — protein and fibre credit that reduces
  unhealthiness score by up to 8 points. New `compute_unhealthiness_v33()` (11
  params: adds `p_protein_g`, `p_fibre_g`) and `explain_score_v33()` (returns 10
  factors). Tiered bonus: protein (0/15/30/40/50 at 5/10/15/20g) + fibre
  (0/10/20/35/50 at 1/3/5/8g). Weight −0.08, penalty weights unchanged (sum
  1.00). All 1,279 products re-scored. v3.2 retired in scoring_model_versions.
  Migration `20260315001900`. QA: 4 new determinism checks, 2 new engine checks,
  all 31 formula anchor ranges updated, view consistency check updated (10
  factors). Docs: SCORING_METHODOLOGY.md v3.3, copilot-instructions §14 (#608)

### Added

- Notification preferences settings page: push notification toggle (moved from
  privacy page), score change alert toggle, notification frequency selector
  (immediate / daily digest / weekly digest); new migration
  `20260315001800_notification_preferences.sql` adds `notification_score_changes`
  and `notification_frequency` columns to `user_preferences`; updated
  `api_set_user_preferences` (9-param, backward-compatible) and
  `api_get_user_preferences` to surface new fields;
  `queue_score_change_notifications()` now respects user preferences with 5/24h
  rate limit; `api_get_pending_notifications()` filters by frequency window;
  QA push suite 14→17 checks; pgTAP plan 9→15; schema contracts plan 262→264;
  15 Vitest tests for new page; i18n keys in en/pl/de (#617)

### Changed

- Update all scoring QA suites for v3.3 scoring formula with nutrient density
  bonus (protein + fibre): QA\_\_scoring\_formula\_tests.sql 31→35 checks (4 new
  v3.3-specific tests including nutrient density bonus validation and v3.3↔v3.2
  parity), QA\_\_scoring\_determinism.sql 17→21 checks (4 new pure-function tests
  for v3.3 floor, bonus ceiling, parity, and band coverage), QA\_\_scoring\_engine.sql
  updated to validate v3.3 as active version with 10 factors and weight sum 0.92,
  QA\_\_view\_consistency.sql updated for 10-factor score\_breakdown, all 16 anchor
  product regression ranges recalibrated for v3.3 nutrient density impact (#613)
- Update score explanation API and UI for v3.3 nutrient density factor:
  `api_score_explanation()` now returns `nutrient_bonus` object with protein/fibre
  component breakdown; ScoreBreakdownPanel renders green nutrient density bonus
  section; ScoreRadarChart shows 10th axis with green accent; positive warnings
  for good protein (≥10g) and fibre (≥3g); learn page and i18n updated for
  10-factor model (#611)
- Re-score all 1,671 active products with v3.3 nutrient density bonus (protein +
  fibre credit); 1,667 products unchanged, 4 DE products drifted within expected
  range (max |Δ|=5); updated 11 QA regression anchor ranges and copilot-instructions
  anchor references to reflect v3.3 scores (#610)

### Data

- Scale all 20 PL categories to maximum OFF API capacity: 1,198 active PL
  products (up from 1,027), 1,450 total active across PL + DE; regenerated
  pipeline SQL for all 20 categories with `--max-products 95`; added
  post-pipeline fixup steps for calorie back-calculation validation, zero-calorie
  macro correction, brand casing normalization, orphan junction cleanup, and
  Żabka reclassification reason backfill (#593)
- Validate protein/fibre backfill readiness for v3.3 nutrient density bonus:
  audit confirms 100% non-NULL coverage for both `protein_g` (1,671 products)
  and `fibre_g` (1,671 products); pipeline SQL generator and OFF API client
  already include both fields in extraction and upsert; `compute_data_completeness()`
  already includes both in its 15-checkpoint system (#609)

### Tests

- DE QA validation suite: fix multi-country consistency checks 1 and 10 (stale
  `compute_unhealthiness_v32` calls → upgraded to v33 with `_g` param suffix,
  `p_protein_g`/`p_fibre_g`, and LATERAL subquery for `additives_count`); add
  5 DE scoring anchor regression tests (Ritter Sport ≈48, Alpro Sojadrink ≈8,
  Chipsfrisch ≈25, Wildlachsfilet ≈3, Instant-Nudeln ≈55); scoring formula
  checks 35→40, multi-country checks catalog 13→16 in RUN_QA.ps1 (#602)
- Add 2 QA checks to nutrition ranges suite (18 → 20 checks, total 733 → 735):
  protein_g NULL coverage < 5% threshold and fibre_g NULL coverage < 10%
  threshold — required for v3.3 nutrient density bonus (#609)

### Documentation

- Update copilot-instructions and EAN docs for PL+DE expansion: 2,264 active
  products (1,198 PL + 1,066 DE across 19+19 categories), 273 deprecated,
  2,261/2,264 EAN coverage (99.9%), 2,898 ingredient refs, 2,872 allergen/trace
  declarations across 769 products, 39 pipeline folders, 735 QA checks + 23
  negative tests; full §5 categories table rewrite (28→39 entries); EAN doc
  rewrite with per-country per-category coverage table (#598)
- Overhaul scoring docs for TryVit Score consumer display layer: add §2.8
  Consumer Display Layer (TryVit Score = 100 − unhealthiness, band table with
  consumer labels Excellent/Good/Moderate/Poor/Bad, rationale for higher=healthier
  inversion) and §2.9 Category Percentile to SCORING_METHODOLOGY.md; add
  consumer-facing columns to §2.6 band table; add §10.1 TryVit Score and
  regression anchor notes to SCORING_ENGINE.md; update copilot-instructions §14
  with consumer display note and dual-column band table (#591)

### Fixed

- Fix a11y color contrast ratio on scoring learn page: change `text-green-600`
  to `text-green-700` for nutrient density bonus weight display. Previous ratio
  3.14:1 failed WCAG 2.1 AA minimum 4.5:1 for small text (12px); new ratio
  ~4.79:1 passes. Fixes Playwright smoke-a11y test failure (#589)

- Fix QA data consistency check 1 (case-insensitive duplicate detection): add
  country-scoping to the JOIN condition so cross-country products with the same
  brand+name (e.g. Pepsi PL vs Pepsi DE) are not flagged as duplicates (#593)

- Remove 11 ESLint `@typescript-eslint/no-non-null-assertion` warnings across 8
  frontend files: replace `!` assertions with optional chaining (`?.`), nullish
  coalescing (`??`), type-safe index access, or defensive type guards — no
  behavioral changes, same error paths, same happy paths (#555)

- Fix nightly data integrity audit false-positive criticals: tighten
  `audit_score_band_contradictions()` thresholds to only flag truly extreme
  Nutri-Score vs unhealthiness contradictions (≥4 band gap) as critical;
  downgrade moderate disagreements (2-3 band gap) to warnings — these are
  expected for single-factor products (fruit juice, sugar, condiments) where
  Nutri-Score and our 9-factor formula legitimately disagree; eliminates all 18
  false criticals that caused persistent nightly CI exit(1) (#554)

- Provision deterministic QA fixture data for quality-gate and nightly CI
  workflows: new `seed-fixtures.mjs` script seeds 4 synthetic dairy products
  (with nutrition, allergens, ingredients) into staging Supabase via service-role
  key; `quality-gate.yml` and `nightly.yml` run the seeder before Playwright,
  capturing product IDs into `$GITHUB_ENV` for `fixtures.ts` to consume;
  removes hardcoded `QA_PRODUCT_ID` secret dependency (#553)

### Changed

- Fix documentation count drift: update 9 migration count references from 184 to
  185 across `copilot-instructions.md`, `README.md`, and
  `docs/PRODUCTION_DATA.md`; update `CURRENT_STATE.md` for session 14 (open
  issues, metrics); reorder imports in `TrafficLightStrip.tsx` (formatter, no
  functional change) (#562)

- Rename project from `poland-food-db` to `TryVit` across all source files:
  package names, app metadata, CI/CD config, documentation, i18n values, and
  test fixtures (#539); new brand identity: vitGreen `#1DB954` / vitDark
  `#0A2E1A`; PWA manifest name → `TryVit`; SonarCloud project key →
  `ericsocrat_tryvit`; GitHub repo → `ericsocrat/tryvit`; design-tokens v2.0.0
  with full TryVit colour palette replacing legacy teal `#0d7377` tokens

### Security

- Add CAPTCHA + trust integration to API gateway (Phase 3): Turnstile token
  verification for `submit-product` when trust < 50 or velocity > 3/hour;
  trust score lookup via service-role client against `user_trust_scores`;
  high-trust users (score > 80) bypass CAPTCHA entirely; graceful degradation on
  missing secret key, Turnstile API failure, or missing service-role key;
  frontend `isGatewayCaptchaRequired` + `isGatewayCaptchaFailed` type guards;
  `SubmitProductParams.turnstile_token` optional field; 11 new Vitest tests
  (60 total) (#478)
- Add Cloudflare Turnstile CAPTCHA integration for signup bot protection:
  `verify-turnstile` Edge Function (server-side token verification with graceful
  degradation), `TurnstileWidget` React component wrapper, `turnstile.ts` client
  helper lib; SignupForm now requires Turnstile challenge before submission with
  `captchaToken` passed to Supabase Auth; i18n keys for EN/PL/DE; `.env.example`
  updated with Turnstile site/secret key config; 45 Vitest tests (19 lib +
  12 component + 14 signup form) (#470)
- Add API gateway Edge Function (`supabase/functions/api-gateway/`) for write-path
  defense: JWT validation, action-based routing, in-memory sliding-window rate
  limiting (100 scans/day/user), EAN format validation, structured error responses
  with graceful degradation fallback; frontend wrapper `api-gateway.ts` with
  18 Vitest tests (#478)
- Add product submission protection to API gateway (Phase 2): `submit-product`
  action with GS1 EAN checksum validation, input sanitization (field length caps,
  forbidden character rejection), 10/day rate limiting; frontend
  `submitProductViaGateway()` with graceful degradation fallback; 14 new Vitest
  tests (32 total) (#478)
- Add telemetry and search gateway protection (Phase 4): `track-event` action
  (10K/day rate limit, event_name/device_type/event_data validation, payload size
  cap) + `save-search` action (50/day rate limit, name/query sanitization, filters
  validation); frontend `trackEventViaGateway()` and `saveSearchViaGateway()` with
  graceful degradation fallback; 17 new Vitest tests (49 total) (#478)

### Schema & Migrations

- Add Nutri-Score country applicability: `country_ref.nutri_score_official` boolean
  (DE=true, PL=false) + `products.nutri_score_source` provenance column with CHECK
  constraint (`official_label`, `off_computed`, `manual`, `unknown`); backfill 1,128
  scored products as `off_computed`, 102 UNKNOWN as `unknown`; expose in
  `api_product_detail`, `api_category_listing`, `api_score_explanation`; add
  contextual `nutri_score_note` to score explanation; +2 QA data-consistency
  checks, +3 schema-contract tests, +8 pgTAP functional tests (#353)

### CI & Infrastructure

- Add deterministic repo hygiene enforcer: `scripts/repo_verify.ps1` — 6 checks
  (root cleanliness, docs index coverage, ADR naming, migration ordering,
  no tracked artifacts, no temp files) with CI workflow `repo-verify.yml`
  on push/PR/weekly cron (#334)
- Add automated DR drill CI workflow (`.github/workflows/dr-drill.yml`): monthly
  cron + manual dispatch, ephemeral PostgreSQL 17 container, applies all migrations
  + seed + representative pipeline SQL + QA smoke subset, produces JSON report
  artifact (#333)
- Codify monitoring alerts as `monitoring/alerts.yml` (17 alerts extracted from
  ALERT_POLICY.md); add `validate-alerts.yml` CI workflow + `scripts/validate_alerts.py`
  validation script; update ALERT_POLICY.md to reference YAML as source of truth (#332)
- Add Python linter (ruff) with `ruff.toml` config and `python-lint.yml` CI
  workflow; auto-fix 22 violations, resolve remaining 7 manually; enforce on
  PRs touching Python files (#331)

### Documentation

- Add comprehensive brand guidelines (`docs/BRAND_GUIDELINES.md`): 14-section
  visual identity reference covering brand personality, color system (complete
  hex values matching design tokens), typography scale, iconography, illustration
  style, photography direction, component patterns, spacing/layout, motion/animation,
  accessibility (WCAG contrast ratios), full dark mode mapping table, co-branding
  rules, and complete asset inventory; add to `docs/INDEX.md` (#410)
- Design shield-leaf logomark (`docs/assets/logo/`): 3 SVG variants — full-color
  (brand teal gradient + white vein structure + gold accent), dark-mode (lighter
  teal gradient, dark veins, brighter gold), monochrome (`currentColor` silhouette);
  8 PNG exports (16–512px) for favicons, app icons, and social media; add Brand
  Assets section to `docs/INDEX.md` (#407)
- Create wordmark + lockup variants (`docs/assets/logo/`): 2 wordmark SVGs
  (placeholder styled text, light + dark), 4 lockup SVGs — horizontal and
  stacked compositions embedding the logomark with clear-space-governed text
  placement (light + dark variants each); complete §2 Logo Usage in
  `docs/BRAND_GUIDELINES.md` with variant table, clear space rules, minimum
  size rules, and do's/don'ts; add Logo & Brand Mark subsection to asset
  inventory (#408)
- Generate complete favicon set (`frontend/public/`): SVG favicon with CSS
  `prefers-color-scheme` dark-mode media query, multi-size ICO (16+32+48px),
  PNG favicons (16×16, 32×32), Apple touch icon (180×180 with brand logomark
  on white background); replace placeholder emoji icons in `/icons/` with
  proper branded PNGs + SVGs (192, 512px); update `layout.tsx` icon metadata
  with favicon.svg reference and standard PNG sizes (#409)
- Create GitHub social preview image (`docs/assets/banners/`): 1280×640 OpenGraph
  image with logomark, project name, tagline, 5 key stats (1,281 products, 25
  categories, PL+DE, v3.2 engine, 733 QA checks), tech stack pills, on dark teal
  gradient; SVG source + optimized PNG (53 KB); root copy for easy GitHub upload
  (#411)
- Create README hero banner (`docs/assets/banners/`): 1200×340 banner with
  logomark, project name, tagline, abstract data-visualization motif (scattered
  dots + connecting lines), tech stack footer; SVG source + optimized PNG (94 KB);
  shields.io badges row reference markdown (9 badges: build, QA, coverage,
  products, countries, scoring, license, TypeScript, PostgreSQL) (#412)
- Update PWA manifest (`manifest.webmanifest`): correct `theme_color` from
  placeholder green (#16a34a) to brand teal (#0d7377); generate dedicated
  maskable icons (192×192, 512×512) with 40% safe-zone padding on brand teal
  background; separate "any" vs "maskable" icon entries; update `layout.tsx`
  viewport `themeColor` to match (#415)
- Create OpenGraph image (`frontend/public/og-image.png`): 1200×630 PNG (43 KB)
  for social sharing previews (Facebook, LinkedIn, Slack, Discord); centered
  logomark, tagline, 4 stat cards (1,281 products, 2,995 ingredients, 20
  categories, 733 QA checks), tech stack pills, domain URL; dark teal gradient
  matching social-preview visual language; SVG source in `docs/assets/banners/`
  (#417)
- Complete brand meta tag integration in `layout.tsx`: add dual theme-color
  with `prefers-color-scheme` media queries (light=#0d7377, dark=#095456);
  add OpenGraph image reference (og:image, og:image:width/height/alt) pointing
  to `/og-image.png`; add Twitter card image; add `msapplication-TileColor` for
  Windows tile branding (#416)
- Create 20 custom food category icons with outline and filled variants (40 SVGs
  total) in `frontend/public/icons/categories/`; rewrite `CategoryIcon` component
  to use inline SVG path data with `currentColor` support instead of Lucide icons;
  add `variant` prop (`'outline' | 'filled'`); add slug aliasing for country
  variants (chips-pl/chips-de → chips); expand test suite from 22 to 65 tests
  covering variants, aliases, viewBox, and accessibility (#419)
- Design 5 achievement badge illustrations (first-scan, list-builder,
  health-explorer, comparison-pro, profile-complete) in
  `frontend/public/illustrations/achievements/`; circular medal/badge style with
  gold ring, ribbon, and brand-colored thematic center icons; CSS-driven
  locked/unlocked states (grayscale + opacity); `AchievementBadge` React component
  with `unlocked` prop, 3 size presets (32/48/96px), optional label,
  `data-achievement` and `data-unlocked` attributes; 29 Vitest tests covering
  all 5 types × 2 states, accessibility, sizing, label display, and
  utilities (#425)
- Create 8 empty-state SVG illustrations in
  `frontend/public/illustrations/empty-states/` (no-results, no-favorites,
  no-scan-history, no-comparisons, no-lists, no-products-category,
  no-submissions, no-saved-searches); flat/semi-flat style with brand palette,
  dark mode via `prefers-color-scheme` media queries, all under 2.1 KB;
  `EmptyStateIllustration` React component wrapping existing `EmptyState`
  with context-specific SVG illustrations, typed to 8 states, i18n-ready;
  39 Vitest tests covering all 8 types, alt text, actions, image dimensions,
  className passthrough, and utility functions (#423)
- Create 5 onboarding step SVG illustrations (280×280) in
  `frontend/public/illustrations/onboarding/` (welcome, country, diet,
  allergens, ready) and 3 error page SVG illustrations (240×200) in
  `frontend/public/illustrations/errors/` (404, 500, offline); brand palette
  with `prefers-color-scheme` dark mode, all under 3 KB; `OnboardingIllustration`
  component (5 steps, custom dimensions, priority loading) with 32 Vitest tests;
  `ErrorIllustration` component (3 error types, HTTP status metadata) with
  30 Vitest tests; LoadingSpinner and Skeleton components already exist (#424)
- Create 6 feature showcase card SVGs in `docs/marketing/` (400×300 viewBox):
  scoring engine (gauge + 5 factor bars), ingredient analysis (concern tier
  badges), product comparison (side-by-side grid with VS badge), allergen
  filtering (8-allergen status matrix), barcode scanner (phone mockup with
  product result card), smart search (search bar with pg_trgm + filter chips
  + fuzzy results); white card style with brand-colored border, dark mode
  via `prefers-color-scheme` media queries, all under 6 KB (#432)
- Create 3 marketing infographics in `docs/marketing/`: stats infographic
  (900×480, 12 key metrics in 3×4 grid on brand gradient — products, ingredients,
  QA checks, migrations, EANs, API functions, categories, countries, tables,
  ADRs, docs, allergen declarations); tech stack visual (900×520, 6-layer
  horizontal architecture — Frontend, Backend/Database, Pipeline, Testing,
  CI/CD, Governance — with technology pills); before/after comparison
  (900×440, split-panel red/green with 6 value proposition rows — data
  organization, health scoring, barcode scanning, ingredient transparency,
  allergen safety, product comparison); all under 9 KB (#433)
- Redesign README.md as 15-section showcase-quality layout: hero banner, 9
  shields.io badges, elevator pitch, 4 feature highlight cards (HTML table),
  comparison table, 3-column quick start with collapsible command reference,
  ASCII architecture diagram, scoring engine summary with color-coded bands,
  stats dashboard (12 key metrics), tech stack logo badges (12 tools),
  collapsible project structure, testing overview table + CI pipeline tiers,
  contributing guide, 4 collapsible documentation sections (30+ linked docs),
  license with acknowledgments, branded footer with logomark (#413)
- Harden copilot-instructions.md: rewrite §16 as discovery-driven (script-first),
  extract 240-line issue template to `.github/ISSUE_TEMPLATE/feature.md`,
  reduce from 1,668 to 1,418 lines (under 1,500 cap) (#334)
- Add `API_CONVENTIONS.md` to `docs/INDEX.md` (#334)

### CI & Infrastructure

- Add branch protection as code: `.github/branch-protection.md` documents canonical
  `main` branch protection rules (required reviews, status checks, merge strategy,
  push restrictions) with step-by-step restoration procedure (#325)
- Add structured YAML issue templates: bug report, feature request, and
  data/schema change forms with dropdowns, validation, and template chooser
  config (#324)
- Pin Python dependencies exactly with SHA-256 hashes via pip-compile; add
  `requirements.in` as human-editable source constraints (#323)

### Documentation

- Add ADR framework: `docs/decisions/` with MADR 3.0 template + 7 retroactive
  Architecture Decision Records covering PostgreSQL-only stack, scoring formula,
  country isolation, pipeline architecture, API versioning, append-only migrations,
  and English canonical ingredients (#322)

### Schema & Migrations

- Add alert escalation & query regression detection: `query_performance_snapshots` table,
  `snapshot_query_performance()` function (SECURITY DEFINER), `v_query_regressions` view,
  `v_unused_indexes` / `v_missing_indexes` / `v_index_bloat_estimate` index drift monitoring
  views, RLS Pattern B on snapshot table (#211)
- Add structured log schema & error taxonomy: `log_level_ref` table (5 severity levels with
  retention/escalation policy), `error_code_registry` table (13 starter error codes across 8
  domains), `validate_log_entry()` validation function (SECURITY DEFINER), RLS Pattern B
  (service-write / auth-read) (#210)
- Add backfill orchestration framework: `backfill_registry` table with RLS, 5 lifecycle
  functions (`register_backfill`, `start_backfill`, `update_backfill_progress`,
  `complete_backfill`, `fail_backfill`), `v_backfill_status` monitoring view,
  `scripts/backfill_template.py` Python template (#208)
- Add migration convention standard: index naming convention `idx_{table}_{columns}[_{type}]`,
  trigger domain range assignments (10–99 by domain), migration file naming format with header
  block standard, `_TEMPLATE.sql` reference template, `check_migration_conventions.py` validation
  script (133/133 naming compliant) (#207)
- Rename non-conforming triggers on `products` table: `score_change_audit` →
  `trg_products_score_audit`, `trg_record_score_change` → `trg_products_score_history`;
  all 5 products triggers now pass `governance_drift_check()` naming validation (#203)
- Add governance drift detection automation: `governance_drift_check()` master runner (8 checks),
  `log_drift_check()` with `drift_check_results` persistence table, severity levels, and
  trigger naming convention validation (#199)
- Add unified formula registry: `v_formula_registry` view, `formula_source_hashes` table,
  fingerprint columns on `scoring_model_versions` and `search_ranking_config`, auto-fingerprint
  triggers, `check_formula_drift()` and `check_function_source_drift()` sentinel functions (#198)

### Scoring & Methodology

### Data & Pipeline

### API & Backend

### Frontend & UI

- Add trust & transparency components: `TrustBadge` (data confidence level),
  `FreshnessIndicator` (data age with fresh/aging/stale thresholds),
  `ScoringVersionBadge` (formula version display), `SearchRelevanceHint`
  (match type indicator), `SourceAttribution` (expandable per-field source
  panel). All components degrade gracefully when backend data is unavailable.
  Includes i18n (en + pl), barrel export, and 70+ co-located Vitest tests (#205)

### Search & Discovery

### Security & Auth

### Testing & QA

- Add multi-country consistency & performance regression test suites:
  `QA__multi_country_consistency.sql` (10 blocking checks — cross-country scoring
  equivalence, country_ref integrity, DE micro-pilot constraints, data completeness
  parity, recomputed-vs-stored parity across all countries) and
  `QA__performance_regression.sql` (6 informational checks — CI smoke thresholds
  for search, autocomplete, category listing, product detail, score computation,
  better alternatives) (#204)
- Add scoring & search determinism test framework: `QA__scoring_determinism.sql` with 15
  pure-function checks — 5 pinned-score tests, 2 boundary tests, 2 factor-isolation tests,
  2 ordering tests, re-scoring determinism (100 iterations), explain/compute parity,
  stored-vs-recomputed parity, weight-sum verification; search stubs for #204 (#202)
- Extend `QA__scoring_engine.sql` from 17 to 25 checks: add T18-T25 for formula registry view,
  active scoring/search formulas, fingerprint population, drift detection, source hash verification,
  and auto-fingerprint trigger validation (#198)
- Add `QA__governance_drift.sql` with 8 checks: function existence, 8-check return count,
  all-pass clean state, valid severities, non-empty details, results table, logging function,
  unique check names (#199)

### Documentation

- Sync `README.md` project structure with actual repo layout: remove phantom `db/migrations/`,
  fix `chips/` → `chips-pl/` + add `chips-de/`, expand QA listing from 15 → 45 files,
  expand docs listing from 19 → 49 entries, update migration count 130 → 137, add supabase
  sub-dirs (seed/, sanity/, tests/), add pipeline/, scripts/, .github/workflows/ entries,
  consolidate duplicate supabase/ section, add missing root files (#318)
- Sync `copilot-instructions.md` §3 project layout with actual file tree: add `scripts/` directory
  (7 utility scripts), `trust/` component directory, 6 missing root files (`BACKUP.ps1`,
  `RUN_DR_DRILL.ps1`, `run_data_audit.py`, `test_data_audit.py`, `requirements.txt`,
  `.editorconfig`), 10 missing workflow files, 2 missing pipeline files (`image_importer.py`,
  `test_validator.py`), `REPO_GOVERNANCE.md` to docs listing, supabase sub-directories
  (`seed/`, `sanity/`, `tests/`, `functions/`, `dr-drill/`, `seed.sql`) (#318)
- Add `docs/REPO_GOVERNANCE.md`: 6-section governance standard covering structure rules,
  doc update checklists, root cleanliness, CI integrity, Copilot enforcement, maintenance
  cadence (#316)
- Add `copilot-instructions.md` §16 Repo Hygiene Checklist: 5 enforcement subsections
  (structural changes, API changes, root cleanliness, CI green, PR discipline) (#316)
- Fix stale QA check counts in README: 429/421 → 460 across 33 suites, add 11 missing
  suite listings to Additional Suites section (#316)
- Add `docs/ALERT_POLICY.md`: alert escalation policy with P0–P3 severity tiers,
  escalation chain, on-call rules, slow query thresholds, query regression detection
  architecture, index drift monitoring cadence and action matrix (#211)
- Add `docs/ON_CALL_POLICY.md`: on-call & alert ownership policy — alert source inventory
  (8 sources), alert-to-severity mapping matrix, acknowledgment time targets (SEV-1 through
  SEV-4 with business/off-hours/holiday rules), GitHub issue label taxonomy (severity, source,
  domain labels), quiet hours & deferral policy, ownership transfer protocol (#233)
- Add `docs/LOG_SCHEMA.md`: structured log schema specification, error code format
  (`{DOMAIN}_{CATEGORY}_{NNN}`), 8 registered domains, severity/escalation matrix,
  retention policy (0d–indefinite), domain-specific logging conventions (#210)
- Extend `docs/BACKFILL_STANDARD.md` with backfill registry reference (table schema,
  helper functions, monitoring view, RLS, script template usage) (#208)
- Extend `docs/MIGRATION_CONVENTIONS.md` with index naming convention, trigger domain range
  assignments, migration file naming format, header block standard, and link to `_TEMPLATE.sql`;
  add `scripts/check_migration_conventions.py` validation script (#207)
- Add documentation governance policy (`docs/DOCUMENTATION_GOVERNANCE.md`): ownership model with
  11 domains, 14 update trigger rules, versioning policy with frontmatter requirements,
  deprecation & archival process, drift prevention cadence, 4 health metrics (#201)
- Add migration safety & trigger conventions (`docs/MIGRATION_CONVENTIONS.md`): trigger naming
  standard, 16-trigger inventory, migration safety checklist, file template, idempotency patterns,
  lock risk analysis, rollback procedures (#203)
- Add PR documentation checklist template (`.github/PULL_REQUEST_TEMPLATE.md`) with
  6-item documentation compliance checklist (#201)
- Enrich `docs/INDEX.md` with owner issue assignments for all 40+ documents and add
  DOCUMENTATION_GOVERNANCE.md entry (#201)
- Add drift detection automation guide (`docs/DRIFT_DETECTION.md`): 8-check catalog, severity
  levels, CI integration plan, documentation freshness script, migration ordering validator,
  monthly cadence, historical results schema (#199)
- Add formula registry governance to `docs/SCORING_ENGINE.md`: unified registry view documentation,
  fingerprint-based drift detection guide, 7-step weight change protocol, weight change checklist
  template, and registered function source hashes reference (#198)

- Add incident response playbook (`docs/INCIDENT_RESPONSE.md`) with severity definitions (SEV-1–4),
  escalation ladder, communication templates, blameless post-mortem format, 6 scenario-specific
  runbooks, and SLO breach response procedures
- Cross-reference DEPLOYMENT.md emergency checklist to incident response playbook
- Add domain boundary enforcement and ownership mapping (`docs/DOMAIN_BOUNDARIES.md`) with
  13 domain definitions, shared `products` table column governance, 6 interface contracts,
  cross-domain coupling audit, verification SQL, and naming convention guide
- Add API deprecation and versioning policy (`docs/API_VERSIONING.md`) with function-name
  versioning convention, breaking/non-breaking classification, deprecation window tiers,
  response shape stability contract (v1), sunset checklist, and frontend migration template
- Cross-reference API_CONTRACTS.md to versioning policy
- Add data access pattern audit (`docs/ACCESS_AUDIT.md`) with table-by-role access
  matrix (51 tables), RPC function access analysis, 5 audit SQL templates, quarterly
  audit checklist, and initial audit results
- Add GDPR/RODO privacy compliance checklist (`docs/PRIVACY_CHECKLIST.md`) with
  personal data inventory (10 data categories), data subject rights gap analysis,
  Art. 9 health data special category assessment, data retention policy, cross-border
  transfer analysis, privacy policy content requirements, user data export/deletion
  SQL procedures, and country expansion privacy prerequisites
- Add feature sunsetting and cleanup policy (`docs/FEATURE_SUNSETTING.md`) with
  retirement criteria (6 quantitative + 5 qualitative triggers), 4-phase deprecation
  lifecycle, database object cleanup procedure, tech debt classification (4 tiers),
  feature flag expiration policy, quarterly hygiene review checklist template, and
  initial candidate audit
- Add canonical documentation index (`docs/INDEX.md`) with domain-classified map of
  all 44 markdown files across 10 domains, redundancy assessment (7 pairs investigated,
  no actual redundancy found), obsolete reference audit, removed documents tracking,
  and documentation standards (frontmatter, update triggers, add/archive procedures)
- Restructure `copilot-instructions.md` project layout: alphabetically sort docs
  listing, expand from 25 to 41 entries with 14 previously-unlisted documents
- Add RPC naming convention and security standards (`docs/API_CONVENTIONS.md`) with
  visibility prefix system (api/admin/metric/trg/internal), 16 domain classifications,
  parameter conventions, breaking change definition (6 breaking + 6 non-breaking rules),
  breaking change protocol, and naming compliance audit of all 107 functions
- Add structured API registry (`docs/api-registry.yaml`) with all 107 public-schema
  functions classified by domain, visibility, auth requirement, parameters, return type,
  and P95 latency targets (63 api_*, 7 admin_*, 10 metric_*, 7 trigger, 20 internal)
- Cross-reference API_CONTRACTS.md and FRONTEND_API_MAP.md to conventions and registry

### CI/CD & Infrastructure

---

## [0.1.0] — 2026-02-24 (Project Baseline)

> First structured release of the platform. Captures the cumulative state after
> 130 migrations, 21 pipeline folders, and full frontend implementation.

### Schema & Migrations
- 130 append-only migrations establishing full schema
- 17 tables: `products`, `nutrition_facts`, `ingredient_ref`, `product_ingredient`,
  `product_allergen_info`, 5 reference tables (`country_ref`, `category_ref`,
  `nutri_score_ref`, `concern_tier_ref`, `data_sources`), 6 user tables
  (`user_preferences`, `user_health_profiles`, `user_product_lists`,
  `user_product_list_items`, `user_comparisons`, `user_saved_searches`,
  `scan_history`, `product_submissions`)
- `analytics_events` table with 34 event types (CHECK constraint)
- `product_field_provenance` + `product_change_log` audit trail
- `freshness_policies` + `conflict_resolution_rules` + `country_data_policies`
- 24 CHECK constraints enforcing domain values
- RLS policies on all user-facing tables

### Scoring & Methodology
- Unhealthiness scoring v3.2 — 9-factor weighted formula via `compute_unhealthiness_v32()`
- `explain_score_v32()` returns JSONB breakdown of all 9 factors
- Confidence scoring (0–100) with 6 components via `compute_data_confidence()`
- Dynamic data completeness (15 checkpoints) via `compute_data_completeness()`
- `score_category()` consolidated scoring procedure
- EFSA-based 4-tier ingredient concern classification (0=none to 3=high)

### Data & Pipeline
- 1,076 active products across 20 PL + 1 DE categories
- 2,740 unique ingredients with EFSA concern tiers
- 997/1,025 EAN coverage (97.3%)
- Python pipeline: OFF API v2 → SQL generator → PostgreSQL
- 21 pipeline folders (20 PL + 1 DE), 4–5 SQL files each
- Automated ingredient/allergen enrichment via `enrich_ingredients.py`
- Data provenance tracking with source registry (11 sources)

### API & Backend
- 6 core API RPC functions: `api_product_detail`, `api_category_listing`,
  `api_search_products`, `api_better_alternatives`, `api_score_explanation`,
  `api_data_confidence`
- `api_category_overview` dashboard view
- `api_product_provenance` provenance endpoint
- `find_similar_products()` Jaccard similarity
- Materialized views with concurrent refresh and staleness detection
- `pg_trgm` + `tsvector` full-text search with GIN indexes

### Frontend & UI
- Next.js 15 App Router with Supabase auth
- TanStack Query data layer + Zustand stores
- Health profiles, product lists, comparisons, barcode scanner
- Search autocomplete, filter panel, category browse
- Onboarding flow, user preferences, settings
- Admin panel for product submissions

### Search & Discovery
- `api_search_products` with full-text + trigram search
- `api_search_autocomplete` for type-ahead suggestions
- `api_get_filter_options` for dynamic filter options
- Search synonym support for cross-language queries

### Security & Auth
- Supabase Auth with magic link + OAuth
- RLS on all user tables (preferences, lists, comparisons, scan history)
- `SECURITY DEFINER` functions with `REVOKE`/`GRANT` access control
- Security posture QA suite (22 checks)
- Feature flags with `data_provenance_ui` flag (disabled by default)

### Testing & QA
- 429 checks across 30 QA suites (all blocking)
- 23 negative validation tests (SQL injection, constraint violations)
- 232 frontend test files (Vitest + Testing Library)
- Playwright E2E tests (smoke + authenticated flows)
- pgTAP-style tests for API functions
- SonarCloud quality gates with coverage enforcement
- EAN checksum validator, pipeline structure validator

### Documentation
- 33 docs covering API contracts, scoring methodology, country expansion,
  data provenance, search architecture, UX impact metrics, and more
- Copilot instructions (§1–§15) with governance framework
- Execution Governance Blueprint (#195)

### CI/CD & Infrastructure
- PR Gate: Typecheck → Lint → Build → Unit Tests → Playwright Smoke
- Main Gate: Build → Tests + Coverage → Playwright → SonarCloud
- QA Gate: Pipeline structure → Schema → Pipelines → QA (429) → Sanity
- Nightly: Full Playwright + Data Integrity Audit
- Deploy: Manual trigger → Schema diff → Approval → Backup → Push → Sanity
- Lighthouse CI budgets (mobile + desktop)
- Dependabot auto-merge for safe updates

---

## Commit Message Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Types

| Type       | Description                                     | Examples                                                       |
| ---------- | ----------------------------------------------- | -------------------------------------------------------------- |
| `feat`     | New feature or capability                       | `feat(frontend): add health profile settings page`             |
| `fix`      | Bug fix                                         | `fix(scoring): correct prep_method weight for smoked products` |
| `schema`   | Database schema change (new migration)          | `schema(migration): add user_comparisons table`                |
| `data`     | Data changes (pipeline, backfills, corrections) | `data(pipeline): expand dairy category to 85 products`         |
| `score`    | Scoring formula or methodology change           | `score(v32): add ingredient concern tier`                      |
| `docs`     | Documentation only                              | `docs(api-contracts): document response shape`                 |
| `test`     | Test additions or changes                       | `test(qa): add 14 allergen integrity checks`                   |
| `ci`       | CI/CD workflow changes                          | `ci(build): add SonarCloud coverage upload`                    |
| `refactor` | Code restructuring (no behavior change)         | `refactor(pipeline): extract validator module`                 |
| `perf`     | Performance improvement                         | `perf(index): add GIN index for allergen search`               |
| `security` | Security-related change                         | `security(rls): add policy for scan_history`                   |
| `chore`    | Maintenance tasks                               | `chore(deps): update TanStack Query to v5`                     |

### Breaking Changes

Append `!` after type/scope for breaking changes:

```
schema!(migration): drop column_metadata table

BREAKING CHANGE: column_metadata table removed. All references must use
products.data_completeness_pct instead.
```

### Breaking Change Detection Checklist

Changes that **MUST** be flagged as breaking in commits and changelog:

- Scoring formula change (`compute_unhealthiness_v32` signature or weights)
- API RPC function signature change (parameters added/removed/retyped)
- API response shape change (columns removed from views)
- Table column removed or renamed
- CHECK constraint domain changed (e.g., new `prep_method` value)
- RLS policy changed (access pattern affected)
- Category added or removed (affects `category_ref`)
- Country activated or deactivated (affects `country_ref`)
- Migration that requires data backfill

---

## Semantic Versioning Strategy

| Version Bump      | Trigger                                                  | Examples                             |
| ----------------- | -------------------------------------------------------- | ------------------------------------ |
| **Major** (X.0.0) | Breaking API change, scoring overhaul, schema redesign   | Scoring v4.0, API v2 incompatible    |
| **Minor** (0.X.0) | New feature, new category, new country, new API endpoint | Add comparison, expand to DE         |
| **Patch** (0.0.X) | Bug fix, QA fix, data correction, docs update            | Fix scoring regression, correct EANs |

**Current version:** `v0.1.0` (pre-public-release baseline)

---

[Unreleased]: https://github.com/ericsocrat/tryvit/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/ericsocrat/tryvit/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/ericsocrat/tryvit/releases/tag/v0.1.0
