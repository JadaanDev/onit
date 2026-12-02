// Official TypeScript definitions for onit SDK (شغَّال — فوق كل شي)
// Open-source repository: https://github.com/JadaanDev/onit

export type PlaybackStatus = "Playing" | "Paused" | "Stopped" | "Closed" | "Buffering";

export type MediaControlAction = "PlayPause" | "Next" | "Previous";

export interface MediaTimeline {
  raw_observation?: {
    position_ms: number | null;
    start_ms: number | null;
    end_ms: number | null;
    min_seek_ms: number | null;
    max_seek_ms: number | null;
    updated_ticks: number | null;
  } | null;
  observed_position_ms: number | null;
  observed_at_ms: number | null;
  received_at_ms: number;
  position_valid: boolean;
  duration_known: boolean;
  origin: "observed" | "estimated" | "unavailable";
  kind: "finite" | "live" | "unknown";
  source_start_ms?: number | null;
  start_ms: number | null;
  end_ms: number | null;
  min_seek_ms: number | null;
  max_seek_ms: number | null;
  uncertainty_ms: number;
  advancing: boolean;
}

export interface MediaState {
  title: string;
  artist: string;
  album_title: string;
  status: PlaybackStatus;
  position_ms: number;
  duration_ms: number;
  app_name: string;
  art_timestamp: number;
  has_art: boolean;
  updated_at: number;
  source_id?: string;
  source_generation?: number;
  sequence?: number;
  stream_id?: string;
  playback_rate?: number;
  playback_rate_known?: boolean;
  timeline?: MediaTimeline;
}

export interface OnitThemeColors {
  dominant: string;
  contrastText: string;
  accent: string;
  vibrant?: string;
  muted?: string;
}

export interface OnitThemeTime {
  current: string;
  duration: string;
}

export interface OnitTimelineSummary {
  positionKnown: boolean;
  durationKnown: boolean;
  kind: "finite" | "live" | "unknown";
  state: "determinate" | "elapsed" | "unavailable";
}

export type ThemeSurface = "desktop";

export interface OnitThemeProps {
  /** Shared projected media state. Do not create your own playback timer. */
  media: MediaState;
  /** Unmodified backend GSMTC media publication. */
  rawMedia?: MediaState;
  /** Normalized timeline state for determinate, elapsed-only, or unavailable time. */
  timeline: OnitTimelineSummary;
  /** Album artwork Data URL or empty string when unavailable. */
  artUrl: string;
  /** Extracted artwork colors with fallbacks. */
  colors: OnitThemeColors;
  /** Always "desktop" in onit. */
  surface: ThemeSurface;
  /** Derived orientation helper. */
  format: "horizontal" | "vertical";
  /** Clamped 0..1 progress (0 when duration is unknown). */
  progress: number;
  /** Formatted clock strings. */
  formattedTime: OnitThemeTime;
  /** Optional native Windows GSMTC media control dispatcher (PlayPause, Next, Previous). */
  onMediaControl?: (action: MediaControlAction) => void;
  /** Reflects the user's Settings toggle for showing built-in in-theme SDK media control buttons. */
  showMediaControls?: boolean;
  /** Explicit alias for `showMediaControls` (controls built-in in-theme SDK media buttons). */
  showThemeMediaControls?: boolean;
  /** True while hover-fade is actively dimming the overlay so content underneath is readable. */
  isFaded?: boolean;
}

export interface OnitThemeManifest {
  schemaVersion: 2;
  id: string;
  name: string;
  version?: string;
  author?: string;
  description?: string;
  entryPoint?: string;
  canvasSizes?: {
    desktop?: {
      width: number;
      height: number;
    };
  };
  dependencies?: Record<string, string>;
  stylesheets?: string[];
}

export interface OnitThemeBundle {
  schemaVersion: 2;
  manifest: OnitThemeManifest;
  files: Record<string, string>;
}

// Backward-compatible aliases for MPO-pro Beta themes
export type MpoThemeColors = OnitThemeColors;
export type MpoThemeTime = OnitThemeTime;
export type MpoThemeProps = OnitThemeProps;
export type ThemeManifest = OnitThemeManifest;
export type ThemeBundle = OnitThemeBundle;
