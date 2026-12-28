import type { Command } from "../types";

export const EDIFIER_LEGACY_V1 = "edifier-legacy-v1";

/**
 * Edifier "Legacy V1" framing, documented publicly by the EarLink project
 * (tested on W820NB firmware v1.0.6):
 *
 *     AA BB CC | LEN | CMD | DATA... | CRC16 (big endian)
 *
 * LEN counts CMD + DATA bytes. The exact CRC16 variant and EarLink's note
 * about a trailing 0x2019 constant still need confirmation from captures;
 * CRC16/CCITT-FALSE is the current assumption and is verified round-trip
 * by unit tests. Treat decode results as untrusted until a definition
 * reaches "experimental" status.
 */

const HEADER = Uint8Array.of(0xaa, 0xbb, 0xcc);

/** CRC-16/CCITT-FALSE (poly 0x1021, init 0xFFFF). */
export function crc16Ccitt(bytes: Uint8Array): number {
  let crc = 0xffff;
  for (const b of bytes) {
    crc ^= b << 8;
    for (let i = 0; i < 8; i++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc & 0xffff;
}

export function encodeCommand(cmd: number, data: Uint8Array = new Uint8Array(0)): Uint8Array {
  const body = new Uint8Array(1 + data.length);
  body[0] = cmd & 0xff;
  body.set(data, 1);
  const crc = crc16Ccitt(body);
  const frame = new Uint8Array(HEADER.length + 1 + body.length + 2);
  frame.set(HEADER, 0);
  frame[3] = body.length & 0xff;
  frame.set(body, 4);
  frame[frame.length - 2] = (crc >> 8) & 0xff;
  frame[frame.length - 1] = crc & 0xff;
  return frame;
}

/** Parse and checksum-validate a frame. Returns null for anything invalid. */
export function parseFrame(bytes: Uint8Array): Command | null {
  if (bytes.length < HEADER.length + 1 + 1 + 2) return null;
  for (let i = 0; i < HEADER.length; i++) {
    if (bytes[i] !== HEADER[i]) return null;
  }
  const len = bytes[3];
  if (len < 1 || bytes.length < 4 + len + 2) return null;
  const body = bytes.slice(4, 4 + len);
  const crc = (bytes[4 + len] << 8) | bytes[5 + len];
  if (crc16Ccitt(body) !== crc) return null;
  return { cmd: body[0], data: body.slice(1) };
}

/** Command ids documented by EarLink for the XS3-era devices. */
export const XS3_COMMANDS = {
  batteryLr: 0xf2,
  gestureLeft: 0xf0,
  gestureRight: 0xf1,
} as const;
