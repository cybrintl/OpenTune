/** A parsed protocol command: command id plus its data payload. */
export interface Command {
  cmd: number;
  data: Uint8Array;
}
