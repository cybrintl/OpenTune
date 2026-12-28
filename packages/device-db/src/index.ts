import { DeviceDefinitionSchema, type DeviceDefinition } from "./schema";
import edifierW820nb from "./definitions/edifier-w820nb.json";
import edifierXs3 from "./definitions/edifier-xs3.json";
import genericBle from "./definitions/generic-ble.json";

const raw: unknown[] = [edifierW820nb, edifierXs3, genericBle];

/** All bundled device definitions, schema-validated at load. */
export const deviceDefinitions: DeviceDefinition[] = raw.map((r) =>
  DeviceDefinitionSchema.parse(r),
);

export function getDeviceDefinition(id: string): DeviceDefinition | null {
  return deviceDefinitions.find((d) => d.id === id) ?? null;
}

/** Best-effort match of a connected device name against the database. */
export function findDefinitionByName(name: string): DeviceDefinition | null {
  const lower = name.toLowerCase();
  return (
    deviceDefinitions.find((d) =>
      d.identification.advertisedNames.some((n) => n.toLowerCase() === lower),
    ) ?? null
  );
}

export * from "./schema";
