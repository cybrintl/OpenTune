import { encodeCommand, parseFrame } from "@opentune/protocol";
import type { TransportEvent } from "./types";

type FrameListener = (e: TransportEvent) => void;

/** Synthetic command set for the demo device (not a real vendor protocol). */
export const DEMO_COMMANDS = {
  queryBattery: 0xf2,
  setAnc: 0xa1,
} as const;

interface DemoState {
  left: number;
  right: number;
  anc: 0 | 1 | 2;
}

/**
 * A virtual device speaking the Edifier Legacy V1 frame codec, so the whole
 * pipeline (UI -> codec -> transport -> frames -> decode) runs without
 * hardware. Also used by tests and CI.
 */
export class VirtualTransport {
  readonly kind = "virtual";
  private state: DemoState = { left: 80, right: 74, anc: 0 };
  private frameListeners: FrameListener[] = [];
  private connected = false;

  onFrame(cb: FrameListener): void {
    this.frameListeners.push(cb);
  }

  async connect(): Promise<{ name: string }> {
    this.connected = true;
    await this.delay(150);
    this.emit(encodeCommand(DEMO_COMMANDS.queryBattery, Uint8Array.of(this.state.left, this.state.right)));
    return { name: "OpenTune Demo Buds (virtual)" };
  }

  async write(bytes: Uint8Array): Promise<void> {
    if (!this.connected) throw new Error("Virtual device not connected");
    const cmd = parseFrame(bytes);
    if (!cmd) return;
    await this.delay(120);
    if (cmd.cmd === DEMO_COMMANDS.queryBattery) {
      this.emit(
        encodeCommand(DEMO_COMMANDS.queryBattery, Uint8Array.of(this.state.left, this.state.right)),
      );
    } else if (cmd.cmd === DEMO_COMMANDS.setAnc && cmd.data.length > 0) {
      const mode = Math.min(2, Math.max(0, cmd.data[0])) as 0 | 1 | 2;
      this.state.anc = mode;
      this.emit(encodeCommand(DEMO_COMMANDS.setAnc, Uint8Array.of(mode)));
    }
  }

  async disconnect(): Promise<void> {
    this.connected = false;
  }

  private emit(bytes: Uint8Array): void {
    for (const cb of this.frameListeners) cb({ bytes, at: Date.now(), source: "virtual" });
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
