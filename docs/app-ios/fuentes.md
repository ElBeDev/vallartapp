# Fuentes de la app (las mismas de la web)

| Fuente | Pesos en la app | Copyright | Licencia |
| --- | --- | --- | --- |
| Bricolage Grotesque | Medium, Bold, ExtraBold | Copyright 2022 The Bricolage Grotesque Project Authors (https://github.com/ateliertriay/bricolage) | SIL Open Font License 1.1 (https://openfontlicense.org) |
| Figtree | Regular, Medium, SemiBold, Bold | Copyright 2022 The Figtree Project Authors (https://github.com/erikdkennedy/figtree) | SIL Open Font License 1.1 (https://openfontlicense.org) |

- Están en `ios/VallartApp/Assets.xcassets/Fuentes/` como *data sets* y se registran al abrir la app (`FontRegistry` en `AppTheme.swift`).
- Salieron de las que baja `next/font` al compilar la web (subconjunto latino, con acentos y ñ) y se convirtieron a TTF de un solo peso con `fontTools` el 10 dic 2026. La OFL permite incluirlas en una app; no se venden por separado y conservan su nombre y su aviso de copyright (está dentro de cada archivo).
- Para regenerarlas: compilar la web, tomar los `.woff2` latinos de `web/.next/static/media/` y fijar el eje `wght` con `fontTools.varLib.instancer` (500/700/800 y 400/500/600/700).
