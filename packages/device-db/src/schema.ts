import { z } from "zod";

export const FEATURE_VALUES = [
  "battery",
  "anc",
  "eq",
  "touch",
  "game-mode",
  "wear-detection",
  "find",
  "rename",
  "prompt-volume",
  "firmware",
  "probe",
] as const;

export const DeviceDefinitionSchema = z.object({
  /** Definition format version. Bump on breaking schema changes. */
  schemaVersion: z.literal(1),
  /** Unique, lowercase, kebab-case id. */
  id: z.string().regex(/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/),
  brand: z.string().min(1),
  model: z.string().min(1),
  category: z.enum(["earbuds", "headphones", "neckband", "dac", "midi", "other"]),
  transport: z.enum(["ble-gatt", "spp-serial", "webhid", "webmidi"]),
  /** Service UUIDs the device exposes for control (BLE) or equivalent handles. */
  services: z.array(z.string()),
  identification: z.object({
    /** BLE advertised names the device is known to use. */
    advertisedNames: z.array(z.string()),
    /** Service UUIDs that uniquely identify the protocol family. */
    serviceUuids: z.array(z.string()),
  }),
  /** Protocol codec id from @opentune/protocol, or "unknown". */
  protocol: z.string().min(1),
  status: z.enum(["verified", "experimental", "capture-stage", "community-reported"]),
  features: z.array(z.enum(FEATURE_VALUES)).min(1),
  /** Firmware versions this definition was verified on. Empty unless verified. */
  verifiedOn: z.array(z.string()),
  /** Command map hints; shape depends on the protocol codec. */
  commands: z.record(z.string(), z.unknown()),
  notes: z.string(),
  /** Credits: capture authors, upstream protocol projects. */
  source: z.array(z.string()),
});

export type DeviceDefinition = z.infer<typeof DeviceDefinitionSchema>;
