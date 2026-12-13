# onit SDK `v2.2.0` (`فوق كل شي!`)

Open-source Theme SDK for **onit (شغَّال)** — the developer-first Windows Desktop Media Overlay & OBS Streaming Studio where **themes are the only source of truth**.

- **SDK Repository (Open Source — MIT):** https://github.com/JadaanDev/onit
- **Official Website & Download:** https://jadaan.dev/onit

> **Note:** This repository contains the **open-source Theme SDK, TypeScript definitions, and LLM authoring contract** only. The **onit (`onit-app`)** Windows desktop application itself is closed source and available via [jadaan.dev/onit](https://jadaan.dev/onit).

## Files in this SDK
- [`ONIT-SDK-LLM.md`](./ONIT-SDK-LLM.md) — Complete specification, `OnitThemeProps` (including native WASAPI `audio` FFT/BPM visualizer & `AudioWaveform` presets `bars | mirrored | siri | radial | spectrum`, source-aware `spotify.canUseControls` & `shuffle`, `from → to` synced `lyrics` with `endTimeMs` / `isInstrumentalGap` / `lineProgress`, `sizing` unlimited high-DPI scaling, `surface: "desktop" | "stream"`, `streamingMode`, `miniMode`, `chromaKey`, `branding`, `sources`, `history`, `transition`, `fade`, `customValues`, and `interaction`), `.onit` single-file package format, and LLM authoring checklist.
- [`onit-sdk.d.ts`](./onit-sdk.d.ts) — Official TypeScript definitions (`OnitThemeProps`, `OnitAudioState`, `OnitWaveformProps`, `OnitOverlaySizingState`, `OnitLyricsState`, `OnitTrackHistoryItem`, `OnitAudioSource`, `OnitBrandingConfig`, `OnitMediaTransitionState`, `OnitOverlayFadeState`, `OnitThemeSettingSchema`, `OnitPackageFile`, `OnitSpotifyBridge`, `MediaState`, `OnitThemeManifest`, plus backward-compatible aliases).
- [`LICENSE`](./LICENSE) — MIT License for the open-source SDK.
