// Official TypeScript definitions for onit SDK v1.9.6 (شغَّال — فوق كل شي!)
// Open-source repository: https://github.com/JadaanDev/onit

export type PlaybackStatus = "Playing" | "Paused" | "Stopped" | "Closed" | "Buffering";

export type MediaControlAction = "PlayPause" | "Next" | "Previous";

export type SpotifyRepeatMode = "off" | "track" | "context";

export type OverlayWakeTriggerMode = "off" | "clicks" | "hold";

export type OverlayInteractionMode =
  | "unlocked"
  | "locked-idle"
  | "locked-awake"
  | "locked-direct";

export interface OnitOverlayInteractionState {
  /**
   * Current native overlay interaction lifecycle state:
   * - "unlocked": overlay is unlocked (draggable & 1-click interactive)
   * - "locked-idle": overlay is locked & click-through everywhere; hovering fades entire overlay;
   *   1 click passes through; configured N clicks (within 2s+) OR holding for `holdSeconds` awakens the overlay
   * - "locked-awake": temporarily awakened for 20s (stays unlocked while hovering; auto-relocks after 7s away)
   * - "locked-direct": click/hold wake gate is turned OFF (0); hovering buttons keeps them bright & 1-click interactive
   */
  mode: OverlayInteractionMode;
  /** True when overlay is logically locked (non-draggable). */
  isLocked: boolean;
  /** True when overlay buttons/controls are currently hoverable and 1-click interactive. */
  isInteractive: boolean;
  /** True while hover-fade is actively dimming the overlay. */
  isFaded: boolean;
  /** Active wake mode: "off" (direct), "clicks" (custom 2..10 clicks), or "hold" (click & hold for N seconds). */
  wakeMode: OverlayWakeTriggerMode;
  /** Configured click-to-wake count: 0 when off, or custom 2..10 clicks. */
  activationClicks: number;
  /** Configured hold duration in seconds (0.5..10.0) when wakeMode === "hold". */
  holdSeconds: number;
  /** Live hold progress percentage (0..100) while holding left click over locked-idle overlay. */
  holdProgress: number;
  /** Remaining seconds before auto-relock while in "locked-awake" mode (null otherwise). */
  awakeRemainingSeconds: number | null;
  /** True when the cursor is hovering over the overlay in "locked-awake" mode, holding it unlocked. */
  isHoverHoldingAwake: boolean;
}

export interface OnitSpotifyPlaybackSnapshot {
  isPlaying: boolean;
  repeatState: SpotifyRepeatMode;
  /** True when Spotify playback shuffle is currently ON (v1.9.2+). */
  shuffleState: boolean;
  trackUri: string | null;
  trackId: string | null;
  trackName: string | null;
  artistName: string | null;
  playlistId: string | null;
  playlistUri: string | null;
  playlistName: string | null;
  /** True when Spotify is currently playing inside a playlist context (including Smart Shuffle suggestions). */
  isPlayingFromPlaylist: boolean;
  /** True when the active playlist is owned by the user or collaborative. */
  canModifyCurrentPlaylist: boolean;
  /** True/false if current track is inside active playlist (`false` for Smart Shuffle suggestions outside the playlist!). */
  isCurrentTrackInPlaylist: boolean | null;
  /** True/false if current track is saved in the user's Liked Songs library. */
  isCurrentTrackSaved: boolean | null;
}

export interface OnitSpotifyPlaylistTrackCheck {
  playlistId: string;
  playlistName: string | null;
  trackUri: string;
  inPlaylist: boolean;
  canModify: boolean;
  snapshotId: string | null;
}

export interface OnitSpotifySmartSaveResult {
  target: "playlist" | "library";
  saved: boolean;
  playlistId: string | null;
  playlistName: string | null;
}

export interface OnitSpotifyBridge {
  /** True when the user enabled Spotify in onit, signed in with PKCE, and enabled the SDK bridge. */
  connected: boolean;
  /** True when Spotify connection is switched ON in Connection Settings. */
  enabled: boolean;
  /** True ONLY when the currently active GSMTC media source is Spotify — false for Brave, Chrome, VLC, etc. (v1.9.2+). */
  isActiveSource: boolean;
  /** Single clean guard for themes (`connected && enabled && isActiveSource`). Gate Spotify-only buttons on this! (v1.9.2+). */
  canUseControls: boolean;
  /** Latest synced Spotify playback, playlist membership (Smart Shuffle), & Liked Songs snapshot (`null` when another app is active). */
  playback: OnitSpotifyPlaybackSnapshot | null;
  /** GET /v1/me/player — Refresh playback state (current track, repeat mode, shuffle state, active playlist). */
  getPlaybackState: () => Promise<Record<string, unknown>>;
  /** GET /v1/me/player/queue — Get the User's Queue. */
  getUserQueue: () => Promise<Record<string, unknown>>;
  /** PUT /v1/me/player/repeat — Set repeat mode ("off" | "track" | "context" | "on"). */
  setRepeatMode: (state: SpotifyRepeatMode | "on", deviceId?: string) => Promise<Record<string, unknown>>;
  /** PUT /v1/me/player/shuffle — Toggle playback shuffle ON/OFF (v1.9.2+). */
  setShuffle: (enabled: boolean, deviceId?: string) => Promise<Record<string, unknown>>;
  /** Convenience action: toggle Spotify playback shuffle ON/OFF (v1.9.2+). */
  toggleShuffle: () => Promise<boolean>;
  /** GET /v1/playlists/{playlist_id} — Get Playlist details. */
  getPlaylist: (playlistId: string) => Promise<Record<string, unknown>>;
  /** GET /v1/me/playlists — Get Current User's Playlists. */
  getUserPlaylists: (limit?: number, offset?: number) => Promise<Record<string, unknown>>;
  /** POST /v1/playlists/{playlist_id}/items — Add items to playlist (omit playlistId or use "current" for active playlist; omit uris for current track). */
  addToPlaylist: (playlistId?: string, uris?: string[], position?: number) => Promise<Record<string, unknown>>;
  /** DELETE /v1/playlists/{playlist_id}/items — Remove items from a playlist (supports "current" & current track). */
  removePlaylistItems: (playlistId?: string, uris?: string[], snapshotId?: string) => Promise<Record<string, unknown>>;
  /** Check whether a track is in a playlist (supports Smart Shuffle suggestions outside the active playlist). */
  checkTrackInPlaylist: (playlistId?: string, trackUri?: string) => Promise<OnitSpotifyPlaylistTrackCheck>;
  /** Toggle adding/removing the currently playing track inside the currently playing playlist. */
  toggleCurrentTrackInPlaylist: () => Promise<boolean>;
  /**
   * Recommended SDK Button 1 (Smart Save):
   * - When playing from a modifiable playlist (including Smart Shuffle suggestions!), checks whether the track
   *   is in that playlist and adds/removes it from the active playlist.
   * - When no playlist is playing (or playlist isn't modifiable), toggles saving to Liked Songs instead.
   */
  toggleSmartSave: () => Promise<OnitSpotifySmartSaveResult>;
  /** PUT /v1/me/library — Save items to library (omit uris to save current track). */
  saveToLibrary: (uris?: string[]) => Promise<Record<string, unknown>>;
  /** DELETE /v1/me/library — Remove items from library (omit uris to remove current track). */
  removeFromLibrary: (uris?: string[]) => Promise<Record<string, unknown>>;
  /** GET /v1/me/library/contains — Check whether items are saved in library (omit uris to check current track). */
  checkSavedItems: (uris?: string[]) => Promise<boolean[]>;
  /**
   * Recommended SDK Button 2 (Dedicated Liked Songs):
   * Always checks & toggles whether the current track is saved in Liked Songs (even when playing a playlist).
   */
  toggleSaveCurrentTrack: () => Promise<boolean>;
  /** Convenience action: cycle repeat mode off -> context -> track -> off. */
  cycleRepeatMode: () => Promise<SpotifyRepeatMode>;
}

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
  /** Clean display app name with `.exe` stripped (v1.9.6+). */
  display_app_name?: string;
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
  /** Remaining time formatted as `-1:23`, or empty string when duration is unknown (v1.9.6+). */
  remaining?: string;
}

export interface OnitTimelineSummary {
  positionKnown: boolean;
  durationKnown: boolean;
  kind: "finite" | "live" | "unknown";
  state: "determinate" | "elapsed" | "unavailable";
}

export type ThemeSurface = "desktop" | "stream";

export interface OnitLyricsLine {
  timeMs: number;
  /** End timestamp (`to`) in ms computed from LRC break markers or instrumental gap cap (v1.9.0+). */
  endTimeMs?: number | null;
  text: string;
}

export interface OnitLyricsState {
  found: boolean;
  synced: boolean;
  source: string | null;
  trackKey: string;
  plain: string | null;
  lines: OnitLyricsLine[];
  activeLineIndex: number;
  currentLine: string | null;
  nextLine: string | null;
  /** True during intros, instrumental solos, or outros when no lyric line is active (v1.9.0+). */
  isInstrumentalGap?: boolean;
  /** 0..1 progress within the active line's `timeMs -> endTimeMs` window for karaoke effects (v1.9.0+). */
  lineProgress?: number;
}

export interface OnitAudioState {
  /** True when live system audio (Windows WASAPI loopback) is flowing. */
  active: boolean;
  /** Live estimated tempo in beats per minute (60..190 BPM) or null during silence. */
  bpm: number | null;
  /** True on a detected kick/onset beat frame. */
  isBeat: boolean;
  /** Continuous 0..1 beat phase synced to detected BPM (ideal for pulsing glows & Siri waves). */
  beatPhase: number;
  /** Overall smoothed RMS loudness (0..1). */
  energy: number;
  /** Low-frequency bass/kick energy 20–180Hz (0..1). */
  bass: number;
  /** Mid-frequency vocals/instruments energy 180–2200Hz (0..1). */
  mid: number;
  /** High-frequency hi-hats/sparkle energy 2.2–14kHz (0..1). */
  treble: number;
  /** 24 logarithmically-spaced normalized FFT frequency bands (0..1) for real-time waveforms. */
  bands: number[];
}

export type OnitWaveformVariant = "bars" | "mirrored" | "siri" | "radial" | "spectrum";

export interface OnitWaveformProps {
  audio?: OnitAudioState;
  /** Visual preset: "bars" | "mirrored" | "siri" | "radial" | "spectrum". */
  variant?: OnitWaveformVariant;
  width?: number;
  height?: number;
  color?: string;
  secondaryColor?: string;
  barCount?: number;
  className?: string;
  style?: React.CSSProperties;
}

export interface OnitTrackHistoryItem {
  title: string;
  artist: string;
  albumTitle: string;
  appName: string;
  durationMs: number;
  playedAt: number;
}

export interface OnitAudioSource {
  appId: string;
  label: string;
  title: string;
  artist: string;
  status: string;
  isCurrent: boolean;
  isAllowed: boolean;
}

export interface OnitBrandingConfig {
  enabled: boolean;
  text?: string;
  logoUrl?: string;
}

export type OnitOverlaySizingMode = "default" | "custom";
export type OnitManifestSizingMode = "scale" | "responsive";

export interface OnitOverlaySizingConfig {
  mode: OnitOverlaySizingMode;
  width?: number | null;
  height?: number | null;
  lockAspectRatio?: boolean;
}

export interface OnitOverlaySizingState {
  /** "default" = theme's manifest canvasSize, "custom" = user-specified unlimited pixel dimensions. */
  mode: OnitOverlaySizingMode;
  /** Manifest sizing mode: "scale" (vector zoom, default) or "responsive" (1:1 CSS pixels, v1.9.6+). */
  sizingMode?: OnitManifestSizingMode;
  /** Theme's base design canvas width (px). */
  baseWidth: number;
  /** Theme's base design canvas height (px). */
  baseHeight: number;
  /** Effective rendered target width (px, unlimited). */
  targetWidth: number;
  /** Effective rendered target height (px, unlimited). */
  targetHeight: number;
  /** High-DPI layout scale factor (`Math.min(scaleX, scaleY)`). */
  scale: number;
  scaleX: number;
  scaleY: number;
  isCustom: boolean;
}

export interface OnitThemeCapabilities {
  stream?: boolean;
  chromaKey?: boolean;
  miniMode?: boolean;
  lyrics?: boolean;
  history?: boolean;
  branding?: boolean;
  multiSource?: boolean;
  audioVisualizer?: boolean;
}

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
  /** Optional Spotify Web API bridge (active when the user connects their own Spotify Developer App). */
  spotify?: OnitSpotifyBridge;
  /** Reflects the user's Settings toggle for showing built-in in-theme SDK media control buttons. */
  showMediaControls?: boolean;
  /** @deprecated Alias for `showMediaControls` — check `showMediaControls !== false` only. */
  showThemeMediaControls?: boolean;
  /** Configured click-to-wake clicks: 0 (Off / direct), or custom 2..10 clicks. */
  mediaControlActivationClicks?: number;
  /** Live native overlay lock/wake/hover interaction state managed by onit. Do NOT re-implement click/hold guards or fade timers in your theme. */
  interaction?: OnitOverlayInteractionState;
  /** True while hover-fade is actively dimming the overlay so content underneath is readable. */
  isFaded?: boolean;
  /**
   * Live overlay fading state (v1.6.0+, backwards-compatible).
   * When `fade.sdkControlsFade` is `true`, onit delegates opacity/fading to your theme so you can animate `fade.effectiveOpacity` yourself.
   * When `false` (default), onit applies `fade.idleOpacity` (fading without hover) and hover-fade automatically.
   */
  fade?: OnitOverlayFadeState;
  /**
   * User-edited custom setting values declared in `manifest.json -> customSettings` (v1.6.0+, backwards-compatible).
   * Always safe to read with optional chaining (`customValues?.myKey`).
   */
  customValues?: Record<string, string | number | boolean>;
  /**
   * Native track & app transition state (v1.7.0+, backwards-compatible).
   * Gives ready-to-use `trackKey`, `appKey`, `trackChangeId`, `appChangeId`, `reason`, `direction`, `isTransitioning`, and `previous` snapshot
   * so themes can animate track-to-track and app-to-app switches effortlessly with `motion/react` (`AnimatePresence`) or CSS.
   */
  transition?: OnitMediaTransitionState;
  /** True when Streaming Mode is active (hides interactive controls, locks dimensions, reduces overhead). */
  streamingMode?: boolean;
  /** True when Smart Mini Mode is enabled (render a compact bar or icon-only state). */
  miniMode?: boolean;
  /** Stream background mode: "transparent" (100% alpha) or Chroma Key hex (e.g. "#00FF00"). */
  chromaKey?: string;
  /** Optional channel/sponsor fixed text and logo URL configured by the streamer. */
  branding?: OnitBrandingConfig;
  /** Multi-source audio sessions currently active on Windows (Spotify + Discord + Games/Browsers). */
  sources?: OnitAudioSource[];
  /** Recently played track history (up to 30 items, newest first). */
  history?: OnitTrackHistoryItem[];
  /** Live free/open-source lyrics (LRCLIB synced + lyrics.ovh fallback; `found: false` when unavailable; `from -> to` timers `v1.9.0+`). */
  lyrics?: OnitLyricsState;
  /** Live Windows WASAPI loopback FFT spectrum, bass/mid/treble energy, and real-time BPM/beat state (`v1.9.3+`). */
  audio?: OnitAudioState;
  /** Built-in BPM-reactive waveform component supporting "bars" | "mirrored" | "siri" | "radial" | "spectrum" (`v1.9.3+`). */
  AudioWaveform?: React.ComponentType<OnitWaveformProps>;
  /**
   * High-DPI overlay sizing state (v1.8.1+, Desktop & Live Stream, unlimited pixels).
   * onit automatically scales the theme crisply at native vector DPI; themes can also read `props.sizing` for responsive layouts.
   */
  sizing?: OnitOverlaySizingState;
}

export type OnitTransitionReason =
  | "initial"
  | "track"
  | "app"
  | "app-and-track"
  | "status"
  | "idle";

export type OnitTransitionDirection = "next" | "prev" | "switch" | "none";

export interface OnitTransitionSnapshot {
  title: string;
  artist: string;
  album_title: string;
  app_name: string;
  source_id?: string;
  artUrl: string;
  status: PlaybackStatus;
}

export interface OnitMediaTransitionState {
  /** Monotonic counter incremented on every track/app/status change. */
  changeId: number;
  /** Incremented ONLY when the active track changes — ideal as a React/Motion `key`. */
  trackChangeId: number;
  /** Incremented ONLY when the active media app/source changes — ideal as a React/Motion `key`. */
  appChangeId: number;
  /** Stable composite key for the current track. */
  trackKey: string;
  /** Stable key for the current app/source. */
  appKey: string;
  /** What triggered the latest transition ("track" | "app" | "app-and-track" | "status" | "idle" | "initial"). */
  reason: OnitTransitionReason;
  /** Best-effort direction ("next" | "prev" | "switch" | "none"). */
  direction: OnitTransitionDirection;
  /** True for ~650ms right after a track or app switch — convenient for CSS transition classes. */
  isTransitioning: boolean;
  /** Epoch ms timestamp of the latest transition. */
  changedAt: number;
  /** Previous track & app snapshot before the transition (null on first render). */
  previous: OnitTransitionSnapshot | null;
  /** Most recent non-current track resolved automatically from `history` or `previous` (v1.9.6+). */
  previousTrack?: OnitTransitionSnapshot | null;
}

export type OnitThemeSettingType = "number" | "boolean" | "select" | "color" | "text";

export interface OnitThemeSettingOption {
  value: string;
  label: string;
}

export interface OnitThemeSettingVisibleWhen {
  key: string;
  equals?: string | number | boolean;
  notEquals?: string | number | boolean;
  truthy?: boolean;
}

export interface OnitThemeSettingSchema {
  key: string;
  label: string;
  description?: string;
  type: OnitThemeSettingType;
  default: string | number | boolean;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: OnitThemeSettingOption[];
  /** Optional condition controlling visibility in Library & OBS editors (v1.9.6+). */
  visibleWhen?: OnitThemeSettingVisibleWhen;
}

export interface OnitThemeFadeManifestDefaults {
  /** Opt-in: let the theme control its own overlay fading using `props.fade` (default: false). */
  sdkControlled?: boolean;
  /** Default opacity when cursor is NOT hovering (0.15..1.0, default: 1.0). */
  idleOpacity?: number;
}

export interface OnitThemeUserConfig {
  idleOpacity: number;
  sdkControlsFade: boolean;
  customValues: Record<string, string | number | boolean>;
}

export interface OnitOverlayFadeState {
  idleOpacity: number;
  hoverFadeEnabled: boolean;
  hoverFadeOpacity: number;
  isHoverFaded: boolean;
  effectiveOpacity: number;
  sdkControlsFade: boolean;
}

export interface OnitThemeManifest {
  schemaVersion: 2;
  id: string;
  name: string;
  version?: string;
  author?: string;
  description?: string;
  entryPoint?: string;
  /** "scale" (default DPI vector zoom) or "responsive" (1:1 CSS pixels matching targetWidth × targetHeight, v1.9.6+). */
  sizingMode?: OnitManifestSizingMode;
  canvasSizes?: {
    desktop?: {
      width: number;
      height: number;
    };
    stream?: {
      width: number;
      height: number;
    };
    mini?: {
      width: number;
      height: number;
    };
  };
  dependencies?: Record<string, string>;
  stylesheets?: string[];
  /** Optional default fading settings editable in Library -> Edit Theme (v1.6.0+). */
  overlayFade?: OnitThemeFadeManifestDefaults;
  /** Optional custom settings rendered in Library -> Edit Theme and passed as `props.customValues` (v1.6.0+). */
  customSettings?: OnitThemeSettingSchema[];
  /** Optional feature flags declaring which v1.8.0 streamer/overlay capabilities this theme supports. */
  capabilities?: OnitThemeCapabilities;
}

export interface OnitThemeBundle {
  schemaVersion: 2;
  manifest: OnitThemeManifest;
  files: Record<string, string>;
}

export interface OnitPackageFile {
  format: "onit-theme-package";
  packageVersion: 1;
  sdkVersion: string;
  exportedAt: string;
  schemaVersion: 2;
  manifest: OnitThemeManifest;
  files: Record<string, string>;
  themeConfig?: Partial<OnitThemeUserConfig>;
}

// Backward-compatible aliases for MPO-pro Beta themes
export type MpoThemeColors = OnitThemeColors;
export type MpoThemeTime = OnitThemeTime;
export type MpoThemeProps = OnitThemeProps;
export type ThemeManifest = OnitThemeManifest;
export type ThemeBundle = OnitThemeBundle;

// Built-in runtime module ambient declarations (v1.9.6+)
// Prevents TS2307 in fresh theme folders without running `npm install`.
declare module "onit/ui" {
  import type React from "react";
  export const OnitWaveform: React.ComponentType<OnitWaveformProps>;
  /** Type-safe coerced custom setting reader (`number | boolean | string`). */
  export function getSetting<T extends string | number | boolean>(
    customValues: Record<string, string | number | boolean> | undefined,
    key: string,
    fallback: T
  ): T;
  /** Returns true if the text contains Arabic/Hebrew RTL script characters. */
  export function hasArabic(text: string | null | undefined): boolean;
  /** Returns "rtl" when text contains Arabic/RTL characters, otherwise "ltr". */
  export function getTextDir(text: string | null | undefined): "rtl" | "ltr";
  /** Loads Google Fonts cleanly into `document.head` (deduplicated per family list). */
  export function useGoogleFonts(families: string[]): void;
}

declare module "@onit/ui" {
  export * from "onit/ui";
}

declare module "lucide-react" {
  import type React from "react";
  export interface LucideProps extends React.SVGAttributes<SVGSVGElement> {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
    absoluteStrokeWidth?: boolean;
  }
  export type LucideIcon = React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  const icons: Record<string, LucideIcon>;
  export default icons;
  export const Play: LucideIcon;
  export const Pause: LucideIcon;
  export const SkipBack: LucideIcon;
  export const SkipForward: LucideIcon;
  export const Heart: LucideIcon;
  export const Repeat: LucideIcon;
  export const Repeat1: LucideIcon;
  export const Shuffle: LucideIcon;
  export const ListPlus: LucideIcon;
  export const Music: LucideIcon;
  export const Music2: LucideIcon;
  export const Disc3: LucideIcon;
  export const Volume2: LucideIcon;
  export const Radio: LucideIcon;
  export const Mic: LucideIcon;
  export const Sparkles: LucideIcon;
  export const AudioLines: LucideIcon;
  export const Activity: LucideIcon;
  export const ListMusic: LucideIcon;
  export const Check: LucideIcon;
  export const Plus: LucideIcon;
}

declare module "motion/react" {
  import type React from "react";
  export const motion: Record<string, React.ComponentType<Record<string, unknown>>>;
  export const AnimatePresence: React.ComponentType<{
    children?: React.ReactNode;
    mode?: "sync" | "wait" | "popLayout";
    initial?: boolean;
  }>;
  export const MotionConfig: React.ComponentType<{
    children?: React.ReactNode;
    reducedMotion?: "user" | "always" | "never";
    transition?: Record<string, unknown>;
  }>;
}

declare module "framer-motion" {
  export * from "motion/react";
}
