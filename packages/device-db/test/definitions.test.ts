import { describe, expect, it } from "vitest";
import { DeviceDefinitionSchema, deviceDefinitions } from "../src";

describe("device definitions", () => {
  it("loads and schema-validates every bundled definition", () => {
    expect(deviceDefinitions.length).toBeGreaterThanOrEqual(3);
    for (const d of deviceDefinitions) {
      expect(DeviceDefinitionSchema.safeParse(d).success).toBe(true);
    }
  });

  it("has unique ids", () => {
    const ids = deviceDefinitions.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("rejects invalid definitions", () => {
    expect(DeviceDefinitionSchema.safeParse({ nope: true }).success).toBe(false);
    expect(
      DeviceDefinitionSchema.safeParse({
        schemaVersion: 1,
        id: "bad id with spaces",
        brand: "X",
        model: "Y",
        category: "earbuds",
        transport: "ble-gatt",
        services: [],
        identification: { advertisedNames: [], serviceUuids: [] },
        protocol: "p",
        status: "not-a-status",
        features: ["battery"],
        verifiedOn: [],
        commands: {},
        notes: "",
        source: [],
      }).success,
    ).toBe(false);
  });
});
