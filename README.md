# onit SDK `v1.7.0` (`فوق كل شي ، شغّال`)

Open-source Theme SDK for **onit (شغَّال)** — the developer-first Windows Desktop Media Overlay where **themes are the only source of truth**.

- **SDK Repository (Open Source — MIT):** https://github.com/JadaanDev/onit
- **Main Desktop Application (Closed Source):** https://jadaan.dev/md/project/onit-app/

> **Note:** This repository contains the **open-source Theme SDK, TypeScript definitions, and LLM authoring contract** only. The **onit (`onit-app`)** Windows desktop application itself is closed source and available via [jadaan.dev/md/project/onit-app/](https://jadaan.dev/md/project/onit-app/).

## Files in this SDK
- [`ONIT-SDK-LLM.md`](./ONIT-SDK-LLM.md) — Complete specification, `OnitThemeProps` (including `onMediaControl`, `showMediaControls`, `interaction`, `fade`, `customValues`, `transition`, and `spotify` Web API bridge), `.onit` single-file package format, working React/CSS example, and LLM authoring checklist.
- [`onit-sdk.d.ts`](./onit-sdk.d.ts) — Official TypeScript definitions (`OnitThemeProps`, `OnitMediaTransitionState`, `OnitOverlayFadeState`, `OnitThemeSettingSchema`, `OnitPackageFile`, `OnitSpotifyBridge`, `MediaState`, `MediaControlAction`, `OnitThemeManifest`, plus backward-compatible `MpoThemeProps` aliases).
- [`LICENSE`](./LICENSE) — MIT License for the open-source SDK.
