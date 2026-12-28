import Link from "next/link";
import { deviceDefinitions } from "@opentune/device-db";

export const metadata = { title: "Supported devices" };

const statusStyle: Record<string, string> = {
  verified: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  experimental: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  "capture-stage": "border-orange-500/30 bg-orange-500/10 text-orange-400",
  "community-reported": "border-sky-500/30 bg-sky-500/10 text-sky-400",
};

export default function DevicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Supported devices</h1>
      <p className="mt-2 max-w-2xl text-zinc-400">
        Every device OpenTune knows lives in{" "}
        <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-sm">packages/device-db</code> as
        an open JSON definition that anyone can extend through a pull request.{" "}
        {deviceDefinitions.length} definitions today.
      </p>
      <div className="mt-8 overflow-x-auto rounded-xl border border-zinc-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/50 text-left text-zinc-400">
              <th className="px-4 py-3 font-medium">Device</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Transport</th>
              <th className="px-4 py-3 font-medium">Protocol</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {deviceDefinitions.map((d) => (
              <tr key={d.id} className="border-b border-zinc-800/60 last:border-0">
                <td className="px-4 py-3">
                  <div className="font-medium text-zinc-100">{d.model}</div>
                  <div className="text-zinc-500">{d.brand}</div>
                </td>
                <td className="px-4 py-3 capitalize text-zinc-300">{d.category}</td>
                <td className="px-4 py-3 text-zinc-300">{d.transport}</td>
                <td className="px-4 py-3 font-mono text-xs text-zinc-400">{d.protocol}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs ${
                      statusStyle[d.status] ?? "border-zinc-700 bg-zinc-800 text-zinc-300"
                    }`}
                  >
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-sm text-zinc-500">
        Device missing?{" "}
        <a
          className="text-violet-400 hover:text-violet-300"
          href="https://github.com/cybrintl/OpenTune/issues/new?template=device-request.md"
        >
          Request it
        </a>{" "}
        or capture it yourself with the{" "}
        <Link className="text-violet-400 hover:text-violet-300" href="/control">
          Explorer
        </Link>
        .
      </p>
    </main>
  );
}
