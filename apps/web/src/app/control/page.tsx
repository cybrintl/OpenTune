import ControlPanel from "@/components/ControlPanel";

export const metadata = { title: "Control panel" };

export default function ControlPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Control panel</h1>
      <p className="mt-2 max-w-2xl text-zinc-400">
        Connect a real Bluetooth device to map and capture it, or open the demo device to see
        the full pipeline - UI, protocol codec, transport - without hardware.
      </p>
      <div className="mt-8">
        <ControlPanel />
      </div>
    </main>
  );
}
