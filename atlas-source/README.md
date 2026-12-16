# Full-body Anatomy Atlas

Open Anatomy Atlas.html in a current WebGL 2 browser. The model and runtime are embedded. A previously opened tab needs a reload.

Click a muscle on either side to select it. Drag to orbit, scroll or pinch to zoom, and right-drag or use two fingers to pan. The region menu frames a body area. The index isolates a structure. Click Origin or Insertion to frame just those sites. The square fit button between Isolate and Hide brings both sets of markers into view. The Attachments button hides or restores the overlay.

## Coverage

The index contains 146 entries, including individual heads, grouped muscles, the iliotibial tract and Achilles tendon. This is a selected educational atlas. Layers are viewing presets. Some shared tendons, fascial connections, attachment areas and neighbouring structures are omitted. The fibre pattern is illustrative.

Blue marks origins and gold marks insertions. The attachment layer draws through overlying tissue. Rotate the model to judge depth. Coloured patches are geometry from the atlas. Each solid dot marks one of these surfaces. Hollow rings show approximate landmarks. Of the 146 entries, 88 have atlas patches at both ends, 42 at one end, and 16 use approximate landmarks at both ends. Some entries combine patches and landmarks for a single end. Anatomical left muscle geometry and sites are mirrored for the right. The sites are illustrative and have not been clinically validated.

## Build and check

Run `npm ci` and `node build.mjs` in this directory. Run `node test.mjs` with Chrome installed for browser checks. The smoke test writes screenshots to a temporary directory and selects all entries. Run `python audit.py` with NumPy for mesh consistency and proximity checks. Distant shared attachments include the common erector spinae origin, biceps brachii tendon and Achilles tendon.

To regenerate the data, extract Z-Anatomy/Startup.blend from the upstream Z-Anatomy.zip. Run extract.py from its parent directory with Python 3.11, bpy 4.3.0 and numpy 1.26.4. Run `python pack.py /path/to/raw.npz` here to produce mesh.bin, mesh.json, extra.json and sites.json.

The first 34 entries match muscles.js and sites.txt in order. extended.txt defines the rest. Attachment fields use semicolon-separated references. The o/e codes are source object suffixes, with optional numeric ranges. Each field is explicitly assigned to its anatomical role because some source labels are reversed. Coordinates in mm are landmark hints. An @ suffix snaps the hint to a named mesh. These landmarks retain the approximate designation. Some points represent fascia or joints beyond the available mesh.

## Attribution

Adapted from [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) by Gauthier Kervyn and contributors, based on BodyParts3D by Kousaku Okubo, Database Center for Life Science. The adapted anatomy data are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes include selection, grouping, mirroring, triangulation, quantisation, new materials and attachment overlays. See the viewer information dialog for anatomy references. The Three.js licence is included in the HTML.

## Actions and self-care

Choose a movement in the action menu. Play isolates the selected side with its skeletal context. Pause and drag the slider to study a phase. Stop restores the previous view. You can still rotate or zoom the demonstration. A faint teal overlay shows parts of the muscle obscured by bone.

The 146 entries include 221 selectable demonstrations. Shared clips illustrate joint actions, not independent activation, clinical range of motion or a biomechanics simulation. Joint centres and excursions are approximations. Soft-tissue movements, fascial tension, swallowing, breathing and facial actions are schematic. Only representative actions are animated. Some shared structures remain simplified or omitted.

Stretch, Massage and Strengthen show regional options. Direct techniques are omitted for sensitive or inaccessible structures. General comfort suggestions do not replace assessment or a rehabilitation programme. See the information dialog for sources.

Run `node rig.test.mjs` for numeric animation and restoration checks on both sides. Run `node test.mjs` for browser tests, including playback and the care tabs. The action definitions in actions.js use the same IDs as the anatomy data. rig.js defines the example movements and mesh deformation, markers.js updates attachment overlays, and care.js holds the regional guides.


## Care demonstrations

Choose **Stretch**, **Massage** or **Strengthen** and then the button under a technique. The slider and playback controls operate on that study. Stop returns to the last atlas view. The guide hides attachment colours to keep them distinct from the contact symbol. The gold arrow shows the path of light contact, and the white dot travels in that direction. For a hold it approaches the surface. Do not copy the speed or infer force from the marker. The written instructions supply the setup and supporting objects.

The exercise catalogue in `strength.js` maps each structure ID to three movements or a clinical guidance message. Whole-body exercises use the shared pose system in `stretches.js`. Local movements use the action rig.

Run `node care.test.mjs` for the left and right guide checks. The motion presets in stretches.js are illustrative. The target zones in massage.js use surface intersections with the listed model meshes. Both sides share the same underlying technique descriptions.

The separate terms in [LICENSE](../LICENSE) apply to the code, anatomy data and libraries. See the [project README](../README.md) for sources.
