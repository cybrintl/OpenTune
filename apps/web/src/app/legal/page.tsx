export const metadata = { title: "Legal" };

export default function LegalPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Legal</h1>
      <p className="mt-4 text-zinc-400">
        OpenTune is an independent, community-driven interoperability project. It is not
        affiliated with, endorsed by, or connected to any device manufacturer. Brand and model
        names are used solely to identify compatible hardware.
      </p>

      <div className="mt-8 space-y-6 text-zinc-300">
        <section>
          <h2 className="text-lg font-semibold">Interoperability</h2>
          <p className="mt-2 text-zinc-400">
            Device settings protocols are functional interfaces, not protected expression.
            Reverse engineering a device you own to make it interoperate with your own software
            is widely recognized as lawful (17 U.S.C. 1201(f) and related case law in the US;
            Directive 2009/24/EC Articles 5-6 in the EU). Many long-standing open-source
            projects operate on this basis.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">What OpenTune never does</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-400">
            <li>Distributes vendor firmware, app binaries, keys or copyrighted assets</li>
            <li>Circumvents DRM, encryption or any technical protection measure</li>
            <li>Implements dangerous operations (firmware flashing, factory reset, unpairing)</li>
            <li>Uses vendor trademarks beyond identifying compatibility</li>
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-semibold">Architecture</h2>
          <p className="mt-2 text-zinc-400">
            This website serves static files. All communication with hardware happens inside
            your own browser, initiated by you, with your own paired devices. No
            OpenTune-operated service ever connects to, reads or modifies anyone&apos;s
            equipment.
          </p>
        </section>
      </div>

      <p className="mt-8 text-sm text-zinc-500">
        Full details:{" "}
        <a
          className="text-violet-400 hover:text-violet-300"
          href="https://github.com/cybrintl/OpenTune/blob/main/LEGAL.md"
        >
          LEGAL.md on GitHub
        </a>
        . This page is engineering documentation, not legal advice.
      </p>
    </main>
  );
}
