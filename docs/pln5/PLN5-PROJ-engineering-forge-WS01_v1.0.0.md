PLN5-PROJ-engineering-forge-WS01 — Opening Tab: Super Sweep, Diagnosis, Upgrade Plan, Architecture & Sync
CONCEPT - NO LICENSING VALUE - NO SAFETY CLAIM STATUS: DRAFT - NOT ACCEPTED (Prepared by PLN5; requires CFO11 review, CTO1 approval, and Owner Class C gate decisions. PLN5 does not self-accept.)


________________


Document Control
Field
	Value
	Document ID
	PLN5-PROJ-engineering-forge-WS01_v1.0.0.md
	Version (SemVer)
	1.0.0 (opening tab baseline)
	Date
	2026-12-14
	Author / Planner
	PLN5 (Engineering Guild Planner / PMO)
	Mechanical Executor
	CRD8 (Hermes)
	Governance Chain
	CFO11 reviews · CTO1 approves · Owner (Caio Castilho) decides all Class C gates
	Target Repository
	https://github.com/EngineeringGuild/engineering-forge
	Local Checkout Pointer
	engineering-guild/engineering-forge @ f5ea233 (full SHA verified in reading copy: f5ea23328ea734fe9c082f3f4120430777247164)
	GitHub Disk Usage
	32701 KB (per prompt & PROJECTS-REGISTER_v0.1.0.csv)
	Last Push (Register)
	2026-11-12 (per PROJECTS-REGISTER_v0.1.0.csv & PROJECT-INVENTORY.md)
	PRJ / Portfolio ID (Dual-Tracked)
	Active Seed (v0.1.0): PRJ15 (REPO-015, priority: 2, ws: PRJ15-WS01) · Reconciled Draft Crosswalk (v1.1.0, pending Owner Gate OD-PM-01): PRJ21 (priority_tier: P3_PORTFOLIO, ws: PRJ21-WS01, client_id: CLI01, owner_col_id: COL01 / legacy seed HUM01)
	Idea / Code
	IDEA-010, code FRG
	Drive Delivery Target
	02_ENTREGAS (folder ID 1Oa32jNCZ0anHsu-ZnVN6c1EjpcPur8iY)
	CRD8 Handoff Seed
	10_COMPONENT_MASTER/t1/handoffs/PLN5-PROJECTS/ (local host directory NOT VERIFIED from Drive)
	Constraints
	Read-only diagnosis; no GitHub edits; no main writes; no force push; no Class C usurpation; no external contacts; no invented PRJ/CLI/COL/HUM numbers; uninspected items marked NOT VERIFIED.
	

________________


0. Evidence Read, Inspection Boundary & Surfaces Declaration
0.1 Primary Evidence Inspected
1. Repository Reading Copy (00_PUBLICADO/projetos/leitura/engineering-forge/):
   * engineering-forge__INDEX.md (rebuilt 2026-12-14 00:23 -0300, commit f5ea23328ea734fe9c082f3f4120430777247164, 444 indexed files across 8 text bundles).
   * All 8 text bundles downloaded and unpacked locally in sandbox for mechanical static analysis and Python test execution:
      * engineering-forge__.github__01.txt (1 file, 1,551 B)
      * engineering-forge__docs__01.txt (121 files, 1,427,666 B)
      * engineering-forge__game__01.txt (231 files, 1,419,520 B)
      * engineering-forge__legacy__01.txt (77 files, 313,614 B)
      * engineering-forge__plano__01.txt (8 files, 32,340 B)
      * engineering-forge__root__01.txt (4 files, 4,810 B)
      * engineering-forge__tests__01.txt (1 file, 10,616 B)
      * engineering-forge__tools__01.txt (1 file, 33,068 B)
2. Guild Registers & Numbering Governance (02_ENTREGAS / Drive):
   * PROJECTS-REGISTER_v0.1.0.csv
   * PROJECT-INVENTORY.md
   * PLN5-NUMBERING-PM-ARCH_v1.1.0.md
3. Prior engineering-forge Audit & Live Evidence (01_PEDIDOS / 02_ENTREGAS):
   * evidence-engineering-forge/EVIDENCE.md (captured 2026-12-09T22:48:57Z)
   * PLN5-PUP-engineering-forge.md (2026-12-09, WV16 D1)
   * Drive metadata confirming unmerged 2026-12-10 pack PLN5-CODE-engineering-forge-01-R1, PLN5-PUP-engineering-forge-TASKS.yaml, and PLN5-TESTPLAN-engineering-forge.md.
0.2 Explicitly NOT VERIFIED Boundaries
* Git bundle internals (engineering-forge.bundle, 39,564,573 B): Exceeded the 10 MB Drive download limit. Exact commit count, branch list, tag list, author timeline, and binary blob attribution inside .git history are NOT VERIFIED.
* Live GitHub repository configuration: Direct browsing of https://github.com/EngineeringGuild/engineering-forge was blocked by runtime browsing policy. Branch protection rules, open PRs/issues, GitHub Actions run logs, Dependabot/CodeQL alerts, and repository secret values are NOT VERIFIED.
* Live Cloudflare Pages / DNS / Access console state: Beyond the 2026-12-09 snapshot in EVIDENCE.md, current live HTTP headers, DNS CNAME records for forge.engguild.com, and Cloudflare Access policies are NOT VERIFIED.
* Node/TypeScript runtime execution (npm ci, vitest, tsc, oxlint, vite build): Outbound npm registry access is disabled in the read-only sandbox and no lockfile or node_modules/ exists in the reading copy. Runtime TypeScript compilation and Vitest pass/fail counts are NOT VERIFIED.
* Local CRD8 host checkout (engineering-guild/engineering-forge @ f5ea233) & seed folder (10_COMPONENT_MASTER/t1/handoffs/PLN5-PROJECTS/): Not directly readable from this Drive/sandbox session; marked NOT VERIFIED.
0.3 Operational Surfaces & Level-0 Backoffice Declaration (Surfaces Rule)
Per Guild Surfaces Rule (2026-12-09) and GSP-0019 (16_GUILD_BACKOFFICE.md), engineering-forge is a web-facing product and must maintain explicit operational surfaces:


Surface
	Current State (f5ea233 / 2026-12-09 Evidence)
	Target Guild State
	Primary Web App (Public)
	https://engineering-forge.pages.dev/ returns HTTP 200, serving a stale 3-pack build (Structures/Circuits/Machines only; missing Mechatronics, Lab, Educator, GlobalNavBar, CONCEPT notice, CSP, HSTS).
	https://forge.engguild.com/ (Cloudflare Pages custom domain + redirect from .pages.dev / engineering-forge.engguild.com), GSP-0023 compliant (_headers, security.txt, footer version stamp, CONCEPT banner).
	Guild Portfolio Card
	Absent from engguild.com/p/engineering-forge/ (PLN5-PUP-engineering-forge.md).
	Registered in Engineering-Guild/site/data/portfolio.json via .guild/project.yaml (Schema 2).
	Level-0 Backoffice (GSP-0019)
	MISSING in f5ea233 (unmerged in PLN5-CODE-engineering-forge-01-R1). App.tsx uses HashRouter with wildcard redirect * -> /, so /backoffice requires a dedicated static entry point.
	Static game/public/backoffice/index.html (noindex, fail-closed JSON feed reader consuming public/data/backoffice/*.json generated by tools/gerar_dados_backoffice.py), gated behind Cloudflare Access before public launch (Class C owner gate).
	Machine-Readable Manifests
	MISSING (.guild/project.yaml, .boss/app.manifest.yaml, robots.txt, sitemap.xml, /.well-known/security.txt all absent in f5ea233).
	Committed to repo root and game/public/, validated in CI via site_gates.py.
	

________________


1. SUPER SWEEP — Repository As-Is (f5ea233)
1.1 Structure & Footprint
Unpacking all 8 reading-copy bundles yields 444 text files, 3,213,879 bytes (~3.21 MB), and 95,471 lines:


Area
	Files
	Bytes
	Lines
	Operational Role / Notes
	(root)
	4
	4,677
	128
	README.md, package.json, cloudflare-pages.toml, metadata.json. No LICENSE, VERSION, CHANGELOG.md, SECURITY.md, or lockfile.
	.github
	1
	1,491
	66
	.github/workflows/deploy-cloudflare.yml only. No CODEOWNERS, no Python test CI, no PR template.
	docs (active)
	16
	155,470
	1,929
	00_INDEX.md..13_MASTER_PLAN_ECOSSISTEMA_E_ECONOMIA.md, PHYSICS_ENGINE_ARCHITECTURE.md, guild-standards/ESTADO_DA_GUILD.yaml.
	docs/archive
	105
	1,262,030
	43,314
	39.3% of text bytes / 45.4% of lines. Superseded 2025-blockchain-university-vision/ & Jan 2025 audit reports.
	game (config/other)
	8
	6,368
	193
	package.json, index.html, vite.config.ts, .oxlintrc.json, tsconfig*.json, README.md. No game/package-lock.json or game/public/ indexed files.
	game/src (non-test)
	172
	1,213,410
	33,193
	Active React 19 + TS SPA: components (88), physics (33), content (28), state (28), game (12), pages (11), educator (8), manufacturing (3), web3 (3), (root) (3), audio (2), backend (2), store (2) (counts include test files per subdir).
	game (tests)
	51
	186,632
	5,064
	Vitest unit/suite specs (*.test.ts, *.test.tsx) across physics, scoring, navigation, web3, etc.
	legacy
	77
	308,216
	10,327
	Archived engineering-forge-v1 (old clicker + unused MongoDB layer) and engineering-forge-docs.
	plano
	8
	31,994
	517
	TAREFAS.yaml (guild-plano/2, 17 Wave 7 tasks), QUADRO.md, BACKLOG/ metadata.
	tests
	1
	10,567
	174
	tests/test_backlog_mestre.py (9 Python unittest cases).
	tools
	1
	33,024
	566
	tools/backlog_mestre.py (copied from parque-uranio PR #1281).
	TOTAL (Indexed Text)
	444
	3,213,879
	95,471
	GitHub disk usage is 32,701 KB (engineering-forge.bundle is 39.56 MB), indicating ~29.5 MB of binary/Git-history overhead (NOT VERIFIED blob-by-blob).
	

Legacy / Archive Ratio: docs/archive/ (105 files) + legacy/ (77 files) = 182 of 444 files (41.0%), accounting for 48.9% of all text bytes and 56.2% of all lines.
1.2 Age & Activity
* Last Push: 2026-11-12 (per PROJECTS-REGISTER_v0.1.0.csv & PROJECT-INVENTORY.md), making HEAD @ f5ea233 32 days stale as of 2026-12-14.
* Decision Log Span (docs/03_DECISIONS.md): 21 recorded decisions (DEC-010-001 on 2026-06-10 through DEC-010-021 on 2026-11-04).
* Stagnation Signal: Prior WV16 deliverables (PLN5-PUP-engineering-forge.md on 2026-12-09 and PLN5-CODE-engineering-forge-01-R1 on 2026-12-10 targeting v0.2.0) remain unmerged; engineering-forge has not moved past f5ea233.
* Git Commit History / Tag Count: NOT VERIFIED (bundle > 10 MB).
1.3 Quality & Architecture Hygiene
* Product Core (game/src/): Well-structured client-side MVP with 4 playable packs (/structures, /circuits, /machines, /mechatronics), /lab sandbox, and /educator academy (game/src/App.tsx, HashRouter).
* State Split Smell: Both game/src/state/ (28 files) and game/src/store/ (2 files) exist concurrently.
* Stubbed Subsystems Presented as Real:
   * game/src/backend/syncEngine.ts: LocalFirstSyncRepository queues writes to /api/v1/{entityType} in localStorage; flushQueue(mockNetworkSuccess = true) clears the queue in memory without making any HTTP request.
   * game/src/web3/proofOfEngineering.ts & metadataGenerator.ts: No blockchain RPC or wallet integration (non-cryptographic hash only), yet VehicleNftMintModal.tsx presents NFT minting UI.
* Domain & Copy Drift: Legacy typo domain forge.guildeng.com appears 46 times across 20 files (including README.md, docs/01_VISION.md, docs/04_ROADMAP.md, docs/06_OPERATIONS.md, and game/src/web3/metadataGenerator.ts:117). Canonical target forge.engguild.com appears 0 times.
* Version String Drift: package.json and game/package.json declare 0.1.0, while game/src/components/GlobalNavBar.tsx and game/src/pages/PackSelect.tsx hardcode v3.0 (15 v3.0 matches across 10 files).
* TODO/FIXME Debt: 40 matches across 10 files (39 in docs/archive/, 1 in docs/05_MARKETING.md; 0 in game/src/).
1.4 Security & Compliance
* XSS / Unsanitized SVG Injection (HIGH): game/src/web3/metadataGenerator.ts:59 interpolates ${tel.vehicleName.toUpperCase()} directly into raw SVG markup without XML/HTML escaping, and game/src/components/VehicleNftMintModal.tsx:84 injects it via dangerouslySetInnerHTML={{ __html: svgArtwork }}.
* False Engineering Certification / Standards Misrepresentation (HIGH):
   * game/src/web3/metadataGenerator.ts:99 renders: "CERTIFIED BY ENGINEERING GUILD ORACLE • ASME / ISO COMPLIANT".
   * game/src/web3/metadataGenerator.ts:133 emits: verified_standards: ['ASME BTH-1', 'ISO 13482', 'Coulomb Static Friction'].
   * Zero occurrences of the mandatory CONCEPT - NO LICENSING VALUE - NO SAFETY CLAIM notice across all 444 files (EVIDENCE.md: concept notice in HTML: no).
* Exposed Credential in Public Git History (HIGH): docs/03_DECISIONS.md (DEC-010-007, 2026-07-19) and docs/06_OPERATIONS.md record that a hardcoded MongoDB Atlas credential (caioasc_db_user) in legacy/engineering-forge-v1 was removed from HEAD source, but remains in public Git history; owner rotation/revocation status is still pending HITL confirmation. Static scan of legacy/ confirmed all 17 remaining password matches in legacy/engineering-forge-v1 are test/placeholder strings.
* Missing Web Security Headers & Disclosure (HIGH): Live https://engineering-forge.pages.dev/ lacks Content-Security-Policy and Strict-Transport-Security (EVIDENCE.md). cloudflare-pages.toml defines [[headers]], which Cloudflare Pages ignores (it requires game/public/_headers). SECURITY.md and game/public/.well-known/security.txt are missing.
1.5 Tests & Verification State (NOT GREEN)
* Python Guild Tooling Tests (Executed Live in Sandbox):
   * Command: python3 -m unittest discover -s tests -v (run in temporary local git-initialized copy of unpacked f5ea233).
   * Verbatim Verdict:
      * Ran 9 tests in 0.420s
      * FAILED (failures=1)
      * Failing test: test_checar_nao_escreve_e_backlog_real_em_dia — AssertionError: 1 != 0 : backlog mestre: VENCIDO (rode python3 tools/backlog_mestre.py e commite)
   * Root Cause: Committed plano/QUADRO.md / generated backlog outputs are out of sync with plano/TAREFAS.yaml in HEAD @ f5ea233. Additionally, tools/backlog_mestre.py:79 executes git rev-parse --show-toplevel at import time, crashing with exit status 128 outside a .git checkout.
   * Backlog Health (python3 tools/backlog_mestre.py saude, exit 0): 0 source errors, 0 expired reservations, 17 tasks (A_FAZER: 17 — BLOQUEADA: 11, DECISAO: 1, LIVRE: 5; 0 in progress).
   * CI Gap: .github/workflows/deploy-cloudflare.yml does not run tests/test_backlog_mestre.py or tools/backlog_mestre.py --checar.
* TypeScript / Vitest Suite (game/src/**/*.test.ts(x)): 51 test files (5,064 lines) exist on disk, but runtime execution (npm run test, npm run lint, npm run type-check) is NOT VERIFIED (missing lockfile + offline sandbox).
1.6 Documentation & Versioning
* Docs Standard: Active docs/ follows GUILD-DOC-STANDARD@0.2.0 (00_INDEX.md..13_MASTER_PLAN_ECOSSISTEMA_E_ECONOMIA.md), written in PT-BR while game UI is in English (DEC-010-006). docs/00_INDEX.md, 02_ARCHITECTURE.md, and 04_ROADMAP.md still need FRG-13.1-02 updates to index docs/13_MASTER_PLAN_ECOSSISTEMA_E_ECONOMIA.md and Wave 7.
* Versioning Defects: No root VERSION, no CHANGELOG.md, no LICENSE file (despite "license": "MIT" in package.json), no SemVer release tags verified, and UI hardcodes v3.0 vs package.json 0.1.0.
1.7 Dependencies & Toolchain Drift
* Missing Lockfiles (BLOCKER): Neither package-lock.json nor game/package-lock.json exists in f5ea233, directly breaking .github/workflows/deploy-cloudflare.yml (cache-dependency-path: game/package-lock.json + npm ci).
* Node.js Version Drift: Root package.json requires >=20.0.0; cloudflare-pages.toml pins NODE_VERSION = "20.18.0"; .github/workflows/deploy-cloudflare.yml runs node-version: '22'; game/package.json declares @types/node ^24.13.2.
* Duplicate Dependencies & Bleed-Edge Ranges: matter-js ^0.20.0 and @types/matter-js ^0.20.2 are duplicated in both root package.json and game/package.json. game/package.json uses caret ranges (^) on react ^19.2.7, react-router-dom ^7.18.1, zustand ^5.0.14, vite ^8.1.1, vitest ^4.1.10, tailwindcss ^4.3.3, oxlint ^1.71.0, and tilde on typescript ~6.0.2 — without a lockfile, every install is non-reproducible.
1.8 Operational State
* CI/CD Deploy: BROKEN at f5ea233 due to missing game/package-lock.json.
* Live Site (https://engineering-forge.pages.dev/): Returns HTTP 200, but serves an obsolete 3-card deploy (per 2026-12-09 screenshots in evidence-engineering-forge/), far behind f5ea233.
* Backlog & Ownership: 17/17 Wave 7 tasks in plano/TAREFAS.yaml are A_FAZER; owner_agent in the Guild register is unassigned - PLN5 to confirm; no .guild/project.yaml or .boss/app.manifest.yaml exists, leaving the repo invisible to the Guild Hub and Level-0 Backoffice.


________________


2. DIAGNOSIS — Findings Table
ID
	Severity
	Finding
	Verified Evidence (f5ea233 / Drive)
	What Is Missing
	What Is NOT VERIFIED
	FRG-D01
	CRITICAL / BLOCKER
	CI/CD pipeline broken & live deploy stale
	.github/workflows/deploy-cloudflare.yml requires game/package-lock.json for setup-node cache and npm ci; lockfile is absent in engineering-forge__INDEX.md & unpacked tree. EVIDENCE.md + 2026-12-09 screenshots show stale 3-pack site.
	Committed game/package-lock.json (or root workspace lockfile aligned with CI), green PR CI run, and fresh Cloudflare Pages deploy.
	Exact GitHub Actions failure logs and current Cloudflare Pages deploy SHA after 2026-12-09.
	FRG-D02
	HIGH
	False ASME/ISO certification claims & missing CONCEPT banner
	game/src/web3/metadataGenerator.ts:99 ("CERTIFIED BY ENGINEERING GUILD ORACLE • ASME / ISO COMPLIANT") and :133 (verified_standards: ['ASME BTH-1', 'ISO 13482', ...]). Zero CONCEPT - NO LICENSING VALUE hits across 444 files; EVIDENCE.md confirms concept notice in HTML: no.
	Removal of all certification/standards compliance claims, mandatory CONCEPT footer/banner on all routes, and Owner decision DEC-010 on N0–N3 Web3 ladder (FRG-13.1-01).
	Whether any external user or educator has downloaded/shared generated SVG badges.
	FRG-D03
	HIGH
	XSS / unsanitized SVG injection in NFT modal
	metadataGenerator.ts:59 interpolates ${tel.vehicleName.toUpperCase()} unescaped into SVG; VehicleNftMintModal.tsx:84 renders via dangerouslySetInnerHTML={{ __html: svgArtwork }}.
	Strict XML/HTML escaping on all interpolated strings (or pure React <svg> component rendering without dangerouslySetInnerHTML) + unit test covering XSS payloads.
	Whether vehicleName is constrained upstream in all save/import paths.
	FRG-D04
	HIGH
	Exposed MongoDB credential in public Git history (rotation pending)
	docs/03_DECISIONS.md (DEC-010-007) & docs/06_OPERATIONS.md cite caioasc_db_user removed from HEAD legacy/engineering-forge-v1 on 2026-07-19, rotation pending HITL.
	Owner confirmation of credential revocation/rotation logged in docs/03_DECISIONS.md + decision on history purge vs. archival.
	Actual MongoDB Atlas cluster/user status and exact historical commit SHAs containing the credential (bundle > 10 MB).
	FRG-D05
	HIGH
	Missing web security headers, security.txt, and SECURITY.md
	EVIDENCE.md: security headers missing: content-security-policy, strict-transport-security. cloudflare-pages.toml [[headers]] is ignored by Cloudflare Pages. SECURITY.md & game/public/.well-known/security.txt absent.
	game/public/_headers (CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy), SECURITY.md, and game/public/.well-known/security.txt.
	Current Cloudflare dashboard transform rules or edge security settings.
	FRG-D06
	HIGH
	Missing Level-0 Backoffice, .guild/project.yaml, and .boss/app.manifest.yaml
	All three absent in f5ea233 (unmerged PLN5-CODE-engineering-forge-01-R1 from 2026-12-10). App.tsx uses HashRouter catching * -> /.
	Static game/public/backoffice/index.html (noindex, fail-closed JSON reader), tools/gerar_dados_backoffice.py, .guild/project.yaml (Schema 2), .boss/app.manifest.yaml, and Cloudflare Access gate (Class C).
	Live Engineering-Guild hub ingestion test once manifests are merged.
	FRG-D07
	HIGH
	Domain & portfolio misalignment (forge.guildeng.com typo)
	forge.guildeng.com appears 46 times in 20 files; forge.engguild.com appears 0 times. engguild.com/p/engineering-forge/ card missing (PLN5-PUP-engineering-forge.md).
	Owner DNS approval (Class C) for forge.engguild.com CNAME, global replacement of forge.guildeng.com in active code/docs, and portfolio card in Engineering-Guild/site/.
	Live DNS records at registrar / Cloudflare zone for engguild.com and guildeng.com.
	FRG-D08
	MEDIUM
	Python backlog verification suite FAILS at HEAD (VENCIDO)
	Sandbox run of python3 -m unittest discover -s tests -v: Ran 9 tests in 0.420s / FAILED (failures=1) (test_checar_nao_escreve_e_backlog_real_em_dia: backlog mestre: VENCIDO). Not run in GitHub Actions.
	Regenerate plano/ outputs via python3 tools/backlog_mestre.py gerar, commit in PR, and add unittest + backlog_mestre.py --checar to CI.
	Why the drift occurred between plano/TAREFAS.yaml and plano/QUADRO.md in commit history.
	FRG-D09
	MEDIUM
	SemVer, release & license governance gaps
	No VERSION, CHANGELOG.md, LICENSE (despite "license": "MIT" in package.json), or footer version stamp. UI hardcodes v3.0 (GlobalNavBar.tsx, PackSelect.tsx) vs package.json 0.1.0.
	Root VERSION (0.2.0), CHANGELOG.md, LICENSE (MIT), SiteFooter.tsx reading single-source version, and GSP-0023 site_gates.py check.
	Existing GitHub Releases or Git tags (if any).
	FRG-D10
	MEDIUM
	Toolchain & dependency drift + 32.7 MB repo bloat
	Node >=20.0.0 (package.json) vs 20.18.0 (cloudflare-pages.toml) vs 22 (CI) vs @types/node ^24.13.2. matter-js duplicated at root and game/. 41% of files are docs/archive/ + legacy/; GitHub disk usage is 32,701 KB vs 3.21 MB text.
	Pin single Node LTS (22.x) across CI/Pages/engines, deduplicate root matter-js, and audit .git large blobs in a read-only pass before any archival decision.
	Exact large binary blobs inside engineering-forge.bundle (39.56 MB) and runtime vitest/tsc/oxlint pass status.
	FRG-D11
	MEDIUM
	Register ID & Priority conflict (PRJ15/P2 vs PRJ21/P3_PORTFOLIO)
	PROJECTS-REGISTER_v0.1.0.csv lists PRJ15, REPO-015, priority: 2, ws: PRJ15-WS01. PLN5-NUMBERING-PM-ARCH_v1.1.0.md crosswalks to PRJ21, priority_tier: P3_PORTFOLIO, ws: PRJ21-WS01 (pending Owner Gate OD-PM-01).
	Owner Class C decision on OD-PM-01 (canonical PRJ numbering & priority tier) and OD-PM-02 (COL01 vs HUM01).
	Whether Engineering-Guild/registers/master/ has already been populated post-2026-12-14.
	FRG-D12
	LOW
	Stubbed backend (syncEngine.ts) & unmerged prior WV16 code pack
	syncEngine.ts flushQueue(mockNetworkSuccess = true) drops queued writes locally; PLN5-CODE-engineering-forge-01-R1 (2026-12-10) never merged.
	Explicitly label client-only offline mode in UI/docs; merge/rebase PLN5-CODE-engineering-forge-01-R1 (plus XSS fix + lockfile + backlog sync) as Wave 1 PR.
	Whether any local unpushed branch exists on CRD8 host engineering-guild/engineering-forge.
	

________________


3. Upgrade & Improvement Plan — Smallest First (WS + WV + LN)
3.1 Priority & Lane Governance Rules
* Reactor-First Precedence: Per PROJECT-INVENTORY.md and pln5_gate.py, PRJ02 (parque-uranio, P1_REACTOR) holds absolute critical-path priority and is exempt from the 5-lane cap. engineering-forge (PRJ15 / draft PRJ21) runs strictly within non-reactor portfolio lane capacity (candidate - not tabled until CTO1 schedules a lane).
* Frozen Boundary: PRJ53 (Jardim-Senorial) is FROZEN (0 lanes); zero coupling or resource diversion permitted.
* Smallest-First Execution Rule: Every PR must be atomic, mergeable on a feature branch (never direct push to main, never force push), and verified mechanically (npm ci && npm run lint && npm run type-check && npm run test && npm run build + python3 -m unittest discover -s tests -v).
3.2 Workstream (WS), Wave (WV) & Lane (LN) Plan
(Workstream IDs shown with dual-tracking: active seed PRJ15-WS01 / draft reconciled PRJ21-WS01 until Owner Gate OD-PM-01 resolves.)


Priority
	WS
	Wave (WV)
	Lane (LN)
	Package (Smallest First)
	Concrete Actions & Deliverables
	Verification Gate (DoD)
	Owner / Executor
	Gate Class
	P0 (Immediate)
	WS01
	WV01
	LN01
	Unblock CI, Lockfile & Python Backlog Sync
	1) Generate & commit game/package-lock.json (npm install --package-lock-only); 2) Align Node LTS (22.x) in cloudflare-pages.toml, package.json, and CI; 3) Deduplicate root matter-js; 4) Run python3 tools/backlog_mestre.py gerar to clear VENCIDO; 5) Add Python unittest + --checar job to CI.
	PR CI green (lint, type-check, test, build, unittest 9/9 OK, backlog_mestre --checar exit 0).
	Executor: CRD8 · Review: CFO11 · Approve: CTO1
	Class B (PR review)
	P0 (Immediate)
	WS01
	WV01
	LN02
	Security, XSS & Compliance Remediation
	1) Fix XSS in metadataGenerator.ts + remove dangerouslySetInnerHTML in VehicleNftMintModal.tsx; 2) Strip "ASME / ISO COMPLIANT" and verified_standards claims; 3) Add CONCEPT - NO LICENSING VALUE - NO SAFETY CLAIM footer/banner (SiteFooter.tsx); 4) Add game/public/_headers, SECURITY.md, game/public/.well-known/security.txt, LICENSE (MIT); 5) Log Owner confirmation of DEC-010-007 MongoDB credential rotation.
	Zero dangerouslySetInnerHTML, zero ASME/ISO COMPLIANT strings, site_gates.py passes headers & concept check, DEC-010-007 dated.
	Executor: CRD8 · Gate: Owner (DEC-010-007 rotation) · Approve: CTO1
	Class C (secret rotation) + Class B (code PR)
	P1 (Next)
	WS01
	WV02
	LN01
	Guild Manifests, SemVer & Level-0 Backoffice
	Rebase and merge PLN5-CODE-engineering-forge-01-R1 updates: VERSION (0.2.0), CHANGELOG.md, .guild/project.yaml (Schema 2), .boss/app.manifest.yaml, game/public/backoffice/index.html (noindex, fail-closed), tools/gerar_dados_backoffice.py + tests, robots.txt, sitemap.xml, favicon.svg; replace hardcoded v3.0 in GlobalNavBar.tsx / PackSelect.tsx with single-source version.
	site_gates.py green on game/dist; /backoffice/ renders locally with fail-closed behavior; SemVer 0.2.0 single-sourced.
	Executor: CRD8 · Review: CFO11 · Approve: CTO1
	Class B (PR) + Class C (Cloudflare Access gate before public launch)
	P1 (Next)
	WS01
	WV02
	LN02
	Domain, Hub Card & Doc Alignment
	1) Provision forge.engguild.com CNAME to Cloudflare Pages + redirect check; 2) Replace all 46 forge.guildeng.com typo references in active code/docs; 3) Add engineering-forge card to Engineering-Guild/site/data/portfolio.json; 4) Complete FRG-13.1-01..05 (00_INDEX.md, 02_ARCHITECTURE.md, 04_ROADMAP.md, resource sink/source table, N0–N3 decision).
	https://forge.engguild.com/ HTTP 200 with CSP/HSTS; 0 active forge.guildeng.com hits; FRG-13.1-01..05 closed.
	DNS/N0–N3: Owner · Code/Docs: CRD8 · Approve: CTO1
	Class C (DNS / domain + N0–N3 policy)
	P2 (Planned)
	WS02
	WV03
	LN01
	Repo Hygiene & Binary Bloat Audit
	Read-only audit of 32,701 KB disk footprint (git rev-list --objects --all / packfile size top-50) + consolidate game/src/state/ vs game/src/store/ + clarify syncEngine.ts offline-only boundary. (No history rewrite without explicit Owner Class C authorization.)
	Written bloat report in docs/06_OPERATIONS.md; state store unified; zero silent mock queue drops.
	Executor: CRD8 · Approve: CTO1
	Class B (audit/refactor); Class C if history rewrite ever proposed
	P3 (Deferred)
	WS03
	WV04
	LN01
	Wave 7 Ecosystem & Edge Validator (FRG-13.2..13.5)
	Implement Guild ID adapter (FRG-13.2-01), idempotent event queue (FRG-13.2-02), deterministic edge physics validator B3 (FRG-13.2-03), approved-design item contract (FRG-13.3-01), optional ENG PoUW & Educator learning profile (FRG-13.4-01..02), testnet-only N2 minting (FRG-13.5-01..02).
	All upstream ECO-*, ENG-*, GLD-* contracts frozen & passing conformance tests; "no reward buys physics approval" invariant tested.
	Executor: CRD8 · Review: CFO11 · Gate: Owner (non-R$0 backend / N3 gate)
	Class C (backend cost, minor privacy, N3 value gate)
	3.3 Task Control Protocol
* Single Source of Truth: plano/TAREFAS.yaml (esquema: guild-plano/2) remains the local task ledger; plano/QUADRO.md is strictly generated (python3 tools/backlog_mestre.py gerar) and enforced by CI (--checar).
* Master Portfolio Sync: PLN5 updates PROJECTS-REGISTER rows only upon verified PR merge / tag evidence (never preemptively).
* Mandatory Class C Gates (Owner Only — No Usurpation):
   1. OD-PM-01 & OD-PM-02: Reconciled PRJ21 / P3_PORTFOLIO / COL01 register migration.
   2. DEC-010-007: MongoDB Atlas credential rotation/revocation sign-off.
   3. Custom domain DNS (forge.engguild.com) and Cloudflare Access gating for /backoffice.
   4. FRG-13.1-01 / N0–N3 Web3 ladder & any non-R$0 backend spend (FRG-13.2-03 edge validator / D1 / Supabase) or minor-student data consent (FRG-13.4-02).


________________


4. Architecture to the Guild Standard
4.1 Applicable Standards, Governance Alignment & Paid/NOT VERIFIED Boundary
Strict Policy: Paid standards (ISO, IEC, IEEE, ASME) are not licensed or present in this workspace. Their normative clauses are NOT paraphrased and formal conformance is explicitly NOT VERIFIED. engineering-forge is an educational physics puzzle game under CONCEPT - NO LICENSING VALUE - NO SAFETY CLAIM and must never claim formal ISO/ASME certification.


Standard / Framework
	Applicability to engineering-forge
	License / Verification Status
	Guild-Standard Adoption Approach (Non-Normative)
	SemVer 2.0.0
	Release numbering (MAJOR.MINOR.PATCH), VERSION, CHANGELOG.md, Git tags, and contract schema versions.
	Open specification (free). Current repo compliance: FAIL (0.1.0 vs hardcoded v3.0, no VERSION/CHANGELOG.md).
	Enforce single-source VERSION (0.2.0 next), Keep-a-Changelog format, and CI check matching package.json, game/package.json, and UI footer.
	C4 Model
	Software architecture visualization (Context L1, Container L2, Component L3).
	Open methodology (free). Current repo compliance: PARTIAL (ASCII diagram in docs/13, no formal C4 L1/L2 in docs/02_ARCHITECTURE.md).
	Maintain C4 L1/L2 in docs/02_ARCHITECTURE.md (baseline defined in Section 4.2 below).
	PLM / PDM (Configuration & Artifact Lifecycle)
	Managing deterministic game physics baselines, CAD/DXF/STL export schemas, and versioned release packages.
	Methodology / Guild internal practice (GUILD-DOC-STANDARD@0.2.0). Current state: PARTIAL (no release baseline tags or lockfile reproducibility).
	Treat game/src/physics/ + game/src/manufacturing/ as controlled configuration items with pinned dependency lockfiles and deterministic golden-test vectors.
	ISO 10007 (Configuration Management)
	Configuration identification, change control, status accounting, and audit of repo baselines and deliverables.
	PAID STANDARD — NOT VERIFIED (clause text not held; zero paraphrasing).
	Apply Guild's own open baseline controls (plano/TAREFAS.yaml, PR-only change control, SemVer tags, CHANGELOG.md, PLN5 register rows) without claiming ISO 10007 certification.
	ISO 19650 (Information Management / CDE)
	Not directly applicable to a browser game (built-asset BIM lifecycle); only relevant by analogy if engineering-forge exports CAD/educational assets into Guild Common Data Environment (00_PUBLICADO / 01_PEDIDOS / 02_ENTREGAS).
	PAID STANDARD — NOT VERIFIED (clause text not held; zero paraphrasing).
	Follow Guild Drive CDE folder discipline (WIP feature branch → 02_ENTREGAS shared draft → 00_PUBLICADO published mirror) without claiming ISO 19650 compliance.
	ISO/IEC 81346 (Structuring Principles & Reference Designations)
	Optional reference designation inspiration for organizing multi-discipline simulation packs (Structures, Circuits, Machines, Mechatronics) and cross-project item IDs.
	PAID STANDARD — NOT VERIFIED (clause text not held; zero paraphrasing).
	Use Guild's own explicit project/task/item identifiers (PRJ15/PRJ21, FRG-13.x-yy, IDEA-010) cleanly separated from paid standard designations.
	ISO/IEC/IEEE Software & Systems Engineering (e.g., 12207, 29119, 42010)
	Lifecycle, testing, and architecture description discipline for an educational software product.
	PAID STANDARDS — NOT VERIFIED (clause text not held; zero paraphrasing).
	Enforce Guild CI gates (oxlint, tsc -b, vitest, unittest, site_gates.py) and PLN5-TESTPLAN-engineering-forge.md as internal quality controls.
	ASME / ISO Engineering Codes (e.g., ASME BTH-1, ISO 13482)
	EXPLICITLY NOT APPLICABLE FOR CERTIFICATION. Currently erroneously cited in metadataGenerator.ts:99,133.
	PAID STANDARDS — NOT VERIFIED & MISREPRESENTED IN CODE.
	Immediate removal in WV01/LN02. Physics solvers are educational approximations only (CONCEPT - NO LICENSING VALUE - NO SAFETY CLAIM).
	4.2 C4 Architecture Baseline (L1 Context & L2 Containers)
C4 Level 1 — System Context
* Persons:
   * Learner / Player: Plays offline-first engineering puzzle packs (Structures, Circuits, Machines, Mechatronics, Lab) in browser (N0 anonymous by default; optional N1 Guild ID).
   * Educator: Uses /educator Academy diagnostics (buckling, short-circuit, stall detection) with minor-student telemetry disabled by default.
   * Guild Operator / Owner (COL01 / CTO1 / CFO11): Monitors health via Cloudflare Access–gated /backoffice/ and approves Class C gates.
* System in Scope: Engineering Forge (FRG) — static client-side SPA + Level-0 Backoffice hosted on Cloudflare Pages (forge.engguild.com).
* External Systems:
   * Engineering Guild Hub (Engineering-Guild): Portfolio registry, ESTADO_DA_GUILD.yaml, site_gates.py, and backoffice aggregation.
   * Guild Economy & Identity (ECO-*, future WV04): Optional Guild ID auth, idempotent credit/XP ledger, and item registry.
   * ENG PoUW Library (ENG-*, future WV04): Optional cognitive work miner (excluded from store builds).
C4 Level 2 — Containers (Target v0.2.0 → WV04)
1. Forge Web SPA (game/, React 19 + TS + Vite 8 + Tailwind 4 + Zustand 5 + Matter.js): Runs 100% client-side; houses deterministic physics solvers (game/src/physics/), level packs (game/src/content/), CAD exporters (game/src/manufacturing/), Educator tools (game/src/educator/), and localStorage persistence (game/src/backend/syncEngine.ts).
2. Static Security & Routing Edge (game/public/_headers, security.txt, robots.txt, sitemap.xml): Enforced by Cloudflare Pages at edge.
3. Level-0 Backoffice Static Shell (game/public/backoffice/index.html + public/data/backoffice/*.json): Generated at build/CI time by tools/gerar_dados_backoffice.py; fail-closed JSON reader; noindex; gated by Cloudflare Access.
4. Guild Governance & Backlog Tooling (plano/, tools/backlog_mestre.py, tests/, .guild/project.yaml, .boss/app.manifest.yaml): Local Python verification and Hub metadata feeds.
5. Deferred Edge Physics Validator (B3, FRG-13.2-03, WV04 — Not Built): Server/edge deterministic re-execution required before browser clients can ever trigger real Guild Economy ledger credits.


________________


5. Interfaces & Synchronization (Reactor First)
5.1 Reactor-First Support Posture (PRJ02 parque-uranio)
PRJ02 (parque-uranio, MNR1 microreactor program, P1_REACTOR) is the Guild's number-one critical-path priority and is exempt from the 5-lane cap.


Dimension
	Relationship Between engineering-forge (PRJ15/PRJ21) and PRJ02 parque-uranio
	Direction of Support
	One-way governance & funnel support; zero technical/licensing coupling. engineering-forge never supplies licensing, safety, neutronics, or thermal-hydraulics calculations to PRJ02, and must never consume PRJ02 lane capacity.
	Tooling Inheritance (Verified)
	engineering-forge/tools/backlog_mestre.py and tests/test_backlog_mestre.py were adopted directly from parque-uranio PR #1281 (guild-plano/2). Any upstream schema upgrade in parque-uranio / Engineering-Guild flows downward to engineering-forge.
	Talent & Audience Funnel
	Once forge.engguild.com is live and GSP-0023 compliant (WV01–WV02), engineering-forge serves as an open educational top-of-funnel demonstrating Engineering Guild technical rigor without diverting MNR1 engineering time.
	Hard Lock / Isolation Rule
	LOCK-REACTOR-01: engineering-forge PRs and lanes yield immediately whenever PRJ02 requires CTO1, CFO11, or CRD8 cycles. Zero shared runtime secrets, zero shared deployment buckets, and zero safety/licensing claims.
	5.2 Cross-Project Interface Contracts, Versions & Locks
Interface / Counterparty
	Contract Artifact
	Version / Schema
	Direction
	Lock / Precondition
	Status (f5ea233)
	Guild Hub (Engineering-Guild) — Project Identity
	.guild/project.yaml
	Schema 2 (GSP-0019 / FRG-13.1-03)
	FRG → Hub
	Must match Engineering-Guild portfolio schema before adding engguild.com/p/engineering-forge/.
	MISSING (draft in unmerged PLN5-CODE-engineering-forge-01-R1).
	Guild Backoffice (Engineering-Guild) — Telemetry
	.boss/app.manifest.yaml + public/data/backoffice/*.json
	GSP-0019 (16_GUILD_BACKOFFICE.md)
	FRG → Backoffice
	Fail-closed JSON schema; /backoffice gated by Cloudflare Access before public exposure.
	MISSING (draft in unmerged PLN5-CODE-engineering-forge-01-R1).
	Guild Web Release Gate (Engineering-Guild)
	GSP-0023 (site_gates.py)
	GSP-0023
	Hub → FRG CI
	Blocks public launch until VERSION, CHANGELOG.md, _headers, security.txt, footer stamp, and CONCEPT banner pass.
	FAILING (f5ea233).
	Guild Plan / State Sync (Engineering-Guild)
	plano/TAREFAS.yaml ↔ docs/guild-standards/ESTADO_DA_GUILD.yaml
	guild-plano/2 (guild_plan_standard: 0.2.0)
	Bidirectional (Hub generates ESTADO_DA_GUILD.yaml)
	LOCK-PLAN-01: Never hand-edit ESTADO_DA_GUILD.yaml; always run backlog_mestre.py gerar + --checar.
	DRIFTED (VENCIDO test failure).
	Guild Economy & Identity (ECO-*)
	Identity (ECO-0.3-01), Events (ECO-0.3-02), Items (ECO-0.3-04), Ledger (ECO-2.1-01..03), Quests (ECO-3.1-02), Wallet (ECO-4.1-02)
	guild_master_plan: 2.0.0-proposta.2 (docs/13)
	FRG ↔ ECO
	LOCK-ECO-01: Requires Edge Physics Validator B3 (FRG-13.2-03) + emission budget (ECO-2.1-03) + "no reward buys physics approval" rule. LOCK-N3: No real-value minting before Guild Gate N3 (DEC-001-026).
	BLOCKED (11 of 17 tasks blocked on upstream ECO/ENG/GLD contracts).
	ENG PoUW Protocol (ENG-*)
	Optional miner library (ENG-2.1-03)
	NOT VERIFIED (external repo)
	ENG → FRG (FRG-13.4-01)
	Optional opt-in only; strictly excluded from app-store distributions.
	BLOCKED (ENG-2.1-03).
	Guild Profile (GLD-*)
	Learning profile service (GLD-3.2-05)
	NOT VERIFIED (external repo)
	FRG → GLD (FRG-13.4-02)
	LOCK-MINOR-01: Disabled by default for school/minor cohorts; requires Owner-approved consent text & D-18 resolution.
	BLOCKED (GLD-3.2-05, D-18 ABERTA).
	Frozen Portfolio (PRJ53 Jardim-Senorial)
	None
	FROZEN (2026-12-12)
	None
	LOCK-FROZEN-53: Hard-blocked at 0 lanes; zero dependencies allowed.
	ISOLATED (OK).
	5.3 Synchronization Order
1. Step 0 — Reactor Protection Check: Confirm PRJ02 (parque-uranio) critical-path lanes are unblocked before scheduling any engineering-forge execution lane.
2. Step 1 — Local Repo Baseline (WV01/LN01 + LN02): Land lockfile, Node 22.x alignment, Python backlog_mestre.py sync (VENCIDO cleared), XSS fix, ASME/ISO claim removal, CONCEPT banner, _headers, security.txt, and DEC-010-007 rotation record on feature branches → PR → CTO1 merge.
3. Step 2 — Manifests, SemVer v0.2.0 & Level-0 Backoffice (WV02/LN01): Land .guild/project.yaml, .boss/app.manifest.yaml, VERSION (0.2.0), CHANGELOG.md, and static /backoffice/ (gated by Owner Cloudflare Access decision).
4. Step 3 — Hub & DNS Sync (WV02/LN02): Provision forge.engguild.com (Owner Class C), purge forge.guildeng.com typos, register card in Engineering-Guild/site/data/portfolio.json, and run Engineering-Guild/tools/guild_plano.py to refresh ESTADO_DA_GUILD.yaml.
5. Step 4 — Register Reconciliation (PLN5): Update master PROJECTS-REGISTER row (v0.1.0 / v1.1.0 per OD-PM-01) once v0.2.0 is live and site_gates.py passes.
6. Step 5 — Deferred Ecosystem Wave 7 (WV04): Unlock FRG-13.2..13.5 only after upstream ECO-*, ENG-*, and GLD-* contracts freeze and Owner approves Edge Validator B3 backend posture.


________________


6. Register Rows
Both register schemas are provided below without inventing any PRJ, CLI, COL, or HUM identifiers, preserving the active v0.1.0 seed row alongside the v1.1.0 reconciled draft crosswalk (pending Owner Class C Gate OD-PM-01 / OD-PM-02).
6.1 Active Seed Register Row (PROJECTS-REGISTER_v0.1.0.csv Schema)
prj
	id
	repo
	state
	priority
	ws
	wave_lane
	version
	last_push
	size_kb
	links
	owner_agent
	next_action
	register_version
	PRJ15
	REPO-015
	engineering-forge
	active
	2
	PRJ15-WS01
	candidate - not tabled (proposed WV01/LN01-LN02)
	HEAD f5ea233 (pkg 0.1.0; target 0.2.0)
	2026-11-12
	32701
	https://github.com/EngineeringGuild/engineering-forge · local: engineering-guild/engineering-forge @ f5ea233 · live(stale): https://engineering-forge.pages.dev/ · doc: 02_ENTREGAS/PLN5-PROJ-engineering-forge-WS01_v1.0.0.md
	unassigned - PLN5 to confirm (CRD8 proposed executor)
	CFO11 review & CTO1 approval of WS01; Owner Class C gates (DEC-010-007 rotation, OD-PM-01, forge.engguild.com DNS); then execute WV01/LN01-LN02 (lockfile, XSS/ASME fix, CONCEPT banner, backlog sync)
	v0.1.0
	6.2 Reconciled Draft Crosswalk Row (PLN5-NUMBERING-PM-ARCH_v1.1.0.md Schema — Pending OD-PM-01 / OD-PM-02)
prj
	seed_prj_v0_1_0
	seed_id
	repo
	state
	priority_tier
	frozen_flag
	client_id
	owner_col_id
	ws
	wave_lane
	version
	last_push
	size_kb
	links
	owner_agent
	next_action
	register_version
	PRJ21
	PRJ15
	REPO-015
	engineering-forge
	active
	P3_PORTFOLIO
	FALSE
	CLI01
	COL01 (legacy seed: HUM01)
	PRJ21-WS01
	candidate - not tabled (proposed WV01/LN01-LN02)
	HEAD f5ea233 (pkg 0.1.0; target 0.2.0)
	2026-11-12
	32701
	https://github.com/EngineeringGuild/engineering-forge · local: engineering-guild/engineering-forge @ f5ea233 · live(stale): https://engineering-forge.pages.dev/ · doc: 02_ENTREGAS/PLN5-PROJ-engineering-forge-WS01_v1.0.0.md
	unassigned - PLN5 to confirm (CRD8 proposed executor)
	Resolve OD-PM-01/02 (PRJ21/P3_PORTFOLIO vs PRJ15/P2) & DEC-010-007; CFO11 review & CTO1 approval; execute WV01/LN01-LN02 after PRJ02 reactor priority check
	1.1.0
	

________________




End of PLN5-PROJ-engineering-forge-WS01_v1.0.0.md — DRAFT - NOT ACCEPTED — CONCEPT - NO LICENSING VALUE - NO SAFETY CLAIM.