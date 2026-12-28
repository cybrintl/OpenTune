import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">
            OT
          </span>
          OpenTune
        </Link>
        <nav className="flex items-center gap-6 text-sm text-zinc-300">
          <Link href="/devices" className="hover:text-white">
            Devices
          </Link>
          <Link href="/control" className="hover:text-white">
            Control panel
          </Link>
          <a href="https://github.com/cybrintl/OpenTune" className="hover:text-white">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
