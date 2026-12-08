# onit SDK (`v1.9.7`) — Complete Developer & LLM Authoring Contract

**onit (شغَّال — فوق كل شي)** is a pure, developer-first Windows Desktop Media Overlay powered by a native Rust WinRT GSMTC telemetry engine, optional Bring-Your-Own-App Spotify Web API PKCE integration, and an in-app `< 2ms` Sucrase TSX/CSS compiler.

- **Open-Source SDK Repository:** https://github.com/JadaanDev/onit
- **Desktop Application:** onit / شغَّال (Windows Desktop Overlay)

---

## 1. Core Philosophy: Themes Are the Only Source of Truth (Always Backwards-Compatible)

Unlike visual overlay builders, **onit has ZERO visual settings or inspector overrides**.
Your theme folder owns 100% of:
- Layout, dimensions (`manifest.json` -> `canvasSizes.desktop`), and padding
- Typography, colors, gradients, glassmorphism, shadows, and animations
- Conditional visibility (empty states, paused states, unknown duration handling)
- Optional custom settings (`manifest.json` -> `customSettings`) and optional self-managed fading (`props.fade`) — always opt-in and 100% backwards-compatible with all older themes

Whatever you write in `Theme.tsx` + `style.css` + `manifest.json` compiles in `< 2ms` and renders **1:1** onto the Windows Desktop Overlay. Themes export and import as a single self-contained `.onit` package file (legacy `.json` bundles remain supported).

---

## 2. Theme Folder Structure

Every theme lives inside a single folder in the onit themes workspace (default: `%APPDATA%\onit\themes\<theme-id>`):

```text
my-theme/
├── manifest.json       # Required: metadata, entryPoint, and desktop canvas size
├── Theme.tsx           # Required: default-exported React component
├── style.css           # Optional: automatically scoped to your theme root
├── onit-sdk.d.ts       # Auto-synced TypeScript IntelliSense definitions
├── ONIT-SDK-LLM.md     # Auto-synced copy of this contract for AI editors
├── ONIT-SDK.md         # Auto-synced quick-start note
└── tsconfig.json       # Auto-generated IDE config
```

Additional helper modules (e.g., `./Visualizer.tsx`, `./helpers.ts`) are supported and compiled automatically via relative imports.

---

## 3. `manifest.json` Contract

```json
{
  "schemaVersion": 2,
  "id": "my-theme",
  "name": "My Clean Overlay",
  "version": "1.0.0",
  "author": "Your Name",
  "description": "Minimal floating desktop media overlay.",
  "entryPoint": "Theme.tsx",
  "canvasSizes": {
    "desktop": {
      "width": 460,
      "height": 132
    }
  }
}
```

### Important Sizing, Shadow & Backdrop Rules (Transparent Windows WebView2)
- `canvasSizes.desktop` defines the exact logical inner pixel size of your theme on the Windows Desktop Overlay.
- onit automatically adds a **48px transparent effect gutter** around your canvas so soft shadows and glows never clip into a visible rectangle at the Win32 window edge.
- **Prevent Rectangular Shadow Clipping:** Keep outer `box-shadow` compact (blur radius `<= 28px`, `spread: 0`, vertical offset `<= 12px`, e.g. `0 10px 24px rgba(0, 0, 0, 0.42)`). Oversized shadows (`blur >= 40px`) can clip into a hard rectangle against the transparent window boundary.
- **No Desktop `backdrop-filter`:** Transparent Windows WebView2 DirectComposition windows cannot blur external desktop windows behind them; outer `backdrop-filter: blur(...)` produces muddy gray haze and blurry hover-fade artifacts (onit neutralizes outer `backdrop-filter` in Overlay mode). Use crisp dark translucent fills (`rgba(11, 17, 20, 0.88–0.94)`) or an internal blurred artwork layer clipped inside an `overflow: hidden` rounded container.
- Root your card with `width: 100%; height: 100%; box-sizing: border-box;` and put backgrounds, borders, shadows, and `overflow: hidden` on your inner visible `.onit-card` container — never on the outer transparent host.

---

## 4. Props Contract (`OnitThemeProps`)

Your default-exported component receives `OnitThemeProps` (also aliased as `MpoThemeProps` for full backward compatibility):

```ts
export interface OnitThemeProps {
  /** Monotonically projected media state driven by the shared playback clock. Never create your own timer. */
  media: MediaState;
  /** Raw unmodified backend GSMTC snapshot. */
  rawMedia?: MediaState;
  /** Normalized timeline validity metadata. */
  timeline: {
    positionKnown: boolean;
    durationKnown: boolean;
    kind: "finite" | "live" | "unknown";
    state: "determinate" | "elapsed" | "unavailable";
  };
  /** Ready-to-use album art data URL (or empty string when unavailable). */
  artUrl: string;
  /** Extracted artwork color palette. */
  colors: {
    dominant: string;
    contrastText: string;
    accent: string;
    vibrant?: string;
    muted?: string;
  };
  /** Always "desktop" in onit. */
  surface: "desktop";
  /** Orientation helper derived from canvas dimensions. */
  format: "horizontal" | "vertical";
  /** Clamped 0..1 playback progress (0 when duration is unknown). */
  progress: number;
  /** Formatted clock strings (e.g. current: "1:24", duration: "3:45" or "", remaining: "-2:21" or ""). */
  formattedTime: {
    current: string;
    duration: string;
    remaining?: string;
  };
  /** Optional native GSMTC media control callback ("PlayPause" | "Next" | "Previous"). */
  onMediaControl?: (action: "PlayPause" | "Next" | "Previous") => void;
  /** Optional Spotify Web API bridge (available when user links their own Spotify Developer App). */
  spotify?: OnitSpotifyBridge;
  /** Reflects the user's Settings toggle for showing/hiding built-in in-theme media buttons (default: true). */
  showMediaControls?: boolean;
  /** @deprecated Alias for `showMediaControls` — check `showMediaControls !== false` only. */
  showThemeMediaControls?: boolean;
  /** Configured click-to-wake clicks: 0 (Off / direct), or custom 2..10 clicks. */
  mediaControlActivationClicks?: number;
  /** Live native overlay lock/wake/hover interaction state managed by onit. */
  interaction?: OnitOverlayInteractionState;
  /** True while hover-fade is actively dimming the overlay so content underneath is readable. */
  isFaded?: boolean;
  /** Live overlay fading state (`idleOpacity`, `effectiveOpacity`, `sdkControlsFade`). */
  fade?: OnitOverlayFadeState;
  /** User-edited custom setting values declared in `manifest.json -> customSettings`. */
  customValues?: Record<string, string | number | boolean>;
  /** Native track & app transition state (`trackKey`, `appKey`, `direction`, `previous`, `previousTrack`). */
  transition?: OnitMediaTransitionState;
  /** Live synced/plain lyrics (`timeMs -> endTimeMs`, `isInstrumentalGap`, guaranteed `lineProgress` 0..1). */
  lyrics?: OnitLyricsState;
  /** Live Windows WASAPI loopback FFT spectrum, bass/mid/treble energy, and real-time BPM/beat state. */
  audio?: OnitAudioState;
  /** Built-in optional BPM-reactive waveform component (`bars | mirrored | siri | radial | spectrum`). */
  AudioWaveform?: React.ComponentType<OnitWaveformProps>;
  /** High-DPI overlay sizing state (`targetWidth`, `targetHeight`, `scale`, `sizingMode`). */
  sizing?: OnitOverlaySizingState;
  /** True when OBS Streaming Mode is active (hide interactive buttons & lock layout). */
  streamingMode?: boolean;
  /** True when Smart Mini Mode is enabled. */
  miniMode?: boolean;
  /** Stream background mode: `"transparent"` or Chroma Key hex (e.g. `"#00FF00"`). */
  chromaKey?: string;
  /** Optional channel/sponsor branding text & logo URL. */
  branding?: OnitBrandingConfig;
  /** Active Windows audio sessions (multi-source). */
  sources?: OnitAudioSource[];
  /** Recently played track history (up to 30 items, newest first). */
  history?: OnitTrackHistoryItem[];
}
```

### Interactive In-Theme Media & Spotify Buttons + Native Click/Hold-to-Wake Contract (`v1.5.2`)
onit natively manages the entire locked overlay hover-fade and unlock-to-interact lifecycle in Win32 so users never accidentally trigger media controls when clicking content underneath the overlay:
1. **When Locked in Click-Count (`wakeMode === "clicks"`, custom `2..10`) OR Click-and-Hold (`wakeMode === "hold"`, custom `0.5..10s`) mode (`interaction.mode === "locked-idle"`):**
   - The overlay stays 100% click-through everywhere; hovering anywhere over the overlay fades the **entire** overlay (including controls).
   - A single click does **nothing** and passes directly to the window underneath.
   - To awaken the overlay to `interaction.mode === "locked-awake"`:
     - In `"clicks"` mode: click `interaction.activationClicks` times (customizable `2–10` within user-configured click window `1.0–6.0s`, default `2.0s`).
     - In `"hold"` mode: press and hold left-click over the overlay for `interaction.holdSeconds` seconds (customizable `0.5–10.0s`; live `interaction.holdProgress` `0..100` is optionally shown by onit in the outer bottom gutter).
2. **When Awakened (`interaction.mode === "locked-awake"`):**
   - Hover-fade pauses and all buttons inside the overlay become crisp, hoverable, and **1-click interactive** for the user-configured awake window (default `20s`, customizable `5–120s` in Settings → Preferences).
   - When `keepAwakeOnHover` is enabled (default), keeping the cursor over the overlay holds it unlocked indefinitely (`interaction.isHoverHoldingAwake === true`). When disabled, it re-locks strictly after the awake window ends.
   - When the cursor moves away (not hovering), the overlay automatically re-locks to `"locked-idle"` after the user-configured away delay (default `7s`, customizable `1–30s`).
   - onit renders its optional hold-progress and awake indicators strictly in the **outer 48px bottom transparent gutter** so they never overlap your theme pixels.
3. **When Wake Gate is Turned OFF (`interaction.wakeMode === "off"`, `interaction.mode === "locked-direct"`):**
   - Hovering over buttons directly exempts them from hover-fade and keeps them 1-click interactive immediately.

**IMPORTANT RULES so themes NEVER overlap or fight this feature:**
- **Do NOT build custom click counters, hold-duration listeners, hover-fade opacity timers, or custom lock/awake banners inside `Theme.tsx`.** Wire normal `onClick` handlers on `<button>` elements — onit handles the entire locked/wake lifecycle natively.
- **Do NOT force `pointer-events: auto !important` or fixed/floating elements outside your `100% × 100%` canvas** (leave the outer 48px gutter clear so onit's drag strip, optional floating bar, hold progress bar, and awake pill never collide with your design).
- **Use `interaction?.isInteractive` / `interaction?.mode` gracefully:** If your theme has elaborate button hover glows or tooltips, only show them when `interaction?.isInteractive !== false` (or let CSS hover work naturally, since onit suppresses pointer events during `"locked-idle"`).
- **Respect the Hide/Show Toggle:** Conditionally render your built-in media buttons when `showMediaControls !== false`, AND add `data-onit-media-controls` to the controls container so the user's Settings toggle (**أزرار الوسائط داخل الثيم (SDK)**) cleanly shows or hides them.
- **Dispatch GSMTC Controls:** Call `onMediaControl?.("PlayPause" | "Next" | "Previous")` on click (or use declarative `data-onit-control="PlayPause" | "Next" | "Previous"` on `<button>`), and stop `onMouseDown={(e) => e.stopPropagation()}` so dragging the unlocked overlay never swallows clicks.

### Spotify Web API Bridge (`props.spotify`, `v1.5.1+` · Source-Aware & Shuffle `v1.9.2+`)
When the user connects their own Spotify Developer App in **«أحلى مع Spotify»** (PKCE OAuth), `props.spotify` exposes latest Spotify Web API actions directly to your overlay theme:
- **`spotify.canUseControls`** (`v1.9.2+`) — `boolean` (`connected && enabled && isActiveSource`). **ALWAYS gate Spotify-only UI (Like/Save, Playlist Name, Repeat, Shuffle) on `spotify?.canUseControls`!** When playback switches from Spotify to Brave/Chrome/VLC, `spotify.isActiveSource` and `spotify.canUseControls` immediately flip to `false` and `spotify.playback` clears to `null` so Spotify controls never leak onto non-Spotify apps. Wrap them in Framer Motion `<AnimatePresence>` (keyed with `props.transition?.appChangeId`) for silky smooth enter/exit transitions when switching apps!
- `spotify.isActiveSource` (`v1.9.2+`) — `boolean`, `true` only when the active GSMTC media app is Spotify.
- `spotify.connected` — `boolean` (whether the Spotify account is connected overall).
- `spotify.playback` — live snapshot (automatically `null` when another app like Brave is active):
  - `isPlaying`, `repeatState`, `shuffleState` (`v1.9.2+`), `trackUri`, `playlistId`, `playlistName`
  - `isPlayingFromPlaylist` (`boolean`) & `canModifyCurrentPlaylist` (`boolean`)
  - `isCurrentTrackInPlaylist` (`boolean | null`) — **`false` when Smart Shuffle suggests a song outside your currently playing playlist!**
  - `isCurrentTrackSaved` (`boolean | null`) — whether the track is saved in **Liked Songs**

**Recommended 2-Button Layout for Themes:**
1. **Button 1 — Smart Context Save (`spotify.toggleSmartSave()` / `data-onit-spotify-action="smart-save"`):**
   - If playing from a modifiable playlist (`playback.isPlayingFromPlaylist && playback.canModifyCurrentPlaylist`): checks `isCurrentTrackInPlaylist` and adds the current track (even Smart Shuffle tracks suggested outside the playlist!) to the **currently playing playlist**, or removes it if already there.
   - If no playlist is playing (or the playlist isn't editable): falls back automatically to toggling **Liked Songs** (`isCurrentTrackSaved`).
   - Show active state via `playback.isPlayingFromPlaylist && playback.canModifyCurrentPlaylist ? playback.isCurrentTrackInPlaylist : playback.isCurrentTrackSaved`.
2. **Button 2 — Dedicated Liked Songs (`spotify.toggleSaveCurrentTrack()` / `data-onit-spotify-action="toggle-save"`):**
   - **Always** checks & toggles whether the current track is in **Liked Songs** (`playback.isCurrentTrackSaved`), even while playing inside a playlist — so users can save a track to Liked Songs *and/or* their active playlist independently!

Full API methods:
- `spotify.getPlaybackState()`, `spotify.getUserQueue()`
- `spotify.setRepeatMode("off" | "context" | "track")` / `spotify.cycleRepeatMode()`
- `spotify.setShuffle(enabled: boolean)` / `spotify.toggleShuffle()` (`v1.9.2+`)
- `spotify.getPlaylist(playlistId)` / `spotify.getUserPlaylists(limit?, offset?)`
- `spotify.checkTrackInPlaylist(playlistId?, trackUri?)` / `spotify.toggleCurrentTrackInPlaylist()`
- `spotify.addToPlaylist(playlistId?, uris?, position?)` / `spotify.removePlaylistItems(playlistId?, uris?, snapshotId?)`
- `spotify.toggleSmartSave()` & `spotify.toggleSaveCurrentTrack()`
- `spotify.saveToLibrary(uris?)` / `spotify.removeFromLibrary(uris?)` / `spotify.checkSavedItems(uris?)`

Declarative attributes on `<button>`:
- `data-onit-spotify-action="smart-save"`
- `data-onit-spotify-action="toggle-save"`
- `data-onit-spotify-action="toggle-playlist"`
- `data-onit-spotify-action="cycle-repeat"`
- `data-onit-spotify-action="toggle-shuffle"` (`v1.9.6+`)
- `data-onit-spotify-action="add-current-playlist"`

### Playback Clock & Unknown Data Contract
- **Never create a `setInterval` or `requestAnimationFrame` timer to advance playback time.** onit runs one validated, monotonic shared clock synchronized to Windows GSMTC anchors.
- Handle all 3 timeline states cleanly:
  1. `timeline.state === "determinate"`: render exact progress (`progress * 100%`) and `formattedTime.current` + `formattedTime.duration`.
  2. `timeline.state === "elapsed"`: position is valid, total duration is unknown — display elapsed time only (`formattedTime.current`) and an indeterminate bar; **do NOT assume LIVE or show `0:00` total**.
  3. `timeline.state === "unavailable"`: display `--:--` or hide timestamps cleanly.
- When `media.status === "Stopped"` or `"Closed"`, decide cleanly whether to show an ambient idle state or return `null` (transparent/hidden overlay).

---

## 5. Available Built-In Runtime Modules

Themes compiled by onit's in-app Sucrase compiler can import directly from:
- `react` (React 18 hooks: `useState`, `useEffect`, `useMemo`, etc.)
- `lucide-react` (full vector icon set)
- `motion/react` (Framer Motion / Motion v11 animations — also aliased as `motion` and `framer-motion`)
- `onit/ui` (`v1.9.6+`: `OnitWaveform`, `getSetting`, `hasArabic`, `getTextDir`, `useGoogleFonts`)
- Relative local files inside your theme folder (`./Component`, `./utils`)

CSS Scoping:
- All rules in `style.css` are automatically scoped to `.onit-theme-scope-<id>`.
- `@keyframes`, `@font-face`, and `@import` are automatically hoisted to top-level.
- `:root` selectors inside `style.css` are rewritten to your theme's scope class.

---

## 6. Complete Working Example (with GSMTC + Optional Spotify Buttons)

### `manifest.json`
```json
{
  "schemaVersion": 2,
  "id": "turquoise-pulse",
  "name": "Turquoise Pulse",
  "version": "1.4.0",
  "author": "onit dev",
  "description": "Minimal crisp glass overlay following the onit visual language.",
  "entryPoint": "Theme.tsx",
  "canvasSizes": {
    "desktop": { "width": 440, "height": 116 }
  }
}
```

### `Theme.tsx`
```tsx
import React from "react";
import { Disc3, Heart, ListPlus, Music2, Pause, Play, Repeat, SkipBack, SkipForward } from "lucide-react";
import type { OnitThemeProps } from "./onit-sdk";

export default function Theme({
  media,
  artUrl,
  colors,
  progress,
  formattedTime,
  timeline,
  onMediaControl,
  showMediaControls,
  spotify,
}: OnitThemeProps) {
  const isPlaying = media.status === "Playing";
  const playback = spotify?.playback;
  const isLiked = Boolean(playback?.isCurrentTrackSaved);
  const usesPlaylistTarget = Boolean(playback?.isPlayingFromPlaylist && playback?.canModifyCurrentPlaylist);
  const isSmartActive = usesPlaylistTarget ? Boolean(playback?.isCurrentTrackInPlaylist) : isLiked;
  const repeatMode = playback?.repeatState || "off";

  return (
    <div className="onit-card tp-card" style={{ ["--tp-accent" as string]: colors.dominant || "#17E6D1" }}>
      <div className="tp-art">
        {artUrl ? (
          <img src={artUrl} alt={media.title} className="tp-art-img" />
        ) : (
          <div className="tp-art-fallback">
            <Music2 size={24} />
          </div>
        )}
      </div>

      <div className="tp-body">
        <div className="tp-meta-row">
          <span className="tp-source">{media.app_name || "Windows"}</span>
          <span className={`tp-status ${isPlaying ? "is-playing" : ""}`}>
            <Disc3 size={12} className={isPlaying ? "tp-spin" : ""} />
            {isPlaying ? "Playing" : media.status}
          </span>
        </div>

        <div className="tp-title">{media.title || "No media playing"}</div>
        <div className="tp-artist">{media.artist || "Waiting for audio"}</div>

        <div className="tp-progress-row">
          <div className="tp-track">
            <div
              className={`tp-fill ${timeline.state === "elapsed" ? "is-indeterminate" : ""}`}
              style={{ width: timeline.state === "determinate" ? `${Math.round(progress * 100)}%` : "35%" }}
            />
          </div>
          <span className="tp-time">
            {formattedTime.current}
            {formattedTime.duration ? ` / ${formattedTime.duration}` : ""}
          </span>
        </div>

        {showMediaControls !== false ? (
          <div className="tp-controls" data-onit-media-controls onMouseDown={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => onMediaControl?.("Previous")} title="Previous">
              <SkipBack size={13} />
            </button>
            <button type="button" onClick={() => onMediaControl?.("PlayPause")} title="Play/Pause">
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            </button>
            <button type="button" onClick={() => onMediaControl?.("Next")} title="Next">
              <SkipForward size={13} />
            </button>

            {spotify?.canUseControls ? (
              <>
                {/* Button 1: Adds/removes from current playlist (inc. Smart Shuffle tracks) or Liked Songs when no playlist active */}
                <button
                  type="button"
                  onClick={() => void spotify.toggleSmartSave()}
                  title={usesPlaylistTarget ? (isSmartActive ? "In Active Playlist (Click to remove)" : "Add to Active Playlist") : (isSmartActive ? "Saved in Liked Songs" : "Add to Liked Songs")}
                  style={{ color: isSmartActive ? "#17E6D1" : undefined }}
                >
                  <ListPlus size={13} />
                </button>
                {/* Button 2: Dedicated Liked Songs check + toggle */}
                <button
                  type="button"
                  onClick={() => void spotify.toggleSaveCurrentTrack()}
                  title={isLiked ? "In Liked Songs (Click to remove)" : "Save to Liked Songs"}
                  style={{ color: isLiked ? "#17E6D1" : undefined }}
                >
                  <Heart size={13} fill={isLiked ? "currentColor" : "none"} />
                </button>
                <button
                  type="button"
                  onClick={() => void spotify.cycleRepeatMode()}
                  title={`Repeat: ${repeatMode}`}
                  style={{ color: repeatMode !== "off" ? "#17E6D1" : undefined }}
                >
                  <Repeat size={13} />
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
```

---

## 6B. SDK Overlay Fading Control, Custom Values & `.onit` Single-File Packages (`v1.6.0+`, 100% Backwards-Compatible)

- **Fading Without Hover (`fade.idleOpacity`)**: Every theme automatically gets a per-theme **Fading without Hover** (`15%–100%`) slider inside **Library → Edit Theme**. Older themes require zero changes — onit applies `fade.effectiveOpacity` automatically.
- **Optional SDK-Controlled Fading (`fade.sdkControlsFade`)**: A theme (or the user in Library → Edit Theme) can opt into controlling its own fading via `manifest.json`:
  ```json
  "overlayFade": {
    "sdkControlled": true,
    "idleOpacity": 0.85
  }
  ```
  When `props.fade?.sdkControlsFade` is `true`, onit stops overriding `.onit-hud-surface` opacity and passes the live `props.fade` object (`{ idleOpacity, hoverFadeEnabled, hoverFadeOpacity, isHoverFaded, effectiveOpacity, sdkControlsFade }`) so your theme can drive its own opacity/blur/scale transitions smoothly.
- **Custom Theme Values (`manifest.customSettings` → `props.customValues`)**: Declare optional custom controls in `manifest.json` (`number`, `boolean`, `select`, `color`, `text`) and onit renders them automatically in **Library → Edit Theme** and passes live user values via `props.customValues`:
  ```json
  "customSettings": [
    { "key": "cornerRadius", "label": "Corner Radius", "type": "number", "default": 16, "min": 4, "max": 32, "unit": "px" },
    { "key": "accentSource", "label": "Accent Color", "type": "select", "default": "artwork", "options": [{ "value": "artwork", "label": "Album Artwork" }, { "value": "custom", "label": "Custom" }] },
    { "key": "customAccent", "label": "Custom Accent", "type": "color", "default": "#17E6D1", "visibleWhen": { "key": "accentSource", "equals": "custom" } }
  ]
  ```
  Conditional fields (`visibleWhen`, `v1.9.6+`) support `equals`, `notEquals`, and `truthy` in both **Library → Edit Theme** and **Stream → Edit OBS Overlay**.
- **Single Boxed `.onit` Package**: Exporting a theme from Library produces a single self-contained `<theme-id>.onit` file containing `manifest`, all runnable `files`, and saved `themeConfig` (`idleOpacity`, `sdkControlsFade`, `customValues`). Importing supports both `.onit` packages and legacy `.onit-theme.json` / `.json` bundles.

---

## 6C. Track & App Transitions (`v1.7.0+`, Always Backwards-Compatible)

Every theme receives `props.transition` (`OnitMediaTransitionState`) automatically — no `useRef` diffing needed:
- `transition.trackKey` / `transition.trackChangeId`: changes ONLY when the active track changes (ideal as `<AnimatePresence>` / `motion.*` `key` for title, artist, and album art).
- `transition.appKey` / `transition.appChangeId`: changes ONLY when the active media app/source changes (e.g., Spotify → Chrome/Brave).
- `transition.reason`: `"initial" | "track" | "app" | "app-and-track" | "status" | "idle"`.
- `transition.direction`: `"next" | "prev" | "switch" | "none"` (`"next"`/`"prev"` automatically inferred when triggered via `onMediaControl("Next" | "Previous")`, `"switch"` on app switch).
- `transition.isTransitioning`: `true` for ~650ms right after a track or app change (handy for CSS transition classes without Motion).
- `transition.previous`: snapshot of the previous track & app (`{ title, artist, album_title, app_name, source_id, artUrl, status }`).
- `transition.previousTrack` (`v1.9.6+`): convenience snapshot of the most recent non-current track automatically resolved from `history` or `transition.previous`.

Example using `motion/react` (bundled inside onit):
```tsx
import { AnimatePresence, motion } from "motion/react";

const dir = transition?.direction === "prev" ? -14 : 14;

<AnimatePresence mode="wait">
  <motion.div
    key={transition?.trackKey ?? media.title}
    initial={{ opacity: 0, x: dir }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -dir }}
    transition={{ duration: 0.22, ease: "easeOut" }}
  >
    <div className="title">{media.title}</div>
    <div className="artist">{media.artist}</div>
  </motion.div>
</AnimatePresence>

<AnimatePresence mode="wait">
  <motion.span
    key={transition?.appKey ?? media.app_name}
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6 }}
    transition={{ duration: 0.18 }}
  >
    {media.app_name}
  </motion.span>
</AnimatePresence>
```

---

## 6D. Streamers Mode, Lyrics, History, Multi-Source, Responsive Sizing & Pro Themes (`v1.8.0–v1.9.6`)

All v1.8.0 props are optional and 100% backwards-compatible with older themes:
- **`surface`**: `"desktop" | "stream"` (`"stream"` when rendered inside OBS Browser Source via onit's always-on Rust local server).
- **`streamingMode`**: `boolean` — when `true`, hide interactive buttons, lock canvas dimensions (`canvasSizes.stream ?? canvasSizes.desktop`), and minimize animations/overhead.
- **`miniMode`**: `boolean` — when `true`, switch to a compact bar or icon-only layout (`canvasSizes.mini` optional).
- **`chromaKey`**: `"transparent"` (100% alpha) or hex color (e.g. `"#00FF00"`).
- **`branding`**: `{ enabled: boolean; text?: string; logoUrl?: string }` — render optional streamer logo or sponsor text cleanly when `branding?.enabled` is `true`.
- **`lyrics`**: `OnitLyricsState` (`{ found, synced, source, plain, lines, activeLineIndex, currentLine, nextLine, isInstrumentalGap, lineProgress }`) fetched automatically from free open-source APIs (**LRCLIB** synced/plain + **lyrics.ovh** fallback). Since `v1.9.0`, each `OnitLyricsLine` includes both **`timeMs`** (`from`) and **`endTimeMs`** (`to`) computed from explicit LRC break markers or instrumental gap caps — so `currentLine` clears cleanly to `null` (and `isInstrumentalGap` becomes `true`) during intros, solos, and outros instead of holding stale text, while `lineProgress` (`0..1`) enables smooth karaoke progress effects. When `lyrics?.found` is `false`, render nothing.
- **`history`**: `OnitTrackHistoryItem[]` — up to 30 recently played tracks (newest first).
- **`sources`**: `OnitAudioSource[]` — all active Windows audio sessions (Spotify, Discord, Games, Browsers) so themes can show multi-source indicators.
- **High-DPI Unlimited Overlay Sizing & Responsive 1:1 Mode (`props.sizing` & `"sizingMode": "responsive"`, `v1.8.1–v1.9.6`)**: Users can switch any overlay on **Desktop** or **Live Streaming (OBS)** between `default` (theme's manifest size) and `custom` unlimited pixel dimensions. By default (`"sizingMode": "scale"`), onit applies crisp vector-DPI layout scaling. Set `"sizingMode": "responsive"` in `manifest.json` (`v1.9.6+`) to render at **1:1 CSS pixels matching `targetWidth × targetHeight`** (`zoom: 1`) so reflowable layouts never need counter-scaling hacks!
- **Built-In `onit/ui` Helpers (`v1.9.6+`)**: Import `{ OnitWaveform, getSetting, hasArabic, getTextDir, useGoogleFonts } from "onit/ui"` to eliminate boilerplate for custom value coercion, Arabic/RTL detection, and deduplicated Google Font loading. Also read `formattedTime.remaining` (`"-1:23"`) and `media.display_app_name` (clean app name without `.exe`) directly from props.
- **Native Live Audio Visualizer, Waveforms & BPM Engine (`props.audio` & `props.AudioWaveform`, `v1.9.3+`)**:
  - Powered by native Rust **Windows WASAPI Loopback** (zero microphone permissions, works on Spotify, Brave/YouTube, Games, VLC — both Desktop HUD and OBS Browser Source!).
  - **`props.audio`**: `{ active, bpm, isBeat, beatPhase, energy, bass, mid, treble, bands }` (`bands` = 24 log-spaced FFT bars `0..1`, `bpm` = live detected tempo, `beatPhase` = continuous `0..1` beat cycle).
  - **Optional 1-line visualizer (`props.AudioWaveform` or `import { OnitWaveform } from "onit/ui"`):** completely optional and free to use (`variant="bars" | "mirrored" | "siri" | "radial" | "spectrum"` with `width`, `height`, `color`, `secondaryColor`, `barCount`). Themes are **100% freeform** — use `OnitWaveform` for instant results OR build completely custom Canvas / SVG / WebGL / CSS visuals directly from `props.audio`!
  - **Auto-injected CSS Custom Properties** on the theme host: `--onit-bass`, `--onit-mid`, `--onit-treble`, `--onit-energy`, `--onit-beat`, `--onit-beat-phase`, `--onit-bpm` — use them directly in CSS for beat-reactive glows, shadows, or album-art pulses!
- **Pre-Bundled "Pro Theme" Workflow (`esbuild` / Vite, `v1.9.4+`)**:
  - Want to use **ANY** npm React/TypeScript library (`three.js`, `gsap`, `recharts`, `d3`, `canvas-confetti`, etc.)? Bundle your theme locally into a single self-contained `.bundle.js` or `.cjs` file with React marked external:
    ```bash
    npx esbuild src/Theme.tsx --bundle --format=cjs --jsx=automatic --minify \
      --external:react --external:react/jsx-runtime --external:react-dom \
      --external:lucide-react --external:motion/react --external:onit/ui \
      --outfile=Theme.bundle.js
    ```
  - Set `"entryPoint": "Theme.bundle.js"` (or `"Theme.cjs"`) in `manifest.json`. onit executes `*.bundle.js` and `*.cjs` directly with zero Sucrase transform overhead and full `react/jsx-runtime` support on both Desktop HUD and OBS Browser Source!
  - **Clean Theme Folder & npm UI Kit Guardrails (`v1.9.6+`):** Install npm dependencies in an external builder folder (e.g. `%LOCALAPPDATA%\onit\pro-builder`) and pass `NODE_PATH` to `esbuild` so your theme folder stays lightweight (onit also ignores `node_modules/` and `package-lock.json` automatically during scanning, hot-watching, and `.onit` export). For third-party UI kits (e.g. Glisse, Radix) that inject global `<style>` tags or portals: keep portals inside your theme root container (`container={rootRef.current}`) so popovers never overflow into the 48px gutter, and override any global library rules inside your scoped `style.css`.
- **Visual Custom Fields**: Users can create, edit, and delete `manifest.json -> customSettings` visually inside **Library → Edit Theme** without hand-editing JSON.

---

## 7. Acceptance Checklist for Theme Authors & LLMs

- [ ] `manifest.json` declares `schemaVersion: 2`, valid `id`, `name`, `entryPoint`, and `canvasSizes.desktop`.
- [ ] Root card uses `width: 100%; height: 100%; box-sizing: border-box;` with compact outer shadow (`blur <= 28px`) and no outer `backdrop-filter`.
- [ ] Uses `media.position_ms`, `progress`, `formattedTime`, and `timeline` directly (no private playback timers).
- [ ] Built-in media buttons respect `showMediaControls !== false` and `data-onit-media-controls`.
- [ ] Any Spotify buttons guard on `spotify?.canUseControls` and never hardcode tokens or secrets.
- [ ] Zero compilation errors in onit's real-time Sucrase compiler.
