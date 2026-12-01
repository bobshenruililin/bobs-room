# Photographic sources for Bob and Opus

Every room now opens onto its own full-composition photograph at 1,024 to 2,400 pixels on the long edge. Eleven secondary images in the building and museum gallery still have reference-size files. The alternate rooftop jump (#19) also has a 768 × 1024 photograph ready for a later cut.

[View the Kitchen comparison](kitchen-detail.jpg) · [Read the research-poster comparison](library-detail.jpg)

## Where the blur came from

On the preceding Vercel preview, the Gallery photograph was 249 × 331 pixels and the Library photograph was 248 × 330. Each downloaded JPEG had the same SHA-256 digest as the file on the branch. The earlier fullscreen cover treatment magnified those pixels and cropped the photograph to fit the viewport. The MAGI films have their own video files.

Bob’s two chat messages supplied full-composition images of thirteen scenes. We matched each against its numbered sourcebook frame, applied the embedded colour profile to produce sRGB and removed metadata for web delivery. Gallery #03, Roof #40 and the other portrait exports keep their native 768 × 1024 composition. Gym #54 is horizontal. The Library poster #52 and Train #63 arrived at 1368 × 1824.

For Kitchen #26, a 1920 × 2560 archive photograph has finer detail than the supplied chat copy. The 1800 × 2400 web export keeps Bob’s hand, the duck and the inscriptions. Darkroom #34 already uses a 1800 × 2400 web export from Bob’s 4246 × 5662 HEIC. Both exports omit EXIF and GPS.

[Kitchen archive source](https://github.com/bobshenruililin/bobs-room/blob/b8eef89c88a8635be23905742421c3d9274763e8/archive/source/refrigerator-1920.webp) · [Original sourcebook](../../photo-sourcebook/catalog.md)

## Delivery sizes

The numbered JPEG preserves the full frame at up to 2,400 pixels on the long edge. For #26, #34, #52 and #63, a separate 810 × 1080 image at `frames/screen/NN.jpg` lets the browser choose a smaller download. Shorter originals keep their native dimensions. The Darkroom also has a [3072 × 4096 detail export](../round3/frames/detail/34.jpg) for inspecting the hand, lamp and developing tray. It is 1,996,323 bytes. The normal reveal keeps its existing 1800 × 2400 JPEG.

Use the native source for each export and convert the source colour profile to sRGB. Strip EXIF, GPS and other capture metadata. Add a detail image when the original contains more pixels than the normal export can deliver. An image already at its source resolution can be inspected directly.

## The remaining eleven photographs

For a larger six-print museum exhibition the remaining sources are #64, #69, #65, #81 and #70. Other secondary frames are #46 and #74 on the roof, #17 in the kitchen, #33 at the finish, #47 in the log cabin and #78 in meditation. If additional files become available, the two-digit number is enough to match them. The filenames below belong to the reference exports and can differ from the camera filenames.

| Room | Frame | Web pixels before → now | Source used or reference export to locate |
| --- | --- | --- | --- |
| Roof | 40 · Reaching toward the camera through blue hoops | 249 × 332 → 768 × 1024 | Bob’s chat photo · `6480EE56-5A18-49F1-9649-E11D7D7179BA_1_105_c.jpeg` |
| Roof | 46 · Wide eyes beside the shop-window eyes | 248 × 329 | Secondary reference · `8BCAAB7B-2DDD-4881-913A-3222A241547A_1_105_c.jpeg` |
| Roof | 74 · Two smiles at the café | 249 × 332 | Secondary reference · `CDF72D2A-634C-4A9C-BF96-3A981D7D680F_1_105_c.jpeg` |
| Gallery | 03 · Answering a marble figure | 249 × 331 → 768 × 1024 | Bob’s chat photo · `0A901E83-B552-4F2E-860A-3434C50EE48D_1_105_c.jpeg` |
| Gallery | 64 · Reaching for a marble offering | 247 × 329 | Secondary reference · `AC66FA08-F7F9-4C16-8067-DE6A62BDEEBE_1_105_c.jpeg` |
| Gallery | 69 · Offering a hand to the angel | 247 × 329 | Secondary reference · `C1CE127C-C8E9-4F78-9C67-4572EA9779F8_1_105_c.jpeg` |
| Gallery | 65 · Reaching toward the discus thrower | 247 × 329 | Secondary reference · `B0929638-4191-4A08-B695-90AB947D0780_1_105_c.jpeg` |
| Gallery | 81 · Hands beside a towering black form | 247 × 329 | Secondary reference · `DB2E7882-B9C2-41C0-8F76-70EFF3D20017_1_105_c.jpeg` |
| Gallery | 70 · An empty deckchair in the gallery | 310 × 233 | Secondary reference · `C88CB61F-4E1C-42D3-919C-AAE15984EF9A_1_105_c.jpeg` |
| Darkroom | 34 · At the red-lit developing tray | 1800 × 2400 | Original HEIC · `CA16046D-C02A-4D22-A730-9F9A54F10671_1_201_a.heic` |
| Kitchen | 26 · Presenting the animals in the fridge | 248 × 332 → 1800 × 2400 | 1920 × 2560 archive photograph · `3E27B79A-0C90-46A5-8317-A3E4CE00850D_1_105_c.jpeg` |
| Kitchen | 17 · Gesturing across the teal counter | 248 × 332 | Secondary reference · `23639197-0397-442A-9AC2-DDD5D9F358B7_1_105_c.jpeg` |
| Train | 63 · Between the train doors | 250 × 331 → 1368 × 1824 | Bob’s chat photo · `AA325812-DA0A-4C2D-8946-D6C4CFB235A7_4_5005_c.jpeg` |
| Stage | 09 · City Literary Awards 2026 ceremony | 249 × 329 → 768 × 1024 | Bob’s chat photo · `108F3CAC-8DFF-47B9-BF0B-2A8B1933C66D_1_105_c.jpeg` |
| Gym | 54 · Braced between giant chain links | 312 × 236 → 1024 × 768 | Bob’s chat photo · `92971D6A-B0C7-47DC-8DB7-F7661E595DC3_1_105_c.jpeg` |
| Library | 52 · Beside the Laidlaw cardiovascular research poster | 248 × 330 → 1368 × 1824 | Bob’s chat photo · `9180C0C4-0BBD-4167-B79F-CD9D0ACAEC67_4_5005_c.jpeg` |
| Reading room | 67 · Goat over a denim shoulder | 248 × 330 → 768 × 1024 | Bob’s chat photo · `B6DA15DC-4C28-4B4D-9DE0-45167BE342D4_1_105_c.jpeg` |
| Balcony | 15 · Using a map as a sunshade | 248 × 330 → 768 × 1024 | Bob’s chat photo · `21A8858F-2623-4E3F-AF67-001E5326887E_1_105_c.jpeg` |
| Finish line | 21 · 10K finisher with the heart sign | 248 × 331 → 768 × 1024 | Bob’s chat photo · `30179102-72B8-45A9-BAF1-1F865B3DDF88_1_105_c.jpeg` |
| Finish line | 33 · Finisher medal and HKU Med shin | 248 × 329 | Secondary reference · `4E03B581-770F-46ED-BC68-780AC76E7E22_1_105_c.jpeg` |
| Log cabin | 76 · Log held overhead at sundown | 248 × 332 → 768 × 1024 | Bob’s chat photo · `D0E90F6A-7ECC-4422-811C-35EBF68A8FC7_1_105_c.jpeg` |
| Log cabin | 47 · The log lift seen through a second camera | 248 × 332 | Secondary reference · `8BE80EDE-D9C0-45D7-9CA3-AC18DE65D941_1_105_c.jpeg` |
| Meditation | 85 · Seated beneath the platform banners | 249 × 332 → 768 × 1024 | Bob’s chat photo · `E5BE3F5E-24C5-4392-9605-30F8DA25A3AA_1_105_c.jpeg` |
| Meditation | 78 · Light beams behind a seated portrait | 311 × 233 | Secondary reference · `D30EEFE6-2D8C-42FF-9D10-13565360AA46_1_105_c.jpeg` |

The two museum photographs #81 and #70 live under `v2/lab/media/`. All other numbers in this table map to `docs/redesign/ideation/round3/frames/NN.jpg`.
