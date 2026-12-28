/** A frame of device I/O observed by a transport. */
export interface TransportEvent {
  bytes: Uint8Array;
  at: number;
  /** Transport-specific origin, e.g. "virtual", "serial" or a characteristic uuid. */
  source: string;
}

// Minimal ambient declarations for the browser device APIs OpenTune uses
// (Web Bluetooth, Web Serial). Deliberately loose: the surface is small and
// properly scoped types land together with the drivers that need them.
// Declared here (not in a standalone .d.ts) so every program that imports a
// transport module also sees these globals.
declare global {
  interface Navigator {
    readonly bluetooth?: any;
    readonly serial?: any;
  }
}
