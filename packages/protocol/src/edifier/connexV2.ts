import type { Command } from "../types";

export const EDIFIER_CONNEX_V2 = "edifier-connex-v2";

/**
 * Edifier "ConneX V2" framing, documented publicly by the EarLink project
 * (tested on XS3 firmware v1.0.4):
 *
 *     AA BB CC DD | EC | CMD | LEN (2 bytes, big endian) | DATA... | SUM8
 *
 * LEN counts DATA bytes only. SUM8 covers CMD..DATA (sum modulo 256); the
 * exact variant is assumed until confirmed by captures.
 */

const HEADER = Uint8Array.of(0xaa, 0xbb, 0xcc, 0xdd, 0xec);

function sum8(bytes: Uint8Array): number {
  let s = 0;
  for (const b of bytes) s = (s + b) & 0xff;
  return s & 0xff;
}

export function encodeConnexCommand(
  cmd: number,
  data: Uint8Array = new Uint8Array(0),
): Uint8Array {
  const middle = new Uint8Array(3 + data.length);
  middle[0] = cmd & 0xff;
  middle[1] = (data.length >> 8) & 0xff;
  middle[2] = data.length & 0xff;
  middle.set(data, 3);
  const frame = new Uint8Array(HEADER.length + middle.length + 1);
  frame.set(HEADER, 0);
  frame.set(middle, HEADER.length);
  frame[frame.length - 1] = sum8(middle);
  return frame;
}

/** Parse and checksum-validate a frame. Returns null for anything invalid. */
export function parseConnexFrame(bytes: Uint8Array): Command | null {
  if (bytes.length < HEADER.length + 3 + 1) return null;
  for (let i = 0; i < HEADER.length; i++) {
    if (bytes[i] !== HEADER[i]) return null;
  }
  const len = (bytes[HEADER.length + 1] << 8) | bytes[HEADER.length + 2];
  if (bytes.length < HEADER.length + 3 + len + 1) return null;
  const middle = bytes.slice(HEADER.length, HEADER.length + 3 + len);
  const check = bytes[HEADER.length + 3 + len];
  if (sum8(middle) !== check) return null;
  return { cmd: middle[0], data: middle.slice(3) };
}
