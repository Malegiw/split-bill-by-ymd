# Third-party notices

## Bencho

Parts of `index.html` are adapted from the free blocks and sounds of Bencho (https://bencho.dev, https://github.com/cabralorenzo/bencho), rewritten from React to plain DOM:

- `sounds/sounds.ts`: the interface sounds and their Web Audio scheduler
- `blocks/rolling-counter`: the odometer columns used for totals and item quantities
- `blocks/checklist`: the fill, tick and strike used for who has paid
- `blocks/slide-confirm`: the slide to mark everyone as paid
- `blocks/toast-stack`: the stacked notifications
- `blocks/picker`: the Assignees pill and list used to choose who ate each item
- `blocks/label-input`: the outlined field whose label sits on the top border
- `blocks/stacked-bars`: the ringed segment and gliding tip on the split bar
- `blocks/tilt`: the ticket that leans toward the pointer

The Bencho name, its mark and the photographs on bencho.dev are not covered by its licence and are not used here.

```
MIT License

Copyright (c) 2026 Lorenzo Cabra

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## cuelume

The sound `plop`, by way of Bencho, is rebuilt from the recipes of cuelume (https://cuelume.dev) by Daniel Belyi.

```
MIT License

Copyright (c) 2026 Daniel Belyi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## On-device receipt reading

Photo scanning without an API key loads, from the jsDelivr npm CDN at scan time and not bundled here:

- onnxruntime-web (MIT, Microsoft)
- `@nota-kit/models` 0.1.0 (Apache-2.0, Copyright 2026 Muhammad Luthfi Khusyasy, github.com/Khusyasy/nota-kit): `det.onnx` and `rec.onnx`, PP-OCRv6 small from PaddleOCR (Apache-2.0, PaddlePaddle authors), the recogniser tuned on Indonesian receipts. The files are used unchanged and checked by SHA-256. Its notice says `rec.onnx` carries a hidden watermark that identifies it. The way images are prepared for the two models follows nota-kit's own reader.
- tesseract.js (Apache-2.0), as the fallback reader

## Design rules read from

- Hallmark (nutlope/hallmark, MIT): the floor gates, checked with its sloplint.
- unslop (heydamir/unslop, CC BY 4.0, credit Damir Sokolovsky): the nine passes (spacing, colour, icons, copy, type, layout, details, visuals, motion) and the 4px spacing scale.
- Astryx (meta/astryx, MIT), Hairline (lucasmarkes/hairline, MIT) and 21st.dev: read for theming by CSS variables and hairline weight; no code from them is included.

## Design references

The layout and motion follow the published guidance of Arc (uiarc.dev) and patterns from beUI (beui.dev), including the shared highlight that glides between the buttons of the action tray (Arc floating button group). No source code from either is included.
