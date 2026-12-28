# Security policy

## Reporting a vulnerability

Use GitHub private vulnerability reporting on this repository (Security tab,
"Report a vulnerability"). Do not open public issues for vulnerabilities.
We aim to respond within 72 hours.

## Threat model

- All device communication runs **locally in the user's browser** via Web
  Bluetooth / Web Serial / WebHID / Web MIDI. OpenTune servers serve static
  files only; no device traffic, telemetry or analytics is ever sent to them.
- No accounts, no tracking cookies, no third-party scripts. Security headers
  and permissions policies are enforced on the served site.
- Writes to hardware are gated: v1 exposes read-only access to live devices
  (battery, service enumeration, capture) until a device definition is marked
  verified. Every future write path must implement read-back confirmation.
- Protocol parsing treats all device input as untrusted: frames are length-
  and checksum-validated before use.

## Hardening rules for contributors

- Never eval, never execute anything received from a device.
- Validate every frame (checksum and length) before acting on it.
- Keep dangerous operations (firmware, resets, pairing) out of scope.
