# onit SDK `v1.8.1` (`فوق كل شي!`)

Open-source Theme SDK for **onit (شغَّال)** — the developer-first Windows Desktop Media Overlay where **themes are the only source of truth**.

- **SDK Repository (Open Source — MIT):** https://github.com/JadaanDev/onit
- **Main Desktop Application (Closed Source):** https://jadaan.dev/md/project/onit-app/

> **Note:** This repository contains the **open-source Theme SDK, TypeScript definitions, and LLM authoring contract** only. The **onit (`onit-app`)** Windows desktop application itself is closed source and available via [jadaan.dev/md/project/onit-app/](https://jadaan.dev/md/project/onit-app/).

## Files in this SDK
- [`ONIT-SDK-LLM.md`](./ONIT-SDK-LLM.md) — Complete specification, `OnitThemeProps` (including `sizing` unlimited high-DPI scaling, `surface: "desktop" | "stream"`, `streamingMode`, `miniMode`, `chromaKey`, `branding`, `sources`, `history`, `lyrics`, `transition`, `fade`, `customValues`, `interaction`, and `spotify` Web API bridge), `.onit` single-file package format, and LLM authoring checklist.
- [`onit-sdk.d.ts`](./onit-sdk.d.ts) — Official TypeScript definitions (`OnitThemeProps`, `OnitOverlaySizingState`, `OnitLyricsState`, `OnitTrackHistoryItem`, `OnitAudioSource`, `OnitBrandingConfig`, `OnitMediaTransitionState`, `OnitOverlayFadeState`, `OnitThemeSettingSchema`, `OnitPackageFile`, `OnitSpotifyBridge`, `MediaState`, `OnitThemeManifest`, plus backward-compatible aliases).
- [`LICENSE`](./LICENSE) — MIT License for the open-source SDK.
