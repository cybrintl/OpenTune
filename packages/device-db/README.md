# @opentune/device-db

The community device definition database: one JSON file per device model,
schema-validated in CI. This is how OpenTune scales to thousands of models
without hardcoding a driver per brand - the same model VIA uses for keyboards.

## Definition format

| Field | Meaning |
| --- | --- |
| `schemaVersion` | Always 1 for now |
| `id` | Unique kebab-case id |
| `brand` / `model` | Identification for humans |
| `category` | earbuds, headphones, neckband, dac, midi, other |
| `transport` | ble-gatt, spp-serial, webhid, webmidi |
| `services` | Service UUIDs used for control |
| `identification` | Advertised names / service UUIDs to auto-match a connection |
| `protocol` | Codec id from @opentune/protocol ("unknown" until captured) |
| `status` | capture-stage, community-reported, experimental, verified |
| `features` | What the device exposes (battery, anc, eq, touch, ...) |
| `verifiedOn` | Firmware versions tested on real hardware |
| `commands` | Command map hints for the codec |
| `notes` / `source` | Context and credits |

## Status lifecycle

`capture-stage` -> `community-reported` -> `experimental` -> `verified`

A definition moves up only with real-hardware evidence: a capture first, a
confirmed command map second, maintainer or owner verification last. Never
mark a device `verified` without hardware evidence.

## Adding a device

1. Capture with the Explorer (root CONTRIBUTING.md explains how).
2. Copy the closest definition in `src/definitions/` and adapt it.
3. `pnpm --filter @opentune/device-db test` must pass (schema validation).
4. Open a pull request. CI validates; reviewers confirm identification.
