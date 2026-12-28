# Reverse-engineering the closest "OpenMouse for audio": OtoControl

_Research date: 2026-12-29. Performed inside an InstaBox VM; nothing ran on the maintainer's machine._

## The question

Is there a tool like OpenMouse (browser-based hardware control panel) but for
audio devices - earbuds, headphones, neckbands, DACs, MIDI?

## Method (tools used, all inside the VM)

| Tool | Role |
| --- | --- |
| [leanrea](https://github.com/aicodeking/leanrea) (MIT) | Reverse-engineering playbook: route by file type, batch probes, search extracted trees, mark every claim as seen / derived / inferred |
| [craft-anything](https://github.com/storytold/craft-anything) CLI 0.8.0 (nightly linux-x86_64 .deb, MIT/Apache-2.0) | Private-browser web RE: opened the live site, analysed the deployed JS over CDP, captured the page, recorded evidence in a project ledger, produced a report |

Steps:

1. `web_site_open https://otocontrol.vercel.app` in craft-anything's own
   private headless Chromium (deep mode) - evidence `ev_15222aae...`.
2. `web_page_js_analyze --load-source-maps` - 2 scripts, 1 bundle module,
   537 endpoint literals, 0 routes - evidence `ev_662d08c7...`.
3. `web_site_capture` - screenshot, rendered HTML, design tokens - evidence
   `ev_60305d7c...`.
4. Downloaded the deployed bundle (`assets/index-CHEuQ6cA.js`, 957,726 bytes,
   minified Vite build) and cloned the public source repo
   (`github.com/kunalagra/OtoControl`), then ran leanrea-style probes:
   per-driver LOC, catalog counts, transport UUIDs, brand strings in the bundle.

## What OtoControl is  [seen]

- A **browser-only headphone control panel**: React 19 + Vite 8 + Tailwind v4
  SPA, no backend, no accounts. Hosted at otocontrol.vercel.app.
- **8 brand drivers** in `src/drivers`: `heymelody` (OPPO / realme / OnePlus),
  `nothing`, `pixelbuds`, `samsung`, `sennheiser`, `sony`, `soundcore`,
  `xiaomi`.
- **Size**: 338 TypeScript/TSX files, **60,814 lines** of code (tests included).
- **Transports**: Web Serial (Bluetooth Classic RFCOMM/SPP services) and
  Web Bluetooth (BLE GATT). Brand is detected from the service UUID granted to
  the port - e.g. Sennheiser `a2129ff3-081b-4c45-8afe-469d9c4842ec`, Sony MDR
  v1 `96cc203e-5068-46ad-b32d-e316f5e069ba`, Sony MDR v2
  `956c7b26-d49a-4ba8-b03f-b17d393cb6e2`, Airoha/BLE
  `00000000-deca-fade-deca-deafdecacaff`.
- **Model catalogs** (generated from vendor app resources, not hand-typed):
  HeyMelody **137** models, Soundcore **71** product codes, Xiaomi **39**
  models, Nothing **23** bases, Sony catalog **40** model render entries,
  Pixel Buds Pro / Pro 2.
- **UX patterns**: live capability probing (the UI is built from what the
  device reports), protocol log with copy button, frame-level debug console
  (`localStorage["otocontrol:debug-frames"]`), locally cached settings
  snapshots, read-only query console.
- **Live bundle matches the public source**: all eight brand strings appear in
  the deployed JS (Sennheiser 44, Sony 22, Nothing 90, Soundcore 130,
  Galaxy Buds 17, Xiaomi 34, Pixel Buds 9, HeyMelody 44 occurrences).

## Repo state at observation  [seen]

- Repo pushed 2026-10-04, **0 stars, 0 forks**, 4 open issues.
- README declares **AGPL-3**; GitHub API returns `license: null` (no LICENSE
  file at the repo root on the day observed). _Check before reusing code._
- No community device-definition database, no hosted catalog, no
  contributions pipeline - a solo prototype.

## Verdict

**OtoControl is the closest existing "OpenMouse for audio"** - and it validates
the approach (Web Serial + Web Bluetooth + per-brand drivers). But it is a solo
prototype at 0 stars, with a hardcoded driver set and no community database,
while OpenMouse (3.7k stars) has a protocol library, a native Bridge and a
community contribution pipeline. **No mature, community-driven, browser-based
universal audio device manager exists today - the gap OpenTune targets is real.**

What OpenTune should adopt from it:

1. Live capability probing so the UI shows only what the device supports
   (OpenTune already follows this; keep it strict).
2. A copyable protocol log + read-only query console in the Explorer.
3. Brand detection from the granted service UUID / transport rather than user
   selection.
4. Per-model catalogs as data. Do **not** copy OtoControl's vendor-app-derived
   catalogs; build ours from community captures and our own clean-room work.

## Evidence (craft-anything ledger)

- `ev_15222aae6133a1e9f7db74323abb6c1eaa38a6031469a142be50a78df0374c4f` web_site_open
- `ev_662d08c77ae9121152ee36660fb4f97dfdb12d066e62a8cbb1b23ce6b992329e` web_page_js_analyze
- `ev_60305d7cb7a65afe4911d527e12cefa5e03f047d1355e11dc68d6a42cfc392c5` web_site_capture
- `ev_2ce58512df278e3df43b1b4692fe987d18e6390c0c59e606834d2fc4ef45641c` web_pages_list

The generated craft-anything investigation report is in
[craft-anything-report.md](craft-anything-report.md).

_Limitations: static reading only; lazily loaded chunks may be missing;
source-repo stats measured from a depth-1 clone at research time (commits can
change them). Claims are marked [seen], [derived] or [inferred]._
