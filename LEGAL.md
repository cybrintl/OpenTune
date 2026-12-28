# Legal notes

*This is engineering documentation, not legal advice. It explains the rules
the project follows and why we believe the project is lawful.*

## Independence

OpenTune is an independent interoperability project. It is not affiliated
with, endorsed by, sponsored by, or connected to any audio device
manufacturer. Brand and model names appear only to identify compatible
hardware (nominative use); no vendor logos or marketing assets are used.

## Interoperability

Device settings protocols are functional interfaces, not protected
expression. Reverse engineering a device you own, to make it interoperate
with your own software, is widely recognized as lawful:

- In the United States, 17 U.S.C. Section 1201(f) permits reverse engineering
  "for the sole purpose of analyzing ... elements necessary to achieve
  interoperability", and case law (Sega v. Accolade, 9th Cir. 1992; Sony v.
  Connectix, 9th Cir. 2000; Lexmark v. Static Control, 6th Cir. 2004) has
  repeatedly protected interoperability engineering.
- In the European Union, Directive 2009/24/EC (Articles 5-6) permits
  observation and decompilation needed to achieve interoperability.

Many long-standing open-source projects operate on this basis (Gadgetbridge,
GalaxyBudsClient, Solaar, VIA, OpenMouse, PairFree and others).

## What this project never does

- Distribute vendor firmware, app binaries, keys or any copyrighted vendor asset.
- Circumvent DRM, encryption or any technical protection measure.
- Implement dangerous operations (firmware flashing, factory reset, unpairing).
- Use vendor trademarks beyond identifying compatibility.

## Architecture

The website serves static files. All communication with hardware happens
inside the user's own browser, initiated by the user, with the user's own
paired devices. No OpenTune-operated service ever connects to, reads or
modifies anyone's equipment.

## Contact

If you represent a manufacturer and have concerns, please open a discussion
or contact the maintainers; we will engage in good faith.
