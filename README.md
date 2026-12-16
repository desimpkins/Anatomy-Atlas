# Anatomy Atlas

Explore the full skeleton and 146 selectable structures in an interactive 3D viewer. Click a muscle to see its attachments, watch a joint action, or explore stretches, massage techniques and strengthening exercises.

**[Open Anatomy Atlas in your browser](https://desimpkins.github.io/Anatomy-Atlas/)**

For offline use, **[download Anatomy Atlas.html](./Anatomy%20Atlas.html)** using GitHub’s download button, then open the saved file in a modern browser with WebGL 2 enabled. The model, code and instructions are embedded. No server or account is needed. Reference links open external sites.

## Try it

1. Select the gluteus maximus. Drag to rotate, scroll or pinch to zoom, and right-drag or pan with two fingers. Choose a region to reframe the model.
2. Use the layer controls or **Hide** to expose deeper structures. The index isolates a structure. In **Attachments**, select **Origin** or **Insertion** to zoom to the blue or gold markers. Solid dots mark mapped surfaces. Hollow rings indicate estimated landmarks.
3. Select **Hip extension** and press **Play**. Use the slider to examine a pose. **Stop** restores the previous view.
4. Under **Stretch**, select **Show stretch** for a technique. Read the setup instructions as well. The animation focuses on joint motion and can omit hands, support surfaces, towels and other aids.
5. Under **Massage**, select **Show contact**. The white ring indicates a suggested area on the muscle surface. The gold arrow and moving white dot show travel along the surface or light inward contact for a hold. The animation resets between strokes. Rotate to see the direction from another angle.
6. Under **Strengthen**, choose **Show exercise** to preview a movement. Read the written instructions for equipment, resistance and supports. Small motions can represent gentle holds.

## What the illustrations mean

This educational model uses one adult anatomy and a selection of structures. Some entries represent groups, individual heads, fascia or tendons. Layer groupings, fibre patterns and joint paths are illustrative. A reference pose may be shared across related muscles. The model does not calculate tissue strain, force, pressure or a safe range of motion.

The 146 entries offer 221 action selections, 419 stretch or mobility selections, 339 contact demonstrations and 390 exercise selections per side. These counts include shared techniques. The software checks whether demonstrations load and move. They have not been clinically validated.

**Use the guides for general education only.** The contact marker can indicate a nearby superficial muscle when the selected structure lies deep. It is not a diagnostic point. Avoid pressure on joints, bones, nerves, blood vessels, the throat, eye area or injured tissue. Do not massage an unusually hot, swollen or painful limb. Seek urgent medical advice for a possible blood clot. Stop for pain, tingling, numbness or dizziness. Ask a qualified clinician about symptoms, injury, surgery or individual restrictions. See [NHS blood clot guidance](https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/) and [NCCIH massage safety](https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know).

## Sources and attribution

### Anatomy data

- **Z-Anatomy - The libre 3D atlas of anatomy - CC-BY-SA 4.0**. Gauthier Kervyn and [Z-Anatomy contributors](https://github.com/Z-Anatomy/Models-of-human-anatomy#authors). [Upstream model, licence and attributions](https://github.com/Z-Anatomy/Models-of-human-anatomy) and [source archive](https://github.com/Z-Anatomy/Models-of-human-anatomy/blob/master/Z-Anatomy.zip). The archive used here has SHA-256 `e029688545627bd0214b269e1063143abb580aad72b2c2445d6d8a9a0d9da736`.
- **BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan**. Original model by Kousaku Okubo. [Original attribution and database link](https://github.com/Z-Anatomy/Models-of-human-anatomy#models) and [licence](https://creativecommons.org/licenses/by-sa/2.1/jp/).
- The model uses selected skeletal, muscle and attachment geometry from `Z-Anatomy/Startup.blend`. Changes include regrouping, triangulation, quantisation, reflection of left-side muscles and sites, colour, motion and attachment overlays. No original Blender scripts, glossary, scans or raw archive are distributed. See upstream credits for the larger atlas and its additional contributors.
- The adapted model and model-derived data are available separately in [atlas-source](./atlas-source/) under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The selection and landmark mappings are in [sites.txt](./atlas-source/sites.txt) and [extended.txt](./atlas-source/extended.txt). Eighty-eight entries have atlas patches at both ends, 42 at one end and 16 use approximate landmarks at both ends. Some entries include both kinds of marker.

### Anatomy and actions

Descriptions in [muscles.js](./atlas-source/muscles.js), [extended.txt](./atlas-source/extended.txt) and [actions.js](./atlas-source/actions.js) summarise anatomical information. The following are regional reading references from TeachMeAnatomy unless otherwise indicated.

| Region | References |
| --- | --- |
| Face, jaw and neck | [Mastication](https://teachmeanatomy.info/head/muscles/mastication/) · [Facial expression](https://teachmeanatomy.info/head/muscles/facial-expression/) · [Scalenes](https://teachmeanatomy.info/neck/muscles/scalene/) · [Suboccipitals](https://teachmeanatomy.info/neck/muscles/suboccipital/) · [Infrahyoids](https://teachmeanatomy.info/neck/muscles/infrahyoid/) · [Sternocleidomastoid](https://teachmeanatomy.info/encyclopaedia/s/sternocleidomastoid/) |
| Back and trunk | [Intrinsic back](https://teachmeanatomy.info/back/muscles/intrinsic/) · [Superficial back](https://teachmeanatomy.info/back/muscles/superficial/) · [Abdominal wall](https://teachmeanatomy.info/abdomen/muscles/abdominal-wall/) · [Posterior abdominal wall](https://teachmeanatomy.info/abdomen/muscles/posterior-wall/) · [Serratus posterior inferior](https://teachmeanatomy.info/encyclopaedia/s/serratus-posterior-inferior/) · [Kenhub on iliocostalis](https://www.kenhub.com/en/library/anatomy/iliocostalis-muscle) |
| Shoulder and upper limb | [Pectoral region](https://teachmeanatomy.info/upper-limb/muscles/pectoral-region/) · [Shoulder](https://teachmeanatomy.info/upper-limb/muscles/shoulder/intrinsic/) · [Upper arm](https://teachmeanatomy.info/upper-limb/muscles/upper-arm/) · [Anterior forearm](https://teachmeanatomy.info/upper-limb/muscles/anterior-forearm/) · [Posterior forearm](https://teachmeanatomy.info/upper-limb/muscles/posterior-forearm/) · [Hand](https://teachmeanatomy.info/upper-limb/muscles/hand/) |
| Hip and thigh | [Glutes and hip rotators](https://teachmeanatomy.info/lower-limb/muscles/gluteal-region/) · [Hamstrings](https://teachmeanatomy.info/lower-limb/muscles/thigh/hamstrings/) · [Medial thigh](https://teachmeanatomy.info/lower-limb/muscles/thigh/medial-compartment/) · [Anterior thigh](https://teachmeanatomy.info/lower-limb/muscles/thigh/anterior-compartment/) · [Kenhub on the iliotibial tract](https://www.kenhub.com/en/library/anatomy/iliotibial-band) |
| Lower leg and foot | [Posterior leg](https://teachmeanatomy.info/lower-limb/muscles/leg/posterior-compartment/) · [Anterior leg](https://teachmeanatomy.info/lower-limb/muscles/leg/anterior-compartment/) · [Lateral leg](https://teachmeanatomy.info/lower-limb/muscles/leg/lateral-compartment/) · [Foot](https://teachmeanatomy.info/lower-limb/muscles/foot/) |

### Strengthening exercises

[Exercise instructions and motion settings](./atlas-source/strength.js) pair three options with each of 130 entries. Exercises are shared across muscles that work together. Some entries show regional training, including calf exercises for the Achilles tendon. The other 16 entries cover facial, eyelid, jaw and swallowing structures and offer guidance on individual assessment. The groupings, wording and simplified poses are original educational interpretations of the following resources. No single source validates every pairing or pose.

| Topic | References |
| --- | --- |
| Standing strength, hips and trunk | [NHS strength exercises](https://www.nhs.uk/live-well/exercise/strength-exercises/) · [Cambridge University Hospitals hip exercises](https://www.cuh.nhs.uk/patient-information/hip-strengthening-exercises/) · [Worcestershire Acute Hospitals core stability](https://www.worcsacute.nhs.uk/~documents/documents/patient-information-leaflets-a-z/core-stability-1-physiotherapy//?layout=file) |
| Neck and shoulder control | [St George’s neck exercises](https://www.stgeorges.nhs.uk/wp-content/uploads/2023/09/PHY_NPA.pdf) · [NHS Scotland shoulder rehabilitation](https://rightdecisions.scot.nhs.uk/media/alqcguhk/shoulder-rehabilitation-exercises.pdf) |
| Forearm, wrist and hand | [Royal United Hospitals Bath wrist exercises](https://ruh.nhs.uk/patients/patient_information/HTH024_Wrist_Exercises.pdf) · [Guy’s and St Thomas’ therapeutic putty](https://www.guysandstthomas.nhs.uk/health-information/therapeutic-putty-exercises-hand-and-finger-strength) |
| Foot and ankle | [Cambridge University Hospitals ankle exercises](https://www.cuh.nhs.uk/patient-information/caring-for-your-ankle-injury/) |
| Individual assessment and precautions | [NHS jaw guidance](https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/) · [Royal Berkshire swallowing exercises](https://www.royalberkshire.nhs.uk/media/k32d0dh1/masako-swallow-exercise-base-of-tongue-strengthening-_feb26.pdf) · [NHS Bell’s palsy](https://www.nhs.uk/conditions/bells-palsy/) · [NHS stroke symptoms](https://www.nhs.uk/conditions/stroke/symptoms/) |

### Stretch, mobility and contact guidance

The following sources informed the guidance. The wording, grouping of options, pose sequences, coordinates, arrow paths and playback speeds are original educational interpretations. These sources do not specify or endorse every technique, marker or animation. Exact hand placements and movement timings are not measurements from those sources.

| Topic | References |
| --- | --- |
| General stretching and warm-up | [Mayo Clinic basic stretches](https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20546848) · [NHS post-exercise stretching](https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/) · [NHS flexibility exercises](https://www.nhs.uk/live-well/exercise/flexibility-exercises/) |
| Hip, thigh, ankle and calf | [Cambridge University Hospitals hip stretches](https://www.cuh.nhs.uk/patient-information/stretches-for-the-hip/) · [Royal United Hospitals Bath calf stretches (PDF)](https://www.ruh.nhs.uk/patients/patient_information/PHY020_Guide_to_stretching_your_calf_muscles.pdf) |
| Back, trunk and neck | [Berkshire Healthcare mid-back exercises](https://www.berkshirehealthcare.nhs.uk/advice/mid-back-pain) · [Leicester lumbar stretches (PDF)](https://yourhealth.leicestershospitals.nhs.uk/library/csi/therapies/women-s-health/704-lumbar-spine-stretches/file) · [Chelsea and Westminster neck guidance](https://www.chelwest.nhs.uk/your-visit/patient-leaflets/medicine-services/neck-pain) · [NHS sitting exercises](https://www.nhs.uk/live-well/exercise/sitting-exercises/) |
| Shoulder, forearm, wrist and hand | [NHS Scotland shoulder rehabilitation (PDF)](https://rightdecisions.scot.nhs.uk/media/alqcguhk/shoulder-rehabilitation-exercises.pdf) · [Frimley Health hand exercises](https://www.fhft.nhs.uk/patients-and-visitors/patient-information-library/hand-exercises-advice-sheet) · [Maidstone and Tunbridge Wells hand and wrist](https://www.mtw.nhs.uk/hand-and-wrist/) |
| Jaw, relaxation and light contact | [Liverpool jaw exercises](https://www.uhliverpool.nhs.uk/patients-and-visitors/patient-leaflets/temporomandibular-joint-exercises-pif-370-v6pdf) · [Dudley Group relaxation](https://www.dgft.nhs.uk/leaflet/relaxation/) · [Plymouth upper limb care](https://www.plymouthhospitals.nhs.uk/display-pil/pil-upper-limb-care-8098/) |
| Massage precautions | [NCCIH overview](https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know) · [Sherwood Forest Hospitals massage leaflet (PDF)](https://www.sfh-tr.nhs.uk/media/ulibntp2/pil202401-05-ma-massage.pdf) · [NHS deep vein thrombosis](https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/) |

The [care guide](./atlas-source/care.js) maps these themes to regional suggestions. [Stretch poses](./atlas-source/stretches.js), [massage surface projections](./atlas-source/massage.js) and the [action rig](./atlas-source/rig.js) are implemented in code. Some sensitive areas have no direct contact or self-stretch option.

## Build and test

Use Node.js with npm. Run these commands from the repository root.

```sh
cd atlas-source
npm ci
npm run build
npm test
npm run test:browser
```

The browser test needs Google Chrome. The build uses [esbuild](https://github.com/evanw/esbuild), the browser checks use [Playwright](https://github.com/microsoft/playwright), and the viewer uses [Three.js](https://github.com/mrdoob/three) including OrbitControls. Versions are pinned in the [lockfile](./atlas-source/package-lock.json). The optional extraction process uses [Blender's Python API](https://docs.blender.org/api/4.3/) and [NumPy](https://numpy.org/). See the [developer guide](./atlas-source/README.md) for details.

## Licence and commercial permission

The independent application code and original guidance are **source-available for free noncommercial use, modification and redistribution** under the custom [Anatomy Atlas Noncommercial Licence](./LICENSE). Obtain prior written permission for commercial use of those materials. Open a commercial licensing issue in this repository with a description of the intended use. Do not include private contact information or health details in public issues.

The model and adapted anatomy data retain [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en), which allows commercial reuse under its terms. Three.js retains its [MIT licence](./THIRD_PARTY_NOTICES.txt). Packaging these together in one HTML file does not change the individual licences.
