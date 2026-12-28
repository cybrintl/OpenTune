# OpenTune

**One open web app for every audio device.**

Check battery, flip ANC, tune the equalizer, remap touch controls - for your
earbuds, headphones, neckband, DAC or MIDI gear - straight from the browser.
No per-brand apps. No accounts. No cloud between you and your device.

**Try it live:** https://cybrintl.github.io/OpenTune/ (GitHub Pages, free)

## The problem

Every audio device maker ships its own companion app. Own earbuds from three
brands and you install three apps, create three accounts, accept three privacy
policies - and on your laptop you get nothing at all, because most of these
apps only exist for phones.

## The fix

OpenTune is one installable web app (PWA) that talks to audio hardware
directly through standard browser APIs:

| Browser API | Reaches | Works in |
| --- | --- | --- |
| Web Bluetooth (BLE GATT) | Wireless earbuds and headphones with BLE control channels | Chrome, Edge, Opera; Chrome on Android |
| Web Serial | Bluetooth Classic SPP/RFCOMM devices (Sony, Samsung Galaxy Buds, Xiaomi and more) | Desktop Chrome, Edge, Opera |
| WebHID | Wired USB DACs, amps and audio interfaces | Desktop Chrome, Edge, Opera |
| Web MIDI | MIDI keyboards, digital pianos, controllers (open standard, no reverse engineering needed) | Chrome, Edge, Firefox; Chrome on Android |

**Privacy by architecture:** all device communication happens locally, in your
browser. OpenTune servers only serve static files. Nothing you do with your
hardware is sent anywhere, and no account is required.

## Status: v0.1 - the foundation

OpenTune is brand new. This repository contains the full architecture, the
first protocol codecs (Edifier Legacy V1 and ConneX V2 framing), a working
control panel with a virtual demo device, and a read-only **Explorer** for
discovering what an unknown Bluetooth device speaks.

Live device access is **read-only in v1**: enumerating services, reading
battery and capturing protocol traffic is always safe. Write support ships
per device, only once that device definition has been validated on real
hardware.

## Repository layout

    apps/web               Next.js 15 PWA: device catalog + control panel
    packages/device-db     Community device definitions (JSON) + schema + validation
    packages/protocol      Transport-independent protocol codecs
    packages/transports    Web Bluetooth / Web Serial / virtual transports

## Development

    pnpm install
    pnpm dev        # start the web app (http://localhost:3000)
    pnpm test       # run all package tests
    pnpm typecheck  # strict TypeScript across the monorepo
    pnpm build      # production build

Node 22+ and pnpm required.

## Adding support for a device

1. Run `pnpm dev`, open http://localhost:3000/control
2. Choose **Live device**, connect your device (pair it in your OS first)
3. The Explorer logs every service, characteristic and notification frame
4. Press **Export capture** and open an issue with the device-request template

The research landscape (projects studied, protocol sources, clean-interop rules) is
in [docs/RESEARCH.md](docs/RESEARCH.md). See [packages/device-db/README.md](packages/device-db/README.md) for the
definition format and [CONTRIBUTING.md](CONTRIBUTING.md) for safe
reverse-engineering practices.

## Legal

OpenTune is an independent, community-driven interoperability project. It is
**not affiliated with, endorsed by, or connected to any device manufacturer**.
Brand and model names are used solely to identify compatible hardware.
OpenTune never distributes vendor firmware, keys or copyrighted assets, and
never circumvents any technical protection measure. Details: [LEGAL.md](LEGAL.md).

## Acknowledgments

Protocol knowledge and inspiration stand on open projects, including
[EarLink](https://github.com/rxliuli/earlink) (Edifier protocol documentation),
[GalaxyBudsClient](https://github.com/timschneeb/GalaxyBudsClient),
[OpenSCQ30](https://github.com/Oppzippy/OpenSCQ30),
[Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge),
[PairFree](https://github.com/Omega-Destroyer/PairFree),
[OtoControl](https://github.com/kunalagra/OtoControl),
[OpenMouse](https://github.com/OpenMouse-Project/openmouse) (architecture model) and
[VIA](https://github.com/via/via) (community device-definition model).

## License

[AGPL-3.0-only](LICENSE). Device definitions in packages/device-db are part of
the same licensed work.
