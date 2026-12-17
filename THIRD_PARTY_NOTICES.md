Third-party components
======================

This repository bundles two third-party components. They keep their own
licenses; the MIT license of this repository (LICENSE) does not replace them.

1. impress.js 1.1.0 — MIT License, Copyright (c) 2011-2016 Bartek Szopka
   Files:   assets/demo/vendor/impress.min.js
   License: assets/demo/vendor/impress.LICENSE.txt
   Source:  https://github.com/impress/impress.js
   scene-to-impress.mjs copies both files into every generated presentation.

2. Roboto (variable font) — Apache License 2.0, Copyright Google LLC
   File:    assets/demo/assets/Roboto-Variable.ttf
   License: licenses/Roboto-Apache-2.0.txt
   Source:  https://fonts.google.com/specimen/Roboto

Build-time tools (not bundled): playwright-core (Apache-2.0), ffmpeg
(LGPL/GPL depending on build), Pillow (MIT-CMU).
