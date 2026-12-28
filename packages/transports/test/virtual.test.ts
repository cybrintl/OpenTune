import { describe, expect, it } from "vitest";
import { encodeCommand, parseFrame } from "@opentune/protocol";
import { VirtualTransport, DEMO_COMMANDS } from "../src/virtual";

describe("VirtualTransport", () => {
  it("emits a parseable battery frame on connect", async () => {
    const t = new VirtualTransport();
    const frames: Uint8Array[] = [];
    t.onFrame((e) => frames.push(e.bytes));
    await t.connect();
    const parsed = frames.map((b) => parseFrame(b)).filter((p) => p !== null);
    expect(parsed.some((p) => p!.cmd === DEMO_COMMANDS.queryBattery)).toBe(true);
  });

  it("answers a battery query and confirms ANC writes", async () => {
    const t = new VirtualTransport();
    const frames: Uint8Array[] = [];
    t.onFrame((e) => frames.push(e.bytes));
    await t.connect();
    frames.length = 0;
    await t.write(encodeCommand(DEMO_COMMANDS.queryBattery));
    await t.write(encodeCommand(DEMO_COMMANDS.setAnc, Uint8Array.of(1)));
    await new Promise((r) => setTimeout(r, 50));
    const parsed = frames.map((b) => parseFrame(b)).filter((p) => p !== null);
    const battery = parsed.find((p) => p!.cmd === DEMO_COMMANDS.queryBattery);
    expect(battery).toBeDefined();
    expect(battery!.data.length).toBe(2);
    const anc = parsed.find((p) => p!.cmd === DEMO_COMMANDS.setAnc);
    expect(anc).toBeDefined();
    expect(anc!.data[0]).toBe(1);
  });

  it("ignores writes that are not valid frames", async () => {
    const t = new VirtualTransport();
    const frames: Uint8Array[] = [];
    t.onFrame((e) => frames.push(e.bytes));
    await t.connect();
    frames.length = 0;
    await t.write(Uint8Array.of(1, 2, 3));
    await new Promise((r) => setTimeout(r, 50));
    expect(frames.length).toBe(0);
  });
});
