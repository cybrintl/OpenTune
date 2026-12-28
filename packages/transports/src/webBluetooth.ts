import type { TransportEvent } from "./types";

/**
 * Services we ask the browser to expose. Web Bluetooth only grants access to
 * services listed here, so this list grows as protocol families are added.
 */
export const CANDIDATE_SERVICES: string[] = [
  "0000180a-0000-1000-8000-00805f9b34fb", // Device Information
  "0000180f-0000-1000-8000-00805f9b34fb", // Battery
  "00003800-0000-1000-8000-00805f9b34fb", // Edifier (advertised)
  "00000d03-0000-1000-8000-00805f9b34fb", // Edifier ConneX
  "0000ff00-0000-1000-8000-00805f9b34fb", // vendor-common
  "0000ff01-0000-1000-8000-00805f9b34fb", // vendor-common
  "0000fee7-0000-1000-8000-00805f9b34fb", // vendor-common
];

export interface BleCharacteristicInfo {
  uuid: string;
  properties: string[];
}

export interface BleServiceInfo {
  uuid: string;
  characteristics: BleCharacteristicInfo[];
}

export interface BleConnectResult {
  name: string;
  services: BleServiceInfo[];
  battery: number | null;
}

type FrameListener = (e: TransportEvent) => void;

/**
 * Web Bluetooth (BLE GATT) transport. v1 is read/probe oriented: connect,
 * enumerate, subscribe to notifications, read the standard battery level.
 */
export class WebBluetoothTransport {
  readonly kind = "ble-gatt";
  private device: any = null;
  private frameListeners: FrameListener[] = [];
  private disconnectListeners: (() => void)[] = [];

  static get available(): boolean {
    return typeof navigator !== "undefined" && "bluetooth" in navigator;
  }

  onFrame(cb: FrameListener): void {
    this.frameListeners.push(cb);
  }

  onDisconnect(cb: () => void): void {
    this.disconnectListeners.push(cb);
  }

  async connect(): Promise<BleConnectResult> {
    if (!WebBluetoothTransport.available) {
      throw new Error("Web Bluetooth is not available. Use Chrome or Edge over HTTPS.");
    }
    const device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: CANDIDATE_SERVICES,
    });
    this.device = device;
    device.addEventListener("gattserverdisconnected", () => {
      for (const cb of this.disconnectListeners) cb();
    });
    const server = await device.gatt.connect();
    const services: BleServiceInfo[] = [];
    let battery: number | null = null;
    const primary = await server.getPrimaryServices();
    for (const service of primary) {
      const characteristics: BleCharacteristicInfo[] = [];
      const chars = await service.getCharacteristics();
      for (const ch of chars) {
        const props = ch.properties ?? {};
        characteristics.push({
          uuid: ch.uuid,
          properties: Object.keys(props).filter((k) => (props as any)[k]),
        });
        if (props.notify) {
          await ch.startNotifications();
          ch.addEventListener("characteristicvaluechanged", (event: any) => {
            const dv: DataView | undefined = event?.target?.value;
            if (!dv) return;
            this.emit(dv, ch.uuid);
          });
        }
        if (ch.uuid === "00002a19-0000-1000-8000-00805f9b34fb" && props.read) {
          const dv = await ch.readValue();
          battery = dv.getUint8(0);
        }
      }
      services.push({ uuid: service.uuid, characteristics });
    }
    return { name: device.name ?? "Unknown device", services, battery };
  }

  /** Write to a specific characteristic (used only by verified drivers). */
  async write(serviceUuid: string, characteristicUuid: string, bytes: Uint8Array): Promise<void> {
    if (!this.device?.gatt?.connected) throw new Error("Not connected");
    const service = await this.device.gatt.getPrimaryService(serviceUuid);
    const ch = await service.getCharacteristic(characteristicUuid);
    await ch.writeValue(bytes);
  }

  async disconnect(): Promise<void> {
    this.device?.gatt?.disconnect?.();
    this.device = null;
  }

  private emit(dv: DataView, source: string): void {
    const bytes = new Uint8Array(dv.buffer, dv.byteOffset, dv.byteLength);
    for (const cb of this.frameListeners) cb({ bytes, at: Date.now(), source });
  }
}
