# onit SDK (`v1.4.0`) — Complete Developer & LLM Authoring Contract

**onit (شغَّال — فوق كل شي)** is a pure, developer-first Windows Desktop Media Overlay powered by a native Rust WinRT GSMTC telemetry engine, optional Bring-Your-Own-App Spotify Web API PKCE integration, and an in-app `< 2ms` Sucrase TSX/CSS compiler.

- **Open-Source SDK Repository:** https://github.com/JadaanDev/onit
- **Desktop Application:** onit / شغَّال (Windows Desktop Overlay)

---

## 1. Core Philosophy: Themes Are the Only Source of Truth

Unlike visual overlay builders, **onit has ZERO visual settings or inspector overrides**.
Your theme folder owns 100% of:
- Layout, dimensions (`manifest.json` -> `canvasSizes.desktop`), and padding
- Typography, colors, gradients, glassmorphism, shadows, and animations
- Conditional visibility (empty states, paused states, unknown duration handling)

Whatever you write in `Theme.tsx` + `style.css` + `manifest.json` compiles in `< 2ms` and renders **1:1** onto the Windows Desktop Overlay.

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
  /** Formatted clock strings (e.g. current: "1:24", duration: "3:45" or ""). */
  formattedTime: {
    current: string;
    duration: string;
  };
  /** Optional native GSMTC media control callback ("PlayPause" | "Next" | "Previous"). */
  onMediaControl?: (action: "PlayPause" | "Next" | "Previous") => void;
  /** Optional Spotify Web API bridge (available when user links their own Spotify Developer App). */
  spotify?: OnitSpotifyBridge;
  /** Reflects the user's Settings toggle for showing/hiding built-in in-theme media buttons (default: true). */
  showMediaControls?: boolean;
  /** Explicit alias for `showMediaControls`. */
  showThemeMediaControls?: boolean;
  /** Clicks required to activate overlay controls (2 = double-click, 3 = triple-click). */
  mediaControlActivationClicks?: 2 | 3;
  /** True while hover-fade is actively dimming the overlay so content underneath is readable. */
  isFaded?: boolean;
}
```

### Interactive In-Theme Media & Spotify Buttons Contract (`v1.4.0`)
- **Automatic Hover-Fade Exemption & Locked Clickability:** onit dynamically tracks the bounding boxes of every visible `<button>`, `[role="button"]`, `[data-onit-control]`, and `[data-onit-spotify-action]` element inside your theme. Hovering over those buttons—even while the overlay is locked (`Click-Through`)—automatically **ignores hover-fade** and keeps them **clickable without stealing focus**.
- **Accidental-Click Guard (2 or 3 Clicks):** On the desktop overlay, onit automatically requires **double-click (2 clicks)** or **triple-click (3 clicks)** (configurable by the user in Settings) before firing `onMediaControl` or `spotify` actions so stray single clicks on underlying windows never trigger playback actions by accident. You do NOT need to implement click counting yourself—just wire normal `onClick` handlers!
- **Respect the Hide/Show Toggle:** Conditionally render your built-in media buttons when `showMediaControls !== false`, AND add `data-onit-media-controls` to the controls container so the user's Settings toggle (**أزرار الوسائط داخل الثيم (SDK)**) cleanly shows or hides them.
- **Dispatch GSMTC Controls:** Call `onMediaControl?.("PlayPause" | "Next" | "Previous")` on click (or use declarative `data-onit-control="PlayPause" | "Next" | "Previous"` on `<button>`), and stop `onMouseDown={(e) => e.stopPropagation()}` so dragging the unlocked overlay never swallows clicks.

### Spotify Web API Bridge (`props.spotify`, `v1.4.0`)
When the user connects their own Spotify Developer App in **«أحلى مع Spotify»** (PKCE OAuth), `props.spotify` exposes latest Spotify Web API actions directly to your overlay theme:
- `spotify.connected` — `boolean` (check this before showing Spotify-specific buttons!)
- `spotify.playback` — live snapshot (`repeatState`, `trackUri`, `playlistId`, `isCurrentTrackSaved`, `isPlaying`)
- `spotify.getUserQueue()` — `GET /v1/me/player/queue`
- `spotify.setRepeatMode("off" | "context" | "track")` / `spotify.cycleRepeatMode()` — `PUT /v1/me/player/repeat`
- `spotify.getPlaylist(playlistId)` — `GET /v1/playlists/{playlist_id}`
- `spotify.getUserPlaylists(limit?, offset?)` — `GET /v1/me/playlists`
- `spotify.addToPlaylist(playlistId?, uris?, position?)` — `POST /v1/playlists/{playlist_id}/items` (omit `playlistId` or pass `"current"` to add to the currently playing playlist; omit `uris` to add the current track!)
- `spotify.removePlaylistItems(playlistId, uris, snapshotId?)` — `DELETE /v1/playlists/{playlist_id}/items`
- `spotify.saveToLibrary(uris?)` — `PUT /v1/me/library`
- `spotify.removeFromLibrary(uris?)` — `DELETE /v1/me/library`
- `spotify.checkSavedItems(uris?)` — `GET /v1/me/library/contains`
- `spotify.toggleSaveCurrentTrack()` — checks & toggles saved status for the active track

You can also use declarative attributes on buttons:
- `data-onit-spotify-action="toggle-save"`
- `data-onit-spotify-action="cycle-repeat"`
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
import { Disc3, Heart, Music2, Pause, Play, Repeat, SkipBack, SkipForward } from "lucide-react";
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
  const isSaved = Boolean(spotify?.playback?.isCurrentTrackSaved);
  const repeatMode = spotify?.playback?.repeatState || "off";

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

            {spotify?.connected ? (
              <>
                <button
                  type="button"
                  onClick={() => void spotify.toggleSaveCurrentTrack()}
                  title={isSaved ? "Remove from Library" : "Save to Library"}
                  style={{ color: isSaved ? "#17E6D1" : undefined }}
                >
                  <Heart size={13} fill={isSaved ? "currentColor" : "none"} />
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

## 7. Acceptance Checklist for Theme Authors & LLMs

- [ ] `manifest.json` declares `schemaVersion: 2`, valid `id`, `name`, `entryPoint`, and `canvasSizes.desktop`.
- [ ] Root card uses `width: 100%; height: 100%; box-sizing: border-box;` with compact outer shadow (`blur <= 28px`) and no outer `backdrop-filter`.
- [ ] Uses `media.position_ms`, `progress`, `formattedTime`, and `timeline` directly (no private playback timers).
- [ ] Built-in media buttons respect `showMediaControls !== false` and `data-onit-media-controls`.
- [ ] Any Spotify buttons guard on `spotify?.connected` and never hardcode tokens or secrets.
- [ ] Zero compilation errors in onit's real-time Sucrase compiler.
