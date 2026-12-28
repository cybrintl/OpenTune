import { describe, expect, it } from "vitest";
import { encodeCommand, parseFrame } from "../src/edifier/legacyV1";
import {
  encodeConnexCommand,
  parseConnexFrame,
} from "../src/edifier/connexV2";

describe("edifier legacy v1 framing", () => {
  it("round-trips a command with data", () => {
    const frame = encodeCommand(0xf2, Uint8Array.of(80, 74));
    const parsed = parseFrame(frame);
    expect(parsed).not.toBeNull();
    expect(parsed!.cmd).toBe(0xf2);
    expect(Array.from(parsed!.data)).toEqual([80, 74]);
  });

  it("round-trips a command with empty data", () => {
    const frame = encodeCommand(0xf0);
    const parsed = parseFrame(frame);
    expect(parsed).not.toBeNull();
    expect(parsed!.cmd).toBe(0xf0);
    expect(parsed!.data.length).toBe(0);
  });

  it("starts with the documented header", () => {
    const frame = encodeCommand(0xf2, Uint8Array.of(1, 2));
    expect(Array.from(frame.slice(0, 3))).toEqual([0xaa, 0xbb, 0xcc]);
    expect(frame[3]).toBe(3); // LEN = CMD + DATA
  });

  it("rejects corrupted checksums", () => {
    const frame = encodeCommand(0xf2, Uint8Array.of(1));
    frame[frame.length - 1] ^= 0xff;
    expect(parseFrame(frame)).toBeNull();
  });

  it("rejects foreign or truncated frames", () => {
    expect(parseFrame(Uint8Array.of(0, 1, 2, 3, 4, 5, 6, 7))).toBeNull();
    expect(parseFrame(Uint8Array.of(0xaa, 0xbb))).toBeNull();
  });
});

describe("edifier connex v2 framing", () => {
  it("round-trips a command with data", () => {
    const frame = encodeConnexCommand(0xf2, Uint8Array.of(80, 74));
    const parsed = parseConnexFrame(frame);
    expect(parsed).not.toBeNull();
    expect(parsed!.cmd).toBe(0xf2);
    expect(Array.from(parsed!.data)).toEqual([80, 74]);
  });

  it("round-trips a command with empty data", () => {
    const frame = encodeConnexCommand(0xf1);
    const parsed = parseConnexFrame(frame);
    expect(parsed).not.toBeNull();
    expect(parsed!.cmd).toBe(0xf1);
    expect(parsed!.data.length).toBe(0);
  });

  it("rejects corrupted checksums", () => {
    const frame = encodeConnexCommand(0xf2, Uint8Array.of(9, 9));
    frame[frame.length - 1] ^= 0x01;
    expect(parseConnexFrame(frame)).toBeNull();
  });

  it("rejects foreign frames", () => {
    expect(parseConnexFrame(encodeCommand(0xf2))).toBeNull();
  });
});
