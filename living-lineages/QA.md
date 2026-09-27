# PETRI v0.5 — validation report

UI release: 0.5. Ecology and phenotype rules: unchanged 0.4.

## Results actually executed for this release

187 checks passed in the included result files:

| Suite | Passed | Method |
|---|---:|---|
| Core regression | 15 | Node.js, unchanged v0.4 core |
| Visible-phenotype regression | 16 | Node.js, unchanged genotype mapping |
| Responsive UI / touch interaction | 138 | Chromium 144, inline set_content, emulated devices |
| Local recovery logic | 9 | Chromium with in-memory IndexedDB test double |
| Offline shell worker | 9 | Node VM with mock Cache API / fetch |

The two API-double suites are NOT physical-device persistence or offline-install tests.

## Responsive coverage

320×568 @2, 390×844 @3, 430×932 @2, 768×1024 @2, 820×1180 @2,
1024×768 @2, 1194×834 @2, 844×390 @2, and 1440×1000 @1.
The tests cover landscape and portrait layouts, visible gene/family tabs,
large anatomical portraits, Menu sections, and 130% type scaling. No horizontal
page/menu overflow or runtime errors remained in these checks. The very-short
landscape layout intentionally hides the species-card row; its inspector test
uses the same public selection path, not a tap on a hidden control.

All nine layouts produced the same full-state fingerprint after exactly 120
ticks of the same seeded run. Inspection, anatomy drawing, tabs and UI scaling
preserved that state. The core suite separately checks fixed-step replay and
snapshot restoration. The view layer's camera clamp changes no world coordinates.

Touch interactions cover actual emulated tap placement and synthetic multi-pointer
pinch/drag sequences. Neither gesture irradiates while the mutation tool is armed.
Single-shot placement returns to Watch; Repeat is explicit; undo restores the
previous state. File validation, confirmation/cancellation, fullscreen rejection,
compatibility drawing, simulated safe-area insets, rotation, and opaque-origin
storage denial were exercised. File sharing uses a mocked supported Web Share API;
the actual iOS share sheet was not available.

Recovery tests cover exact-state writes, unchanged-state suppression, paused
intervention changes at an unchanged tick, validation, an explicit resume prompt,
no overwrite while that prompt is pending, and exact resume. They do not establish
that a browser will keep data indefinitely, or finish a write while being killed.

Worker tests cover static-only precaching, bounded old-cache cleanup, online and
offline response selection, icon sizes, non-GET / other-origin exclusion, and a
helpful missing-cache response. They do not establish installability on iOS.

## Unverified and blocked

Actual iPhone, iPad, Safari and Safari WebKit rendering were NOT tested. An attempt
to install Playwright WebKit failed because the available download mirrors could
not be resolved (EAI_AGAIN); the log is included. Chromium in this environment
also rejects URL/file navigation with ERR_BLOCKED_BY_ADMINISTRATOR, so the tests
inject the generated HTML into a page using set_content. No policy restriction
was bypassed. A hosted Safari load, native touch/keyboard behavior, Home Screen
installation, real IndexedDB persistence, offline startup, and thermal/memory
behavior still require device validation. No public deployment is included.

A previously supplied long legacy suite did not finish within the execution
window. Its old result files are not included or counted as new test evidence.
No fresh multi-hour ecology balance sweep was performed; no balance change is
intended in this release. The existing v0.4 ecosystem limitations still apply.

## Exact preserved modules

- core.js SHA-256: `a73188c78cc0e807fd2886bc377b9fa3c8872893b9d191c2e55f1e32ff40f201`
- phenotype.js SHA-256: `2091606ce27837ddd482901e759ccfbfbf66437040d72345999cf9dce41c4058`

Both match the supplied v0.4 source byte for byte. v0.4 run files load without
changing their rules, genomes, food or ancestry. All screenshots are browser
captures of the supplied 12-minute example state in the v0.5 UI, not generated
concept art or newly measured evolutionary outcomes.
