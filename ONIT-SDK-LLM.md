# onit SDK (`v1.0.0`) — Complete Developer & LLM Authoring Contract

**onit (شغَّال — فوق كل شي)** is a pure, developer-first Windows Desktop Media Overlay powered by a native Rust WinRT GSMTC telemetry engine and an in-app `< 2ms` Sucrase TSX/CSS compiler.

- **Open-Source SDK Repository:** https://github.com/JadaanDev/onit
- **Desktop Application:** onit / شغَّال (Desktop Overlay HUD Only)

---

## 1. Core Philosophy: Themes Are the Only Source of Truth

Unlike visual overlay builders, **onit has ZERO visual settings or inspector overrides**.
Your theme folder owns 100% of:
- Layout, dimensions (`manifest.json` -> `canvasSizes.desktop`), and padding
- Typography, colors, gradients, glassmorphism, shadows, and animations
- Conditional visibility (empty states, paused states, unknown duration handling)

Whatever you write in `Theme.tsx` + `style.css` + `manifest.json` compiles in `< 2ms` and renders **1:1** onto the Windows Desktop Overlay HUD.

---

## 2. Theme Folder Structure

Every theme lives inside a single folder in the onit themes workspace (default: `%APPDATA%\onit\themes\<theme-id>`):

```text
my-theme/
├── manifest.json       # Required: metadata, entryPoint, and desktop canvas size
├── Theme.tsx           # Required: default-exported React component
├── style.css           # Optional: automatically scoped to your theme root
├── onit-sdk.d.ts       # Auto-generated TypeScript IntelliSense definitions
├── ONIT-SDK-LLM.md     # Auto-synced copy of this contract for AI editors
└── tsconfig.json       # Auto-generated IDE config
```

Additional helper modules (e.g., `./Visualizer.tsx`, `./helpers.ts`) are supported and compiled automatically via relative imports.

---

## 3. `manifest.json` Contract

```json
{
  "schemaVersion": 2,
  "id": "my-theme",
  "name": "My Clean HUD",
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
- `canvasSizes.desktop` defines the exact logical inner pixel size of your theme on the Windows Desktop Overlay HUD.
- onit automatically adds a **48px transparent effect gutter** around your canvas so soft shadows and glows never clip into a visible rectangle at the Win32 window edge.
- **Prevent Rectangular Shadow Clipping:** Keep outer `box-shadow` compact (blur radius `<= 28px`, `spread: 0`, vertical offset `<= 12px`, e.g. `0 10px 24px rgba(0, 0, 0, 0.42)`). Oversized shadows (`blur >= 40px`) or glowing outer pseudo-elements outside the card will clip into a hard rectangle against the transparent window boundary.
- **No Desktop `backdrop-filter`:** Windows transparent DirectComposition WebView2 windows **cannot blur external desktop windows behind them**. Applying `backdrop-filter: blur(...)` to the outer theme card creates a muddy/washed-out gray backdrop and blurry hover-fade artifacts (onit disables outer `backdrop-filter` in HUD mode to protect clarity). Instead, use rich translucent/solid surfaces (e.g. `rgba(11, 17, 20, 0.88–0.94)` with crisp `1px` borders and subtle inner gradients) or an internal blurred artwork layer clipped inside an `overflow: hidden` rounded container.
- **Crisp Text & Hover-Fade (`isFaded`):** Avoid `transform: translateZ(0)` or `will-change: opacity, transform` on text containers (can degrade DirectWrite sharpness). When the user hovers the overlay with Hover-Fade enabled, onit smoothly lowers opacity (`isFaded === true`) and strips outer shadows/filters so windows beneath remain sharp and readable.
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
  /** Reflects whether the user enabled showing media buttons on the overlay. */
  showMediaControls?: boolean;
  /** True while hover-fade is actively dimming the overlay so content underneath is readable. */
  isFaded?: boolean;
}
```

### Interactive Media Buttons Contract
- If your theme includes Play/Pause/Next/Previous buttons, render them conditionally when `showMediaControls !== false` so the user's Settings toggle works consistently.
- Call `onMediaControl?.("PlayPause" | "Next" | "Previous")` on click, and stop `onMouseDown={(e) => e.stopPropagation()}` on buttons so dragging the unlocked HUD never swallows clicks.

### Playback Clock & Unknown Data Contract
- **Never create a `setInterval` or `requestAnimationFrame` timer to advance playback time.** onit runs one validated, monotonic shared clock synchronized to Windows GSMTC anchors.
- Handle all 3 timeline states cleanly:
  1. `timeline.state === "determinate"`: render exact progress (`progress * 100%`) and `formattedTime.current` + `formattedTime.duration`.
  2. `timeline.state === "elapsed"`: position is valid, total duration is unknown — display elapsed time only (`formattedTime.current`) and an indeterminate bar; **do NOT assume LIVE or show `0:00` total**.
  3. `timeline.state === "unavailable"`: display `--:--` or hide timestamps cleanly.
- When `media.status === "Stopped"` or `"Closed"`, decide cleanly whether to show an ambient idle state or return `null` (transparent/hidden HUD).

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

## 6. Complete Working Example

### `manifest.json`
```json
{
  "schemaVersion": 2,
  "id": "turquoise-pulse",
  "name": "Turquoise Pulse",
  "version": "1.0.0",
  "author": "onit dev",
  "description": "Minimal crisp glass HUD following the onit visual language.",
  "entryPoint": "Theme.tsx",
  "canvasSizes": {
    "desktop": { "width": 440, "height": 116 }
  }
}
```

### `Theme.tsx`
```tsx
import React from "react";
import { Disc3, Music2 } from "lucide-react";
import type { OnitThemeProps } from "./onit-sdk";

export default function Theme({
  media,
  artUrl,
  colors,
  progress,
  formattedTime,
  timeline,
}: OnitThemeProps) {
  const isPlaying = media.status === "Playing";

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
      </div>
    </div>
  );
}
```

### `style.css`
```css
.tp-card {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  border-radius: 18px;
  background: rgba(11, 17, 20, 0.92);
  border: 1px solid rgba(23, 230, 209, 0.25);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.42);
  color: #f5f7fa;
  font-family: "IBM Plex Sans Arabic", "Inter", system-ui, sans-serif;
  overflow: hidden;
}

.tp-art {
  width: 84px;
  height: 84px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  background: #0f3d45;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #17e6d1;
}

.tp-art-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tp-body {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tp-meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: #8a949e;
}

.tp-status {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.tp-status.is-playing {
  color: #17e6d1;
}

.tp-title {
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tp-artist {
  font-size: 12px;
  color: #8a949e;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tp-progress-row {
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.tp-track {
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: rgba(138, 148, 158, 0.22);
  overflow: hidden;
}

.tp-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--tp-accent, #17e6d1);
  transition: width 120ms linear;
}

.tp-time {
  font-size: 11px;
  color: #8a949e;
  font-variant-numeric: tabular-nums;
}

.tp-spin {
  animation: tp-rotate 3s linear infinite;
}

@keyframes tp-rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

---

## 7. Acceptance Checklist for Theme Authors & LLMs

- [ ] `manifest.json` declares `schemaVersion: 2`, valid `id`, `name`, `entryPoint`, and `canvasSizes.desktop`.
- [ ] Root card uses `width: 100%; height: 100%; box-sizing: border-box;` with compact outer `box-shadow` (blur `<= 28px`) and NO outer desktop `backdrop-filter: blur(...)`.
- [ ] Interactive media buttons respect `showMediaControls !== false`, call `onMediaControl`, and stop `onMouseDown` propagation.
- [ ] Uses `media.position_ms`, `progress`, `formattedTime`, and `timeline` directly (no private playback timers).
- [ ] Handles missing artwork (`artUrl === ""`), unknown duration (`timeline.state === "elapsed"`), and stopped playback gracefully.
- [ ] Zero compilation errors in onit's real-time Sucrase compiler.
