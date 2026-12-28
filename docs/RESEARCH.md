# The landscape: is there an "OpenMouse for audio"?

Short answer: **browser-based audio device panels exist, but none has OpenMouse's
scale.** The niche is open, and OpenTune fills it. This document maps everything
worth studying, and the rules for using it cleanly.

## 1. Browser-based audio control panels (closest to OpenTune)

| Project | Transport | Coverage | Scale | Notes |
| --- | --- | --- | --- | --- |
| [OtoControl](https://github.com/kunalagra/OtoControl) | Web Serial + Web Bluetooth | ~8 drivers: Sennheiser, Sony, Nothing/CMF, Soundcore, OPPO/realme/OnePlus, Galaxy Buds, Pixel Buds, Xiaomi | solo project, AGPL-3.0 | Closest architectural twin. Live capability probing, per-driver protocol log |
| [EarLink](https://github.com/rxliuli/earlink) | Web Bluetooth (PWA) | Edifier W820NB + XS3 | solo project, GPL-3.0 | Public protocol notes for Edifier Legacy V1 / ConneX V2 framing (source of our codecs) |
| [WebMDR](https://github.com/abnormal749/WebMDR) | Web Serial | Sony MDR (WH/WF-1000X) | tiny, MIT (verify in repo) | Static GitHub Pages site; read-back confirmed writes; evidence-record testing style |
| [nullpoint](https://github.com/mehrshaad/nullpoint) | Web Serial + desktop | Sony | small | 10-band EQ, live state sync from device buttons |
| [JBL-Headphones-App](https://github.com/FajkPes/JBL-Headphones-App) | Web Bluetooth | JBL TUNE 720BT / 780NC | small | Protocol mapping guides, read-only exploration, backup/restore |
| [devicePEQ](https://github.com/jeromeof/devicePEQ) | USB HID + Serial + BLE | Parametric EQ for many DACs / headphones | small | Multi-transport connector design; PEQ filter model |

None of these has a community device database, a hosted catalog, or broad
coverage. That combination is the OpenTune opportunity.

## 2. Why nobody has reached OpenMouse scale yet

- Mice are USB HID; **2.4 GHz dongles enumerate as USB**, so WebHID reaches every
  supported mouse with zero pairing. Headphone control channels are mostly
  **Bluetooth Classic SPP** (invisible to Web Bluetooth) or BLE GATT that only
  advertises in pairing mode.
- Audio protocols are fragmented per ODM/chip family (JieLi, BES, Airoha,
  Qualcomm...) instead of concentrated in a few gaming-mouse vendors.
- OpenMouse solved the rest with a protocol library + a native **Bridge** helper
  - the same plan OpenTune follows: WebHID transport for USB dongles, Web
  Bluetooth for BLE, Web Serial where it works, and a native bridge later for
  Classic Bluetooth.

## 3. Native projects - protocol goldmines (not browser-based)

| Project | Brands / scope | Take from it |
| --- | --- | --- |
| [PairFree](https://github.com/Omega-Destroyer/PairFree) | 43 brands, ~2,175 models, GPL-3.0 | Per-brand protocol docs, model database, honest "tested on real hardware" labels, published interoperability legal defence |
| [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge) | Dozens of brands | BLE/BT abstractions, long-open-project conventions |
| [OpenSCQ30](https://github.com/Oppzippy/OpenSCQ30) | Anker Soundcore family | Full command tables |
| [GalaxyBudsClient](https://github.com/timschneeb/GalaxyBudsClient) | Samsung Galaxy Buds | SPP message layouts |
| [OppoPods](https://github.com/Leaf-lsgtky/OppoPods) / [OppoPodsManager](https://github.com/Zhaoyi-ya/OppoPodsManager) / [QuickBuds](https://github.com/spizganed/QuickBuds) | OPPO/realme/OnePlus (HeyMelody) + Soundcore | The SPP family behind many budget Chinese buds |
| [MiBudsClient](https://github.com/CesurPolat/MiBudsClient) | Xiaomi / Redmi | Xiaomi protocol handshakes |
| [pbpctrl](https://github.com/qzed/pbpctrl) / [MagicPodsCore](https://github.com/steam3d/MagicPodsCore) / [opencontrolpixelbudspro2](https://github.com/tedsluis/opencontrolpixelbudspro2) | Pixel Buds, AirPods | Cleanest BLE-style protocols to learn from |
| [ZenControl](https://github.com/Oein/sennheiser-desktop-client) | Sennheiser | GAIA-family protocol |
| [ear-web](https://gitlab.com/the-fonz/ear-web) | Nothing/CMF | Protocol specs |
| [kde-headphones](https://github.com/RodiAda/kde-headphones) | Sony, Samsung, Bose, Huawei, Xiaomi, JBL, Sennheiser, Jabra... | Broad per-brand feature overview; "untested" labeling discipline |
| [kalm](https://github.com/p4radigma/kalm) | vivo/iQOO, Huawei, Nothing/CMF, realme | Multi-brand protocol detection + capability probing |
| [earshot](https://github.com/HellzYeahh/earshot) | Bose, Soundcore, Sennheiser, Sony, JBL, Skullcandy | Safety framing: never sends firmware/reset/unpair; connection-report capture flow |
| [unibuds](https://github.com/amitdeb9/unibuds) | QCY, Nothing, realme, Samsung, Sony, Soundcore, Xiaomi, boAt | Additional per-brand command maps |
| [NexAudio](https://github.com/ct-yx/fxxkHilife) | Several (Flutter) | SPP/BLE orchestration in a modern app |

Architecture models: [OpenMouse](https://github.com/OpenMouse-Project/openmouse) (web
panel + bridge), [@openmouse/protocol](https://github.com/OpenMouse-Project/mouse-protocol)
(standalone driver library), and VIA (usevia.app) for the community
device-definition database pattern.

## 4. Rules for using other projects (clean interop)

1. **Study facts, write our own code.** UUIDs, command ids and frame layouts
   are protocol facts, not copyrightable expression. Re-implement in our own
   code and cite the source in the device definition.
2. **License check before copying any code.** OpenTune is AGPL-3.0-only.
   GPL-3.0 and MIT/BSD/Apache-2.0 code can be combined with attribution; repos
   with no license or non-commercial terms: read for understanding only.
3. **No vendor assets**: no renders, logos, app screenshots, firmware, keys.
4. **Safety line** (shared by every project above): never implement firmware
   flashing, factory reset, unpairing or auth bypass. Read-only by default;
   every write must be confirmed by read-back.
5. **Tested means tested**: a definition moves to `verified` only with real
   hardware evidence, never because docs looked right.

## Deep dives

- [OtoControl reverse-engineering report](research/otocontrol-reverse-engineering.md)
  - the closest "OpenMouse for audio": live-site JS analysis, source study,
  transports, catalogs, verdict, and what OpenTune should adopt.
