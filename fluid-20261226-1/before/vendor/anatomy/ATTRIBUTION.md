# Anatomy asset attribution

`upper-limb.bin/.json`, `vessels.bin/.json` and `body.bin/.json` are adapted from **BodyParts3D**, © The Database Center for Life Science,
licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

- Licence record: <https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html>
- Dataset: <https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html> (BodyParts3D 4.0, `isa_BP3D_4.0_obj_99.zip`)
- Publication: Mitsuhashi et al. (2009), BodyParts3D: 3D structure database for anatomical concepts. <https://doi.org/10.1093/nar/gkn613>
- The files here are made straight from that official download (`isa_BP3D_4.0_obj_99.zip`; flagship/scans names every
  part's official file). The tutorial and cue pictures were drawn from an earlier conversion of the same download: Human Atlas
  (commit f5d5b74) as packaged in `@dagno/anatomy-model@0.1.2`, both under CC BY 4.0.
- Some official OBJ files still carry a header comment naming CC BY-SA 2.1 Japan. The database's notice of 2026-11-26 says
  CC BY 4.0 is the licence in force: <https://dbarchive.biosciencedbc.jp/update_histories/180>

Changes made here (flagship/scans/build-scans.mjs):
- Kept only the right upper limb (30 bones, 46 muscles) and, separately, the trunk, head and legs (135 bones, 64 major
  superficial muscles and fascia). The optional vessel payload keeps 39 right hand/forearm arteries and 21 veins. Teeth, cartilage, discs, nerves and organs are dropped.
- Positions quantized to int16 (0.05 mm upper limb, 0.1 mm body). The left arm is the right arm mirrored at run time.
- Changed from the official files: frame (millimetres, Z up to metres, Y up), triangles reduced, positions rounded.
- Five leg structures that the source files under the skeletal system (tibialis anterior, fibularis longus, iliotibial
  tract) are drawn as muscle/fascia.

The overlay is illustrative and not for diagnosis. Show this credit wherever the models appear (the demo page does).
Not used, on purpose: Z-Anatomy (CC BY-SA 4.0) and non-commercial Sketchfab models.
