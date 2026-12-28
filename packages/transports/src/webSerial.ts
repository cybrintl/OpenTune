import type { TransportEvent } from "./types";

type FrameListener = (e: TransportEvent) => void;

/**
 * Web Serial transport for Bluetooth Classic SPP devices (a paired SPP device
 * appears as a serial port on desktop OSes). v1 captures line-oriented hex
 * output; real SPP drivers will frame by protocol instead of by line.
 */
export class WebSerialTransport {
  readonly kind = "spp-serial";
  private port: any = null;
  private reader: any = null;
  private frameListeners: FrameListener[] = [];
  private running = false;

  static get available(): boolean {
    return typeof navigator !== "undefined" && "serial" in navigator;
  }

  onFrame(cb: FrameListener): void {
    this.frameListeners.push(cb);
  }

  async connect(baudRate = 115200): Promise<void> {
    if (!WebSerialTransport.available) {
      throw new Error("Web Serial is not available. Use desktop Chrome or Edge.");
    }
    this.port = await navigator.serial.requestPort();
    await this.port.open({ baudRate });
    this.running = true;
    this.readLoop().catch(() => undefined);
  }

  private async readLoop(): Promise<void> {
    const decoder = new TextDecoder();
    while (this.running && this.port?.readable) {
      this.reader = this.port.readable.getReader();
      try {
        for (;;) {
          const { value, done } = await this.reader.read();
          if (done) break;
          const text = decoder.decode(value);
          for (const line of text.split(/\r?\n/)) this.emitHex(line.trim());
        }
      } finally {
        this.reader.releaseLock();
      }
    }
  }

  private emitHex(line: string): void {
    const parts = line.split(/\s+/).filter((p) => /^[0-9a-fA-F]{1,2}$/.test(p));
    if (parts.length === 0) return;
    const bytes = Uint8Array.from(parts, (p) => parseInt(p, 16));
    for (const cb of this.frameListeners) cb({ bytes, at: Date.now(), source: "serial" });
  }

  async write(bytes: Uint8Array): Promise<void> {
    if (!this.port?.writable) throw new Error("Serial port not open");
    const writer = this.port.writable.getWriter();
    try {
      await writer.write(bytes);
    } finally {
      writer.releaseLock();
    }
  }

  async disconnect(): Promise<void> {
    this.running = false;
    try {
      await this.reader?.cancel?.();
    } catch {
      /* already closed */
    }
    try {
      await this.port?.close?.();
    } catch {
      /* already closed */
    }
    this.port = null;
  }
}
