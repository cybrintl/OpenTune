import Link from "next/link";

const browserMatrix = [
  {
    api: "Web Bluetooth (BLE GATT)",
    reaches: "Wireless earbuds and headphones with BLE control channels",
    where: "Chrome, Edge, Opera; Chrome on Android",
  },
  {
    api: "Web Serial",
    reaches: "Bluetooth Classic SPP devices (Sony, Galaxy Buds, Xiaomi and more)",
    where: "Desktop Chrome, Edge, Opera",
  },
  {
    api: "WebHID",
    reaches: "Wired USB DACs, amps and audio interfaces",
    where: "Desktop Chrome, Edge, Opera",
  },
  {
    api: "Web MIDI",
    reaches: "MIDI keyboards, digital pianos, controllers",
    where: "Chrome, Edge, Firefox; Chrome on Android",
  },
];

const steps = [
  {
    n: "1",
    title: "Open the site",
    body: "Nothing to install. It is a PWA - add it to your home screen if you like.",
  },
  {
    n: "2",
    title: "Connect your device",
    body: "Pair it once in your OS Bluetooth settings, then pick it in OpenTune.",
  },
  {
    n: "3",
    title: "Configure it",
    body: "Battery, ANC, EQ, touch config - whatever your device exposes, in one clean UI.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-20 text-center">
        <p className="mb-4 inline-block rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
          Open source | AGPL-3.0 | v0.1
        </p>
        <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight">
          One web app for{" "}
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            every audio device
          </span>{" "}
          you own.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
          Battery, noise cancelling, equalizer and touch controls for your earbuds, headphones,
          DACs and MIDI gear - straight from the browser. No per-brand apps, no accounts,
          nothing uploaded.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/control"
            className="rounded-lg bg-violet-600 px-5 py-2.5 font-medium text-white hover:bg-violet-500"
          >
            Open the control panel
          </Link>
          <Link
            href="/devices"
            className="rounded-lg border border-zinc-700 px-5 py-2.5 font-medium text-zinc-200 hover:border-zinc-500"
          >
            Supported devices
          </Link>
        </div>
        <p className="mt-4 text-sm text-zinc-500">
          Works best in Chrome or Edge. No device? Try the built-in demo.
        </p>
      </section>

      <section className="border-t border-zinc-800 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold tracking-tight">The problem</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-zinc-400">
            Every audio device maker ships its own companion app. Own earbuds from three brands
            and you install three apps, create three accounts, accept three privacy policies -
            and on your laptop you get nothing at all, because most of these apps only exist
            for phones. OpenTune replaces the drawer full of apps with one page you just open.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="grid size-9 place-items-center rounded-lg bg-violet-500/15 font-bold text-violet-300">
                {s.n}
              </div>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-zinc-800 bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold tracking-tight">How the browser reaches your hardware</h2>
          <div className="mt-8 overflow-x-auto rounded-xl border border-zinc-800">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/60 text-left text-zinc-400">
                  <th className="px-4 py-3 font-medium">Browser API</th>
                  <th className="px-4 py-3 font-medium">Reaches</th>
                  <th className="px-4 py-3 font-medium">Works in</th>
                </tr>
              </thead>
              <tbody>
                {browserMatrix.map((row) => (
                  <tr key={row.api} className="border-b border-zinc-800/60 last:border-0">
                    <td className="px-4 py-3 font-medium text-zinc-100">{row.api}</td>
                    <td className="px-4 py-3 text-zinc-400">{row.reaches}</td>
                    <td className="px-4 py-3 text-zinc-300">{row.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/5 p-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight">Privacy by architecture</h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-300">
            All device communication happens locally in your browser. OpenTune servers only
            serve static files. Nothing you do with your hardware is sent anywhere, and no
            account is required.
          </p>
        </div>
        <div className="mt-8 rounded-2xl border border-zinc-800 p-8 text-center">
          <h2 className="text-lg font-bold tracking-tight">Early days - help define devices</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400">
            v0.1 ships the foundation plus a read-only Explorer: connect any Bluetooth device,
            map its services and capture protocol frames. Every captured device becomes a
            community definition. If you own hardware nobody has captured yet, your capture is
            the most valuable contribution there is.
          </p>
          <a
            href="https://github.com/cybrintl/OpenTune/blob/main/CONTRIBUTING.md"
            className="mt-5 inline-block rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-zinc-500"
          >
            How to contribute
          </a>
        </div>
      </section>
    </main>
  );
}
