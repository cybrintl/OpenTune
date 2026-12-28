"use client";

import { useEffect, useRef, useState } from "react";
import { encodeCommand, parseFrame, toHex } from "@opentune/protocol";
import {
  WebBluetoothTransport,
  VirtualTransport,
  DEMO_COMMANDS,
  type BleServiceInfo,
  type TransportEvent,
} from "@opentune/transports";

const MAX_LOG = 200;

type LogEntry = { at: number; source: string; hex: string; note: string };

function describe(e: TransportEvent): LogEntry {
  const parsed = parseFrame(e.bytes);
  const hex = toHex(e.bytes);
  if (!parsed) return { at: e.at, source: e.source, hex, note: "unparsed frame" };
  let note = `cmd 0x${parsed.cmd.toString(16).padStart(2, "0")} - ${parsed.data.length}B data`;
  if (e.source === "virtual") {
    if (parsed.cmd === DEMO_COMMANDS.queryBattery && parsed.data.length >= 2) {
      note = `battery: L ${parsed.data[0]}% - R ${parsed.data[1]}%`;
    } else if (parsed.cmd === DEMO_COMMANDS.setAnc && parsed.data.length >= 1) {
      note = `ANC mode: ${["off", "ANC", "transparency"][parsed.data[0]] ?? "?"}`;
    }
  }
  return { at: e.at, source: e.source, hex, note };
}

export default function ControlPanel() {
  const [tab, setTab] = useState<"live" | "demo">("demo");
  return (
    <div>
      <div className="flex gap-2">
        {(
          [
            ["demo", "Demo device"],
            ["live", "Live device"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              tab === id
                ? "bg-violet-600 text-white"
                : "border border-zinc-700 text-zinc-300 hover:border-zinc-500"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6">{tab === "live" ? <LiveDevice /> : <DemoDevice />}</div>
    </div>
  );
}

function LiveDevice() {
  const transportRef = useRef<WebBluetoothTransport | null>(null);
  const [available, setAvailable] = useState(false);
  const [status, setStatus] = useState<"idle" | "connecting" | "connected" | "error">("idle");
  const [name, setName] = useState("");
  const [battery, setBattery] = useState<number | null>(null);
  const [services, setServices] = useState<BleServiceInfo[]>([]);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setAvailable(WebBluetoothTransport.available);
  }, []);

  async function connect() {
    setStatus("connecting");
    setError("");
    setLog([]);
    setServices([]);
    setBattery(null);
    try {
      const t = new WebBluetoothTransport();
      transportRef.current = t;
      t.onFrame((e) => setLog((prev) => [...prev.slice(-(MAX_LOG - 1)), describe(e)]));
      t.onDisconnect(() => setStatus("idle"));
      const info = await t.connect();
      setName(info.name);
      setServices(info.services);
      setBattery(info.battery);
      setStatus("connected");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setStatus("error");
    }
  }

  async function disconnect() {
    await transportRef.current?.disconnect();
    transportRef.current = null;
    setStatus("idle");
    setServices([]);
    setLog([]);
  }

  function exportCapture() {
    const payload = {
      app: "OpenTune",
      capturedAt: new Date().toISOString(),
      device: name,
      battery,
      services,
      frames: log.map(({ at, source, hex }) => ({ at, source, hex })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `opentune-capture-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!available) {
    return (
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-6 text-sm text-amber-200">
        <p className="font-medium">Web Bluetooth is not available in this browser.</p>
        <p className="mt-2 text-amber-200/70">
          Use Chrome, Edge or Opera (desktop, or Chrome on Android), over HTTPS or localhost.
          Safari and Firefox do not support Web Bluetooth.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        {status !== "connected" ? (
          <button
            onClick={connect}
            disabled={status === "connecting"}
            className="rounded-lg bg-violet-600 px-5 py-2.5 font-medium text-white hover:bg-violet-500 disabled:opacity-50"
          >
            {status === "connecting" ? "Connecting..." : "Connect device"}
          </button>
        ) : (
          <>
            <button
              onClick={disconnect}
              className="rounded-lg border border-zinc-700 px-5 py-2.5 font-medium text-zinc-200 hover:border-zinc-500"
            >
              Disconnect
            </button>
            <button
              onClick={exportCapture}
              disabled={log.length === 0}
              className="rounded-lg border border-zinc-700 px-5 py-2.5 font-medium text-zinc-200 hover:border-zinc-500 disabled:opacity-50"
            >
              Export capture ({log.length} frames)
            </button>
          </>
        )}
        {status === "connected" && (
          <div className="flex items-center gap-3 text-sm">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-400">
              {name}
            </span>
            {battery !== null && (
              <span className="rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-zinc-300">
                Battery {battery}%
              </span>
            )}
          </div>
        )}
        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>

      <p className="max-w-2xl text-sm text-zinc-500">
        v1 live mode is read-only: pair your device in the OS first, connect here, then interact
        with the device (open the case, toggle ANC on the device, change a setting in the vendor
        app). Every notification frame appears below. Export the capture and attach it to a
        device request to grow the database.
      </p>

      {services.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
            Services ({services.length})
          </h2>
          <div className="space-y-2">
            {services.map((s) => (
              <div key={s.uuid} className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
                <div className="font-mono text-xs text-violet-300">{s.uuid}</div>
                {s.characteristics.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {s.characteristics.map((c) => (
                      <li key={c.uuid} className="flex flex-wrap gap-2 text-xs text-zinc-400">
                        <span className="font-mono">{c.uuid}</span>
                        {c.properties.map((p) => (
                          <span key={p} className="rounded bg-zinc-800 px-1.5 py-0.5">
                            {p}
                          </span>
                        ))}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {log.length > 0 && <FrameLog log={log} />}
    </div>
  );
}

function DemoDevice() {
  const transportRef = useRef<VirtualTransport | null>(null);
  const [connected, setConnected] = useState(false);
  const [battery, setBattery] = useState<{ left: number; right: number } | null>(null);
  const [anc, setAnc] = useState(0);
  const [log, setLog] = useState<LogEntry[]>([]);

  async function connect() {
    const t = new VirtualTransport();
    transportRef.current = t;
    t.onFrame((e) => {
      setLog((prev) => [...prev.slice(-(MAX_LOG - 1)), describe(e)]);
      const p = parseFrame(e.bytes);
      if (p && p.cmd === DEMO_COMMANDS.queryBattery && p.data.length >= 2) {
        setBattery({ left: p.data[0], right: p.data[1] });
      } else if (p && p.cmd === DEMO_COMMANDS.setAnc && p.data.length >= 1) {
        setAnc(p.data[0]);
      }
    });
    await t.connect();
    setConnected(true);
  }

  async function write(cmd: number, data: Uint8Array = new Uint8Array(0)) {
    await transportRef.current?.write(encodeCommand(cmd, data));
  }

  const ancLabels = ["Off", "ANC", "Transparency"];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-zinc-100">OpenTune Demo Buds</p>
            <p className="mt-1 text-sm text-zinc-500">
              A virtual device speaking the Edifier Legacy V1 frame codec - same pipeline as real
              hardware, no device needed.
            </p>
          </div>
          {!connected ? (
            <button
              onClick={connect}
              className="rounded-lg bg-violet-600 px-5 py-2.5 font-medium text-white hover:bg-violet-500"
            >
              Connect demo device
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => write(DEMO_COMMANDS.queryBattery)}
                className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-500"
              >
                Query battery
              </button>
              <button
                onClick={() => write(DEMO_COMMANDS.setAnc, Uint8Array.of((anc + 1) % 3))}
                className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-500"
              >
                Cycle ANC
              </button>
            </div>
          )}
        </div>

        {connected && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-zinc-800 p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Battery</p>
              {battery ? (
                <div className="mt-3 space-y-2">
                  {(
                    [
                      ["Left", battery.left],
                      ["Right", battery.right],
                    ] as const
                  ).map(([label, pct]) => (
                    <div key={label} className="flex items-center gap-3 text-sm">
                      <span className="w-12 text-zinc-400">{label}</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-zinc-300">{pct}%</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-zinc-500">Querying...</p>
              )}
            </div>
            <div className="rounded-lg border border-zinc-800 p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Noise control</p>
              <div className="mt-3 flex overflow-hidden rounded-lg border border-zinc-700">
                {ancLabels.map((label, i) => (
                  <div
                    key={label}
                    className={`flex-1 px-3 py-2 text-center text-sm ${
                      anc === i ? "bg-violet-600 text-white" : "text-zinc-300"
                    }`}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {log.length > 0 && <FrameLog log={log} />}
    </div>
  );
}

function FrameLog({ log }: { log: LogEntry[] }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        Protocol frames (newest last, max {MAX_LOG})
      </h2>
      <div className="max-h-72 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900/40">
        <table className="w-full text-xs">
          <tbody>
            {log.map((entry, i) => (
              <tr key={`${entry.at}-${i}`} className="border-b border-zinc-800/60 last:border-0">
                <td className="px-3 py-2 text-zinc-500">{entry.source}</td>
                <td className="px-3 py-2 text-zinc-400">{entry.note}</td>
                <td className="px-3 py-2 font-mono text-zinc-300">{entry.hex}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
