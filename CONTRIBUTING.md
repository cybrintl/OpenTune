# Contributing to OpenTune

Thanks for helping build the universal audio device manager.

## Ways to help

- **Own an unsupported device?** Your captures are the most valuable
  contribution there is. See "Capturing a device" below.
- **Write code** - pick an issue or propose a driver.
- **Improve docs and UX.**

## Development setup

    git clone https://github.com/cybrintl/OpenTune.git
    cd OpenTune
    pnpm install
    pnpm dev

`pnpm test` and `pnpm typecheck` must pass before every push. Keep device I/O
code in `packages/transports`, protocol bytes in `packages/protocol`, and
device metadata in `packages/device-db`.

## Capturing a device (the important part)

1. Pair the device with your computer in the OS Bluetooth settings.
2. Run `pnpm dev`, open http://localhost:3000/control
3. Choose **Live device** and connect your device.
4. Interact with it: open the charging case, toggle ANC on the device itself,
   or change a setting in the vendor phone app if you have it.
5. Every notification frame is logged. Press **Export capture**.
6. Open an issue with the device-request template and attach the export.

Safety rules for captures:

- Captures are read-only. Never include writes you cannot undo.
- Redact anything personal (renamed device strings, and so on).
- Do not capture or share authentication tokens or firmware dumps. We do not
  want them and will not use them.

## Safe reverse-engineering practices

- Reverse engineer only for interoperability: to make your own device work
  with open software. That lawful purpose is what the whole project rests on
  (see LEGAL.md).
- Work from captures and observed behavior. Do not decompile vendor apps.
- Never include vendor copyrighted material: no app binaries, no firmware,
  no icons, logos or marketing assets.
- Never implement dangerous operations: firmware flashing, factory resets,
  unpairing and authentication changes are out of scope by policy.

## Adding a device definition

See [packages/device-db/README.md](packages/device-db/README.md). Every
definition needs identification (advertised name or service UUIDs), a protocol
id, a feature list and a status. `capture-stage` is the honest default until
commands are confirmed on real hardware.

## Code style

TypeScript strict. Tests colocated in each package. Prefer boring, explicit
code over cleverness - this codebase touches real hardware.
