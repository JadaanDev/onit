// Global ambient module declarations for onit SDK (v1.9.7+)
// Intentionally has NO top-level import/export so TypeScript treats this file
// as a script (ambient declarations), preventing TS2307 in fresh theme folders
// without running `npm install`.

declare module "onit/ui" {
  export const OnitWaveform: import("react").ComponentType<import("./onit-sdk").OnitWaveformProps>;
  /** Type-safe coerced custom setting reader (widens literal fallbacks to boolean | number | string). */
  export function getSetting(
    customValues: Record<string, string | number | boolean> | undefined,
    key: string,
    fallback: boolean
  ): boolean;
  export function getSetting(
    customValues: Record<string, string | number | boolean> | undefined,
    key: string,
    fallback: number
  ): number;
  export function getSetting(
    customValues: Record<string, string | number | boolean> | undefined,
    key: string,
    fallback: string
  ): string;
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
  export interface LucideProps extends import("react").SVGAttributes<SVGSVGElement> {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
    absoluteStrokeWidth?: boolean;
  }
  export type LucideIcon = import("react").ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>
  >;
  export const icons: Record<string, LucideIcon>;
  export const AArrowDown: LucideIcon, AArrowUp: LucideIcon, ALargeSmall: LucideIcon, Accessibility: LucideIcon, Activity: LucideIcon, AirVent: LucideIcon, Airplay: LucideIcon, AlarmClock: LucideIcon;
  export const AlarmClockCheck: LucideIcon, AlarmClockMinus: LucideIcon, AlarmClockOff: LucideIcon, AlarmClockPlus: LucideIcon, AlarmSmoke: LucideIcon, Album: LucideIcon, AlignCenter: LucideIcon, AlignCenterHorizontal: LucideIcon;
  export const AlignCenterVertical: LucideIcon, AlignEndHorizontal: LucideIcon, AlignEndVertical: LucideIcon, AlignHorizontalDistributeCenter: LucideIcon, AlignHorizontalDistributeEnd: LucideIcon, AlignHorizontalDistributeStart: LucideIcon, AlignHorizontalJustifyCenter: LucideIcon, AlignHorizontalJustifyEnd: LucideIcon;
  export const AlignHorizontalJustifyStart: LucideIcon, AlignHorizontalSpaceAround: LucideIcon, AlignHorizontalSpaceBetween: LucideIcon, AlignJustify: LucideIcon, AlignLeft: LucideIcon, AlignRight: LucideIcon, AlignStartHorizontal: LucideIcon, AlignStartVertical: LucideIcon;
  export const AlignVerticalDistributeCenter: LucideIcon, AlignVerticalDistributeEnd: LucideIcon, AlignVerticalDistributeStart: LucideIcon, AlignVerticalJustifyCenter: LucideIcon, AlignVerticalJustifyEnd: LucideIcon, AlignVerticalJustifyStart: LucideIcon, AlignVerticalSpaceAround: LucideIcon, AlignVerticalSpaceBetween: LucideIcon;
  export const Ambulance: LucideIcon, Ampersand: LucideIcon, Ampersands: LucideIcon, Amphora: LucideIcon, Anchor: LucideIcon, Angry: LucideIcon, Annoyed: LucideIcon, Antenna: LucideIcon;
  export const Anvil: LucideIcon, Aperture: LucideIcon, AppWindow: LucideIcon, AppWindowMac: LucideIcon, Apple: LucideIcon, Archive: LucideIcon, ArchiveRestore: LucideIcon, ArchiveX: LucideIcon;
  export const Armchair: LucideIcon, ArrowBigDown: LucideIcon, ArrowBigDownDash: LucideIcon, ArrowBigLeft: LucideIcon, ArrowBigLeftDash: LucideIcon, ArrowBigRight: LucideIcon, ArrowBigRightDash: LucideIcon, ArrowBigUp: LucideIcon;
  export const ArrowBigUpDash: LucideIcon, ArrowDown: LucideIcon, ArrowDown01: LucideIcon, ArrowDown10: LucideIcon, ArrowDownAZ: LucideIcon, ArrowDownFromLine: LucideIcon, ArrowDownLeft: LucideIcon, ArrowDownNarrowWide: LucideIcon;
  export const ArrowDownRight: LucideIcon, ArrowDownToDot: LucideIcon, ArrowDownToLine: LucideIcon, ArrowDownUp: LucideIcon, ArrowDownWideNarrow: LucideIcon, ArrowDownZA: LucideIcon, ArrowLeft: LucideIcon, ArrowLeftFromLine: LucideIcon;
  export const ArrowLeftRight: LucideIcon, ArrowLeftToLine: LucideIcon, ArrowRight: LucideIcon, ArrowRightFromLine: LucideIcon, ArrowRightLeft: LucideIcon, ArrowRightToLine: LucideIcon, ArrowUp: LucideIcon, ArrowUp01: LucideIcon;
  export const ArrowUp10: LucideIcon, ArrowUpAZ: LucideIcon, ArrowUpDown: LucideIcon, ArrowUpFromDot: LucideIcon, ArrowUpFromLine: LucideIcon, ArrowUpLeft: LucideIcon, ArrowUpNarrowWide: LucideIcon, ArrowUpRight: LucideIcon;
  export const ArrowUpToLine: LucideIcon, ArrowUpWideNarrow: LucideIcon, ArrowUpZA: LucideIcon, ArrowsUpFromLine: LucideIcon, Asterisk: LucideIcon, AtSign: LucideIcon, Atom: LucideIcon, AudioLines: LucideIcon;
  export const AudioWaveform: LucideIcon, Award: LucideIcon, Axe: LucideIcon, Axis3d: LucideIcon, Baby: LucideIcon, Backpack: LucideIcon, Badge: LucideIcon, BadgeAlert: LucideIcon;
  export const BadgeCent: LucideIcon, BadgeCheck: LucideIcon, BadgeDollarSign: LucideIcon, BadgeEuro: LucideIcon, BadgeHelp: LucideIcon, BadgeIndianRupee: LucideIcon, BadgeInfo: LucideIcon, BadgeJapaneseYen: LucideIcon;
  export const BadgeMinus: LucideIcon, BadgePercent: LucideIcon, BadgePlus: LucideIcon, BadgePoundSterling: LucideIcon, BadgeRussianRuble: LucideIcon, BadgeSwissFranc: LucideIcon, BadgeX: LucideIcon, BaggageClaim: LucideIcon;
  export const Ban: LucideIcon, Banana: LucideIcon, Bandage: LucideIcon, Banknote: LucideIcon, Barcode: LucideIcon, Baseline: LucideIcon, Bath: LucideIcon, Battery: LucideIcon;
  export const BatteryCharging: LucideIcon, BatteryFull: LucideIcon, BatteryLow: LucideIcon, BatteryMedium: LucideIcon, BatteryWarning: LucideIcon, Beaker: LucideIcon, Bean: LucideIcon, BeanOff: LucideIcon;
  export const Bed: LucideIcon, BedDouble: LucideIcon, BedSingle: LucideIcon, Beef: LucideIcon, Beer: LucideIcon, BeerOff: LucideIcon, Bell: LucideIcon, BellDot: LucideIcon;
  export const BellElectric: LucideIcon, BellMinus: LucideIcon, BellOff: LucideIcon, BellPlus: LucideIcon, BellRing: LucideIcon, BetweenHorizontalEnd: LucideIcon, BetweenHorizontalStart: LucideIcon, BetweenVerticalEnd: LucideIcon;
  export const BetweenVerticalStart: LucideIcon, BicepsFlexed: LucideIcon, Bike: LucideIcon, Binary: LucideIcon, Binoculars: LucideIcon, Biohazard: LucideIcon, Bird: LucideIcon, Bitcoin: LucideIcon;
  export const Blend: LucideIcon, Blinds: LucideIcon, Blocks: LucideIcon, Bluetooth: LucideIcon, BluetoothConnected: LucideIcon, BluetoothOff: LucideIcon, BluetoothSearching: LucideIcon, Bold: LucideIcon;
  export const Bolt: LucideIcon, Bomb: LucideIcon, Bone: LucideIcon, Book: LucideIcon, BookA: LucideIcon, BookAudio: LucideIcon, BookCheck: LucideIcon, BookCopy: LucideIcon;
  export const BookDashed: LucideIcon, BookDown: LucideIcon, BookHeadphones: LucideIcon, BookHeart: LucideIcon, BookImage: LucideIcon, BookKey: LucideIcon, BookLock: LucideIcon, BookMarked: LucideIcon;
  export const BookMinus: LucideIcon, BookOpen: LucideIcon, BookOpenCheck: LucideIcon, BookOpenText: LucideIcon, BookPlus: LucideIcon, BookText: LucideIcon, BookType: LucideIcon, BookUp: LucideIcon;
  export const BookUp2: LucideIcon, BookUser: LucideIcon, BookX: LucideIcon, Bookmark: LucideIcon, BookmarkCheck: LucideIcon, BookmarkMinus: LucideIcon, BookmarkPlus: LucideIcon, BookmarkX: LucideIcon;
  export const BoomBox: LucideIcon, Bot: LucideIcon, BotMessageSquare: LucideIcon, BotOff: LucideIcon, Box: LucideIcon, Boxes: LucideIcon, Braces: LucideIcon, Brackets: LucideIcon;
  export const Brain: LucideIcon, BrainCircuit: LucideIcon, BrainCog: LucideIcon, BrickWall: LucideIcon, Briefcase: LucideIcon, BriefcaseBusiness: LucideIcon, BriefcaseConveyorBelt: LucideIcon, BriefcaseMedical: LucideIcon;
  export const BringToFront: LucideIcon, Brush: LucideIcon, Bug: LucideIcon, BugOff: LucideIcon, BugPlay: LucideIcon, Building: LucideIcon, Building2: LucideIcon, Bus: LucideIcon;
  export const BusFront: LucideIcon, Cable: LucideIcon, CableCar: LucideIcon, Cake: LucideIcon, CakeSlice: LucideIcon, Calculator: LucideIcon, Calendar: LucideIcon, Calendar1: LucideIcon;
  export const CalendarArrowDown: LucideIcon, CalendarArrowUp: LucideIcon, CalendarCheck: LucideIcon, CalendarCheck2: LucideIcon, CalendarClock: LucideIcon, CalendarCog: LucideIcon, CalendarDays: LucideIcon, CalendarFold: LucideIcon;
  export const CalendarHeart: LucideIcon, CalendarMinus: LucideIcon, CalendarMinus2: LucideIcon, CalendarOff: LucideIcon, CalendarPlus: LucideIcon, CalendarPlus2: LucideIcon, CalendarRange: LucideIcon, CalendarSearch: LucideIcon;
  export const CalendarSync: LucideIcon, CalendarX: LucideIcon, CalendarX2: LucideIcon, Camera: LucideIcon, CameraOff: LucideIcon, Candy: LucideIcon, CandyCane: LucideIcon, CandyOff: LucideIcon;
  export const Cannabis: LucideIcon, Captions: LucideIcon, CaptionsOff: LucideIcon, Car: LucideIcon, CarFront: LucideIcon, CarTaxiFront: LucideIcon, Caravan: LucideIcon, Carrot: LucideIcon;
  export const CaseLower: LucideIcon, CaseSensitive: LucideIcon, CaseUpper: LucideIcon, CassetteTape: LucideIcon, Cast: LucideIcon, Castle: LucideIcon, Cat: LucideIcon, Cctv: LucideIcon;
  export const ChartArea: LucideIcon, ChartBar: LucideIcon, ChartBarBig: LucideIcon, ChartBarDecreasing: LucideIcon, ChartBarIncreasing: LucideIcon, ChartBarStacked: LucideIcon, ChartCandlestick: LucideIcon, ChartColumn: LucideIcon;
  export const ChartColumnBig: LucideIcon, ChartColumnDecreasing: LucideIcon, ChartColumnIncreasing: LucideIcon, ChartColumnStacked: LucideIcon, ChartGantt: LucideIcon, ChartLine: LucideIcon, ChartNetwork: LucideIcon, ChartNoAxesColumn: LucideIcon;
  export const ChartNoAxesColumnDecreasing: LucideIcon, ChartNoAxesColumnIncreasing: LucideIcon, ChartNoAxesCombined: LucideIcon, ChartNoAxesGantt: LucideIcon, ChartPie: LucideIcon, ChartScatter: LucideIcon, ChartSpline: LucideIcon, Check: LucideIcon;
  export const CheckCheck: LucideIcon, ChefHat: LucideIcon, Cherry: LucideIcon, ChevronDown: LucideIcon, ChevronFirst: LucideIcon, ChevronLast: LucideIcon, ChevronLeft: LucideIcon, ChevronRight: LucideIcon;
  export const ChevronUp: LucideIcon, ChevronsDown: LucideIcon, ChevronsDownUp: LucideIcon, ChevronsLeft: LucideIcon, ChevronsLeftRight: LucideIcon, ChevronsLeftRightEllipsis: LucideIcon, ChevronsRight: LucideIcon, ChevronsRightLeft: LucideIcon;
  export const ChevronsUp: LucideIcon, ChevronsUpDown: LucideIcon, Chrome: LucideIcon, Church: LucideIcon, Cigarette: LucideIcon, CigaretteOff: LucideIcon, Circle: LucideIcon, CircleAlert: LucideIcon;
  export const CircleArrowDown: LucideIcon, CircleArrowLeft: LucideIcon, CircleArrowOutDownLeft: LucideIcon, CircleArrowOutDownRight: LucideIcon, CircleArrowOutUpLeft: LucideIcon, CircleArrowOutUpRight: LucideIcon, CircleArrowRight: LucideIcon, CircleArrowUp: LucideIcon;
  export const CircleCheck: LucideIcon, CircleCheckBig: LucideIcon, CircleChevronDown: LucideIcon, CircleChevronLeft: LucideIcon, CircleChevronRight: LucideIcon, CircleChevronUp: LucideIcon, CircleDashed: LucideIcon, CircleDivide: LucideIcon;
  export const CircleDollarSign: LucideIcon, CircleDot: LucideIcon, CircleDotDashed: LucideIcon, CircleEllipsis: LucideIcon, CircleEqual: LucideIcon, CircleFadingArrowUp: LucideIcon, CircleFadingPlus: LucideIcon, CircleGauge: LucideIcon;
  export const CircleHelp: LucideIcon, CircleMinus: LucideIcon, CircleOff: LucideIcon, CircleParking: LucideIcon, CircleParkingOff: LucideIcon, CirclePause: LucideIcon, CirclePercent: LucideIcon, CirclePlay: LucideIcon;
  export const CirclePlus: LucideIcon, CirclePower: LucideIcon, CircleSlash: LucideIcon, CircleSlash2: LucideIcon, CircleStop: LucideIcon, CircleUser: LucideIcon, CircleUserRound: LucideIcon, CircleX: LucideIcon;
  export const CircuitBoard: LucideIcon, Citrus: LucideIcon, Clapperboard: LucideIcon, Clipboard: LucideIcon, ClipboardCheck: LucideIcon, ClipboardCopy: LucideIcon, ClipboardList: LucideIcon, ClipboardMinus: LucideIcon;
  export const ClipboardPaste: LucideIcon, ClipboardPen: LucideIcon, ClipboardPenLine: LucideIcon, ClipboardPlus: LucideIcon, ClipboardType: LucideIcon, ClipboardX: LucideIcon, Clock: LucideIcon, Clock1: LucideIcon;
  export const Clock10: LucideIcon, Clock11: LucideIcon, Clock12: LucideIcon, Clock2: LucideIcon, Clock3: LucideIcon, Clock4: LucideIcon, Clock5: LucideIcon, Clock6: LucideIcon;
  export const Clock7: LucideIcon, Clock8: LucideIcon, Clock9: LucideIcon, ClockAlert: LucideIcon, ClockArrowDown: LucideIcon, ClockArrowUp: LucideIcon, Cloud: LucideIcon, CloudAlert: LucideIcon;
  export const CloudCog: LucideIcon, CloudDownload: LucideIcon, CloudDrizzle: LucideIcon, CloudFog: LucideIcon, CloudHail: LucideIcon, CloudLightning: LucideIcon, CloudMoon: LucideIcon, CloudMoonRain: LucideIcon;
  export const CloudOff: LucideIcon, CloudRain: LucideIcon, CloudRainWind: LucideIcon, CloudSnow: LucideIcon, CloudSun: LucideIcon, CloudSunRain: LucideIcon, CloudUpload: LucideIcon, Cloudy: LucideIcon;
  export const Clover: LucideIcon, Club: LucideIcon, Code: LucideIcon, CodeXml: LucideIcon, Codepen: LucideIcon, Codesandbox: LucideIcon, Coffee: LucideIcon, Cog: LucideIcon;
  export const Coins: LucideIcon, Columns2: LucideIcon, Columns3: LucideIcon, Columns4: LucideIcon, Combine: LucideIcon, Command: LucideIcon, Compass: LucideIcon, Component: LucideIcon;
  export const Computer: LucideIcon, ConciergeBell: LucideIcon, Cone: LucideIcon, Construction: LucideIcon, Contact: LucideIcon, ContactRound: LucideIcon, Container: LucideIcon, Contrast: LucideIcon;
  export const Cookie: LucideIcon, CookingPot: LucideIcon, Copy: LucideIcon, CopyCheck: LucideIcon, CopyMinus: LucideIcon, CopyPlus: LucideIcon, CopySlash: LucideIcon, CopyX: LucideIcon;
  export const Copyleft: LucideIcon, Copyright: LucideIcon, CornerDownLeft: LucideIcon, CornerDownRight: LucideIcon, CornerLeftDown: LucideIcon, CornerLeftUp: LucideIcon, CornerRightDown: LucideIcon, CornerRightUp: LucideIcon;
  export const CornerUpLeft: LucideIcon, CornerUpRight: LucideIcon, Cpu: LucideIcon, CreativeCommons: LucideIcon, CreditCard: LucideIcon, Croissant: LucideIcon, Crop: LucideIcon, Cross: LucideIcon;
  export const Crosshair: LucideIcon, Crown: LucideIcon, Cuboid: LucideIcon, CupSoda: LucideIcon, Currency: LucideIcon, Cylinder: LucideIcon, Dam: LucideIcon, Database: LucideIcon;
  export const DatabaseBackup: LucideIcon, DatabaseZap: LucideIcon, Delete: LucideIcon, Dessert: LucideIcon, Diameter: LucideIcon, Diamond: LucideIcon, DiamondMinus: LucideIcon, DiamondPercent: LucideIcon;
  export const DiamondPlus: LucideIcon, Dice1: LucideIcon, Dice2: LucideIcon, Dice3: LucideIcon, Dice4: LucideIcon, Dice5: LucideIcon, Dice6: LucideIcon, Dices: LucideIcon;
  export const Diff: LucideIcon, Disc: LucideIcon, Disc2: LucideIcon, Disc3: LucideIcon, DiscAlbum: LucideIcon, Divide: LucideIcon, Dna: LucideIcon, DnaOff: LucideIcon;
  export const Dock: LucideIcon, Dog: LucideIcon, DollarSign: LucideIcon, Donut: LucideIcon, DoorClosed: LucideIcon, DoorOpen: LucideIcon, Dot: LucideIcon, Download: LucideIcon;
  export const DraftingCompass: LucideIcon, Drama: LucideIcon, Dribbble: LucideIcon, Drill: LucideIcon, Droplet: LucideIcon, DropletOff: LucideIcon, Droplets: LucideIcon, Drum: LucideIcon;
  export const Drumstick: LucideIcon, Dumbbell: LucideIcon, Ear: LucideIcon, EarOff: LucideIcon, Earth: LucideIcon, EarthLock: LucideIcon, Eclipse: LucideIcon, Egg: LucideIcon;
  export const EggFried: LucideIcon, EggOff: LucideIcon, Ellipsis: LucideIcon, EllipsisVertical: LucideIcon, Equal: LucideIcon, EqualApproximately: LucideIcon, EqualNot: LucideIcon, Eraser: LucideIcon;
  export const EthernetPort: LucideIcon, Euro: LucideIcon, Expand: LucideIcon, ExternalLink: LucideIcon, Eye: LucideIcon, EyeClosed: LucideIcon, EyeOff: LucideIcon, Facebook: LucideIcon;
  export const Factory: LucideIcon, Fan: LucideIcon, FastForward: LucideIcon, Feather: LucideIcon, Fence: LucideIcon, FerrisWheel: LucideIcon, Figma: LucideIcon, File: LucideIcon;
  export const FileArchive: LucideIcon, FileAudio: LucideIcon, FileAudio2: LucideIcon, FileAxis3d: LucideIcon, FileBadge: LucideIcon, FileBadge2: LucideIcon, FileBox: LucideIcon, FileChartColumn: LucideIcon;
  export const FileChartColumnIncreasing: LucideIcon, FileChartLine: LucideIcon, FileChartPie: LucideIcon, FileCheck: LucideIcon, FileCheck2: LucideIcon, FileClock: LucideIcon, FileCode: LucideIcon, FileCode2: LucideIcon;
  export const FileCog: LucideIcon, FileDiff: LucideIcon, FileDigit: LucideIcon, FileDown: LucideIcon, FileHeart: LucideIcon, FileImage: LucideIcon, FileInput: LucideIcon, FileJson: LucideIcon;
  export const FileJson2: LucideIcon, FileKey: LucideIcon, FileKey2: LucideIcon, FileLock: LucideIcon, FileLock2: LucideIcon, FileMinus: LucideIcon, FileMinus2: LucideIcon, FileMusic: LucideIcon;
  export const FileOutput: LucideIcon, FilePen: LucideIcon, FilePenLine: LucideIcon, FilePlus: LucideIcon, FilePlus2: LucideIcon, FileQuestion: LucideIcon, FileScan: LucideIcon, FileSearch: LucideIcon;
  export const FileSearch2: LucideIcon, FileSliders: LucideIcon, FileSpreadsheet: LucideIcon, FileStack: LucideIcon, FileSymlink: LucideIcon, FileTerminal: LucideIcon, FileText: LucideIcon, FileType: LucideIcon;
  export const FileType2: LucideIcon, FileUp: LucideIcon, FileUser: LucideIcon, FileVideo: LucideIcon, FileVideo2: LucideIcon, FileVolume: LucideIcon, FileVolume2: LucideIcon, FileWarning: LucideIcon;
  export const FileX: LucideIcon, FileX2: LucideIcon, Files: LucideIcon, Film: LucideIcon, Filter: LucideIcon, FilterX: LucideIcon, Fingerprint: LucideIcon, FireExtinguisher: LucideIcon;
  export const Fish: LucideIcon, FishOff: LucideIcon, FishSymbol: LucideIcon, Flag: LucideIcon, FlagOff: LucideIcon, FlagTriangleLeft: LucideIcon, FlagTriangleRight: LucideIcon, Flame: LucideIcon;
  export const FlameKindling: LucideIcon, Flashlight: LucideIcon, FlashlightOff: LucideIcon, FlaskConical: LucideIcon, FlaskConicalOff: LucideIcon, FlaskRound: LucideIcon, FlipHorizontal: LucideIcon, FlipHorizontal2: LucideIcon;
  export const FlipVertical: LucideIcon, FlipVertical2: LucideIcon, Flower: LucideIcon, Flower2: LucideIcon, Focus: LucideIcon, FoldHorizontal: LucideIcon, FoldVertical: LucideIcon, Folder: LucideIcon;
  export const FolderArchive: LucideIcon, FolderCheck: LucideIcon, FolderClock: LucideIcon, FolderClosed: LucideIcon, FolderCode: LucideIcon, FolderCog: LucideIcon, FolderDot: LucideIcon, FolderDown: LucideIcon;
  export const FolderGit: LucideIcon, FolderGit2: LucideIcon, FolderHeart: LucideIcon, FolderInput: LucideIcon, FolderKanban: LucideIcon, FolderKey: LucideIcon, FolderLock: LucideIcon, FolderMinus: LucideIcon;
  export const FolderOpen: LucideIcon, FolderOpenDot: LucideIcon, FolderOutput: LucideIcon, FolderPen: LucideIcon, FolderPlus: LucideIcon, FolderRoot: LucideIcon, FolderSearch: LucideIcon, FolderSearch2: LucideIcon;
  export const FolderSymlink: LucideIcon, FolderSync: LucideIcon, FolderTree: LucideIcon, FolderUp: LucideIcon, FolderX: LucideIcon, Folders: LucideIcon, Footprints: LucideIcon, Forklift: LucideIcon;
  export const Forward: LucideIcon, Frame: LucideIcon, Framer: LucideIcon, Frown: LucideIcon, Fuel: LucideIcon, Fullscreen: LucideIcon, GalleryHorizontal: LucideIcon, GalleryHorizontalEnd: LucideIcon;
  export const GalleryThumbnails: LucideIcon, GalleryVertical: LucideIcon, GalleryVerticalEnd: LucideIcon, Gamepad: LucideIcon, Gamepad2: LucideIcon, Gauge: LucideIcon, Gavel: LucideIcon, Gem: LucideIcon;
  export const Ghost: LucideIcon, Gift: LucideIcon, GitBranch: LucideIcon, GitBranchPlus: LucideIcon, GitCommitHorizontal: LucideIcon, GitCommitVertical: LucideIcon, GitCompare: LucideIcon, GitCompareArrows: LucideIcon;
  export const GitFork: LucideIcon, GitGraph: LucideIcon, GitMerge: LucideIcon, GitPullRequest: LucideIcon, GitPullRequestArrow: LucideIcon, GitPullRequestClosed: LucideIcon, GitPullRequestCreate: LucideIcon, GitPullRequestCreateArrow: LucideIcon;
  export const GitPullRequestDraft: LucideIcon, Github: LucideIcon, Gitlab: LucideIcon, GlassWater: LucideIcon, Glasses: LucideIcon, Globe: LucideIcon, GlobeLock: LucideIcon, Goal: LucideIcon;
  export const Grab: LucideIcon, GraduationCap: LucideIcon, Grape: LucideIcon, Grid2x2: LucideIcon, Grid2x2Check: LucideIcon, Grid2x2Plus: LucideIcon, Grid2x2X: LucideIcon, Grid3x3: LucideIcon;
  export const Grip: LucideIcon, GripHorizontal: LucideIcon, GripVertical: LucideIcon, Group: LucideIcon, Guitar: LucideIcon, Ham: LucideIcon, Hammer: LucideIcon, Hand: LucideIcon;
  export const HandCoins: LucideIcon, HandHeart: LucideIcon, HandHelping: LucideIcon, HandMetal: LucideIcon, HandPlatter: LucideIcon, Handshake: LucideIcon, HardDrive: LucideIcon, HardDriveDownload: LucideIcon;
  export const HardDriveUpload: LucideIcon, HardHat: LucideIcon, Hash: LucideIcon, Haze: LucideIcon, HdmiPort: LucideIcon, Heading: LucideIcon, Heading1: LucideIcon, Heading2: LucideIcon;
  export const Heading3: LucideIcon, Heading4: LucideIcon, Heading5: LucideIcon, Heading6: LucideIcon, HeadphoneOff: LucideIcon, Headphones: LucideIcon, Headset: LucideIcon, Heart: LucideIcon;
  export const HeartCrack: LucideIcon, HeartHandshake: LucideIcon, HeartOff: LucideIcon, HeartPulse: LucideIcon, Heater: LucideIcon, Hexagon: LucideIcon, Highlighter: LucideIcon, History: LucideIcon;
  export const Hop: LucideIcon, HopOff: LucideIcon, Hospital: LucideIcon, Hotel: LucideIcon, Hourglass: LucideIcon, House: LucideIcon, HousePlug: LucideIcon, HousePlus: LucideIcon;
  export const IceCreamBowl: LucideIcon, IceCreamCone: LucideIcon, Icon: LucideIcon, IdCard: LucideIcon, Image: LucideIcon, ImageDown: LucideIcon, ImageMinus: LucideIcon, ImageOff: LucideIcon;
  export const ImagePlay: LucideIcon, ImagePlus: LucideIcon, ImageUp: LucideIcon, ImageUpscale: LucideIcon, Images: LucideIcon, Import: LucideIcon, Inbox: LucideIcon, IndentDecrease: LucideIcon;
  export const IndentIncrease: LucideIcon, IndianRupee: LucideIcon, Infinity: LucideIcon, Info: LucideIcon, InspectionPanel: LucideIcon, Instagram: LucideIcon, Italic: LucideIcon, IterationCcw: LucideIcon;
  export const IterationCw: LucideIcon, JapaneseYen: LucideIcon, Joystick: LucideIcon, Kanban: LucideIcon, Key: LucideIcon, KeyRound: LucideIcon, KeySquare: LucideIcon, Keyboard: LucideIcon;
  export const KeyboardMusic: LucideIcon, KeyboardOff: LucideIcon, Lamp: LucideIcon, LampCeiling: LucideIcon, LampDesk: LucideIcon, LampFloor: LucideIcon, LampWallDown: LucideIcon, LampWallUp: LucideIcon;
  export const LandPlot: LucideIcon, Landmark: LucideIcon, Languages: LucideIcon, Laptop: LucideIcon, LaptopMinimal: LucideIcon, LaptopMinimalCheck: LucideIcon, Lasso: LucideIcon, LassoSelect: LucideIcon;
  export const Laugh: LucideIcon, Layers: LucideIcon, Layers2: LucideIcon, LayoutDashboard: LucideIcon, LayoutGrid: LucideIcon, LayoutList: LucideIcon, LayoutPanelLeft: LucideIcon, LayoutPanelTop: LucideIcon;
  export const LayoutTemplate: LucideIcon, Leaf: LucideIcon, LeafyGreen: LucideIcon, Lectern: LucideIcon, LetterText: LucideIcon, Library: LucideIcon, LibraryBig: LucideIcon, LifeBuoy: LucideIcon;
  export const Ligature: LucideIcon, Lightbulb: LucideIcon, LightbulbOff: LucideIcon, Link: LucideIcon, Link2: LucideIcon, Link2Off: LucideIcon, Linkedin: LucideIcon, List: LucideIcon;
  export const ListCheck: LucideIcon, ListChecks: LucideIcon, ListCollapse: LucideIcon, ListEnd: LucideIcon, ListFilter: LucideIcon, ListFilterPlus: LucideIcon, ListMinus: LucideIcon, ListMusic: LucideIcon;
  export const ListOrdered: LucideIcon, ListPlus: LucideIcon, ListRestart: LucideIcon, ListStart: LucideIcon, ListTodo: LucideIcon, ListTree: LucideIcon, ListVideo: LucideIcon, ListX: LucideIcon;
  export const Loader: LucideIcon, LoaderCircle: LucideIcon, LoaderPinwheel: LucideIcon, Locate: LucideIcon, LocateFixed: LucideIcon, LocateOff: LucideIcon, Lock: LucideIcon, LockKeyhole: LucideIcon;
  export const LockKeyholeOpen: LucideIcon, LockOpen: LucideIcon, LogIn: LucideIcon, LogOut: LucideIcon, Logs: LucideIcon, Lollipop: LucideIcon, Luggage: LucideIcon, Magnet: LucideIcon;
  export const Mail: LucideIcon, MailCheck: LucideIcon, MailMinus: LucideIcon, MailOpen: LucideIcon, MailPlus: LucideIcon, MailQuestion: LucideIcon, MailSearch: LucideIcon, MailWarning: LucideIcon;
  export const MailX: LucideIcon, Mailbox: LucideIcon, Mails: LucideIcon, Map: LucideIcon, MapPin: LucideIcon, MapPinCheck: LucideIcon, MapPinCheckInside: LucideIcon, MapPinHouse: LucideIcon;
  export const MapPinMinus: LucideIcon, MapPinMinusInside: LucideIcon, MapPinOff: LucideIcon, MapPinPlus: LucideIcon, MapPinPlusInside: LucideIcon, MapPinX: LucideIcon, MapPinXInside: LucideIcon, MapPinned: LucideIcon;
  export const Martini: LucideIcon, Maximize: LucideIcon, Maximize2: LucideIcon, Medal: LucideIcon, Megaphone: LucideIcon, MegaphoneOff: LucideIcon, Meh: LucideIcon, MemoryStick: LucideIcon;
  export const Menu: LucideIcon, Merge: LucideIcon, MessageCircle: LucideIcon, MessageCircleCode: LucideIcon, MessageCircleDashed: LucideIcon, MessageCircleHeart: LucideIcon, MessageCircleMore: LucideIcon, MessageCircleOff: LucideIcon;
  export const MessageCirclePlus: LucideIcon, MessageCircleQuestion: LucideIcon, MessageCircleReply: LucideIcon, MessageCircleWarning: LucideIcon, MessageCircleX: LucideIcon, MessageSquare: LucideIcon, MessageSquareCode: LucideIcon, MessageSquareDashed: LucideIcon;
  export const MessageSquareDiff: LucideIcon, MessageSquareDot: LucideIcon, MessageSquareHeart: LucideIcon, MessageSquareLock: LucideIcon, MessageSquareMore: LucideIcon, MessageSquareOff: LucideIcon, MessageSquarePlus: LucideIcon, MessageSquareQuote: LucideIcon;
  export const MessageSquareReply: LucideIcon, MessageSquareShare: LucideIcon, MessageSquareText: LucideIcon, MessageSquareWarning: LucideIcon, MessageSquareX: LucideIcon, MessagesSquare: LucideIcon, Mic: LucideIcon, MicOff: LucideIcon;
  export const MicVocal: LucideIcon, Microchip: LucideIcon, Microscope: LucideIcon, Microwave: LucideIcon, Milestone: LucideIcon, Milk: LucideIcon, MilkOff: LucideIcon, Minimize: LucideIcon;
  export const Minimize2: LucideIcon, Minus: LucideIcon, Monitor: LucideIcon, MonitorCheck: LucideIcon, MonitorCog: LucideIcon, MonitorDot: LucideIcon, MonitorDown: LucideIcon, MonitorOff: LucideIcon;
  export const MonitorPause: LucideIcon, MonitorPlay: LucideIcon, MonitorSmartphone: LucideIcon, MonitorSpeaker: LucideIcon, MonitorStop: LucideIcon, MonitorUp: LucideIcon, MonitorX: LucideIcon, Moon: LucideIcon;
  export const MoonStar: LucideIcon, Mountain: LucideIcon, MountainSnow: LucideIcon, Mouse: LucideIcon, MouseOff: LucideIcon, MousePointer: LucideIcon, MousePointer2: LucideIcon, MousePointerBan: LucideIcon;
  export const MousePointerClick: LucideIcon, Move: LucideIcon, Move3d: LucideIcon, MoveDiagonal: LucideIcon, MoveDiagonal2: LucideIcon, MoveDown: LucideIcon, MoveDownLeft: LucideIcon, MoveDownRight: LucideIcon;
  export const MoveHorizontal: LucideIcon, MoveLeft: LucideIcon, MoveRight: LucideIcon, MoveUp: LucideIcon, MoveUpLeft: LucideIcon, MoveUpRight: LucideIcon, MoveVertical: LucideIcon, Music: LucideIcon;
  export const Music2: LucideIcon, Music3: LucideIcon, Music4: LucideIcon, Navigation: LucideIcon, Navigation2: LucideIcon, Navigation2Off: LucideIcon, NavigationOff: LucideIcon, Network: LucideIcon;
  export const Newspaper: LucideIcon, Nfc: LucideIcon, Notebook: LucideIcon, NotebookPen: LucideIcon, NotebookTabs: LucideIcon, NotebookText: LucideIcon, NotepadText: LucideIcon, NotepadTextDashed: LucideIcon;
  export const Nut: LucideIcon, NutOff: LucideIcon, Octagon: LucideIcon, OctagonAlert: LucideIcon, OctagonMinus: LucideIcon, OctagonPause: LucideIcon, OctagonX: LucideIcon, Omega: LucideIcon;
  export const Option: LucideIcon, Orbit: LucideIcon, Origami: LucideIcon, Package: LucideIcon, Package2: LucideIcon, PackageCheck: LucideIcon, PackageMinus: LucideIcon, PackageOpen: LucideIcon;
  export const PackagePlus: LucideIcon, PackageSearch: LucideIcon, PackageX: LucideIcon, PaintBucket: LucideIcon, PaintRoller: LucideIcon, Paintbrush: LucideIcon, PaintbrushVertical: LucideIcon, Palette: LucideIcon;
  export const PanelBottom: LucideIcon, PanelBottomClose: LucideIcon, PanelBottomDashed: LucideIcon, PanelBottomOpen: LucideIcon, PanelLeft: LucideIcon, PanelLeftClose: LucideIcon, PanelLeftDashed: LucideIcon, PanelLeftOpen: LucideIcon;
  export const PanelRight: LucideIcon, PanelRightClose: LucideIcon, PanelRightDashed: LucideIcon, PanelRightOpen: LucideIcon, PanelTop: LucideIcon, PanelTopClose: LucideIcon, PanelTopDashed: LucideIcon, PanelTopOpen: LucideIcon;
  export const PanelsLeftBottom: LucideIcon, PanelsRightBottom: LucideIcon, PanelsTopLeft: LucideIcon, Paperclip: LucideIcon, Parentheses: LucideIcon, ParkingMeter: LucideIcon, PartyPopper: LucideIcon, Pause: LucideIcon;
  export const PawPrint: LucideIcon, PcCase: LucideIcon, Pen: LucideIcon, PenLine: LucideIcon, PenOff: LucideIcon, PenTool: LucideIcon, Pencil: LucideIcon, PencilLine: LucideIcon;
  export const PencilOff: LucideIcon, PencilRuler: LucideIcon, Pentagon: LucideIcon, Percent: LucideIcon, PersonStanding: LucideIcon, PhilippinePeso: LucideIcon, Phone: LucideIcon, PhoneCall: LucideIcon;
  export const PhoneForwarded: LucideIcon, PhoneIncoming: LucideIcon, PhoneMissed: LucideIcon, PhoneOff: LucideIcon, PhoneOutgoing: LucideIcon, Pi: LucideIcon, Piano: LucideIcon, Pickaxe: LucideIcon;
  export const PictureInPicture: LucideIcon, PictureInPicture2: LucideIcon, PiggyBank: LucideIcon, Pilcrow: LucideIcon, PilcrowLeft: LucideIcon, PilcrowRight: LucideIcon, Pill: LucideIcon, PillBottle: LucideIcon;
  export const Pin: LucideIcon, PinOff: LucideIcon, Pipette: LucideIcon, Pizza: LucideIcon, Plane: LucideIcon, PlaneLanding: LucideIcon, PlaneTakeoff: LucideIcon, Play: LucideIcon;
  export const Plug: LucideIcon, Plug2: LucideIcon, PlugZap: LucideIcon, Plus: LucideIcon, Pocket: LucideIcon, PocketKnife: LucideIcon, Podcast: LucideIcon, Pointer: LucideIcon;
  export const PointerOff: LucideIcon, Popcorn: LucideIcon, Popsicle: LucideIcon, PoundSterling: LucideIcon, Power: LucideIcon, PowerOff: LucideIcon, Presentation: LucideIcon, Printer: LucideIcon;
  export const PrinterCheck: LucideIcon, Projector: LucideIcon, Proportions: LucideIcon, Puzzle: LucideIcon, Pyramid: LucideIcon, QrCode: LucideIcon, Quote: LucideIcon, Rabbit: LucideIcon;
  export const Radar: LucideIcon, Radiation: LucideIcon, Radical: LucideIcon, Radio: LucideIcon, RadioReceiver: LucideIcon, RadioTower: LucideIcon, Radius: LucideIcon, RailSymbol: LucideIcon;
  export const Rainbow: LucideIcon, Rat: LucideIcon, Ratio: LucideIcon, Receipt: LucideIcon, ReceiptCent: LucideIcon, ReceiptEuro: LucideIcon, ReceiptIndianRupee: LucideIcon, ReceiptJapaneseYen: LucideIcon;
  export const ReceiptPoundSterling: LucideIcon, ReceiptRussianRuble: LucideIcon, ReceiptSwissFranc: LucideIcon, ReceiptText: LucideIcon, RectangleEllipsis: LucideIcon, RectangleHorizontal: LucideIcon, RectangleVertical: LucideIcon, Recycle: LucideIcon;
  export const Redo: LucideIcon, Redo2: LucideIcon, RedoDot: LucideIcon, RefreshCcw: LucideIcon, RefreshCcwDot: LucideIcon, RefreshCw: LucideIcon, RefreshCwOff: LucideIcon, Refrigerator: LucideIcon;
  export const Regex: LucideIcon, RemoveFormatting: LucideIcon, Repeat: LucideIcon, Repeat1: LucideIcon, Repeat2: LucideIcon, Replace: LucideIcon, ReplaceAll: LucideIcon, Reply: LucideIcon;
  export const ReplyAll: LucideIcon, Rewind: LucideIcon, Ribbon: LucideIcon, Rocket: LucideIcon, RockingChair: LucideIcon, RollerCoaster: LucideIcon, Rotate3d: LucideIcon, RotateCcw: LucideIcon;
  export const RotateCcwSquare: LucideIcon, RotateCw: LucideIcon, RotateCwSquare: LucideIcon, Route: LucideIcon, RouteOff: LucideIcon, Router: LucideIcon, Rows2: LucideIcon, Rows3: LucideIcon;
  export const Rows4: LucideIcon, Rss: LucideIcon, Ruler: LucideIcon, RussianRuble: LucideIcon, Sailboat: LucideIcon, Salad: LucideIcon, Sandwich: LucideIcon, Satellite: LucideIcon;
  export const SatelliteDish: LucideIcon, Save: LucideIcon, SaveAll: LucideIcon, SaveOff: LucideIcon, Scale: LucideIcon, Scale3d: LucideIcon, Scaling: LucideIcon, Scan: LucideIcon;
  export const ScanBarcode: LucideIcon, ScanEye: LucideIcon, ScanFace: LucideIcon, ScanHeart: LucideIcon, ScanLine: LucideIcon, ScanQrCode: LucideIcon, ScanSearch: LucideIcon, ScanText: LucideIcon;
  export const School: LucideIcon, Scissors: LucideIcon, ScissorsLineDashed: LucideIcon, ScreenShare: LucideIcon, ScreenShareOff: LucideIcon, Scroll: LucideIcon, ScrollText: LucideIcon, Search: LucideIcon;
  export const SearchCheck: LucideIcon, SearchCode: LucideIcon, SearchSlash: LucideIcon, SearchX: LucideIcon, Section: LucideIcon, Send: LucideIcon, SendHorizontal: LucideIcon, SendToBack: LucideIcon;
  export const SeparatorHorizontal: LucideIcon, SeparatorVertical: LucideIcon, Server: LucideIcon, ServerCog: LucideIcon, ServerCrash: LucideIcon, ServerOff: LucideIcon, Settings: LucideIcon, Settings2: LucideIcon;
  export const Shapes: LucideIcon, Share: LucideIcon, Share2: LucideIcon, Sheet: LucideIcon, Shell: LucideIcon, Shield: LucideIcon, ShieldAlert: LucideIcon, ShieldBan: LucideIcon;
  export const ShieldCheck: LucideIcon, ShieldEllipsis: LucideIcon, ShieldHalf: LucideIcon, ShieldMinus: LucideIcon, ShieldOff: LucideIcon, ShieldPlus: LucideIcon, ShieldQuestion: LucideIcon, ShieldX: LucideIcon;
  export const Ship: LucideIcon, ShipWheel: LucideIcon, Shirt: LucideIcon, ShoppingBag: LucideIcon, ShoppingBasket: LucideIcon, ShoppingCart: LucideIcon, Shovel: LucideIcon, ShowerHead: LucideIcon;
  export const Shrink: LucideIcon, Shrub: LucideIcon, Shuffle: LucideIcon, Sigma: LucideIcon, Signal: LucideIcon, SignalHigh: LucideIcon, SignalLow: LucideIcon, SignalMedium: LucideIcon;
  export const SignalZero: LucideIcon, Signature: LucideIcon, Signpost: LucideIcon, SignpostBig: LucideIcon, Siren: LucideIcon, SkipBack: LucideIcon, SkipForward: LucideIcon, Skull: LucideIcon;
  export const Slack: LucideIcon, Slash: LucideIcon, Slice: LucideIcon, SlidersHorizontal: LucideIcon, SlidersVertical: LucideIcon, Smartphone: LucideIcon, SmartphoneCharging: LucideIcon, SmartphoneNfc: LucideIcon;
  export const Smile: LucideIcon, SmilePlus: LucideIcon, Snail: LucideIcon, Snowflake: LucideIcon, Sofa: LucideIcon, Soup: LucideIcon, Space: LucideIcon, Spade: LucideIcon;
  export const Sparkle: LucideIcon, Sparkles: LucideIcon, Speaker: LucideIcon, Speech: LucideIcon, SpellCheck: LucideIcon, SpellCheck2: LucideIcon, Spline: LucideIcon, Split: LucideIcon;
  export const SprayCan: LucideIcon, Sprout: LucideIcon, Square: LucideIcon, SquareActivity: LucideIcon, SquareArrowDown: LucideIcon, SquareArrowDownLeft: LucideIcon, SquareArrowDownRight: LucideIcon, SquareArrowLeft: LucideIcon;
  export const SquareArrowOutDownLeft: LucideIcon, SquareArrowOutDownRight: LucideIcon, SquareArrowOutUpLeft: LucideIcon, SquareArrowOutUpRight: LucideIcon, SquareArrowRight: LucideIcon, SquareArrowUp: LucideIcon, SquareArrowUpLeft: LucideIcon, SquareArrowUpRight: LucideIcon;
  export const SquareAsterisk: LucideIcon, SquareBottomDashedScissors: LucideIcon, SquareChartGantt: LucideIcon, SquareCheck: LucideIcon, SquareCheckBig: LucideIcon, SquareChevronDown: LucideIcon, SquareChevronLeft: LucideIcon, SquareChevronRight: LucideIcon;
  export const SquareChevronUp: LucideIcon, SquareCode: LucideIcon, SquareDashed: LucideIcon, SquareDashedBottom: LucideIcon, SquareDashedBottomCode: LucideIcon, SquareDashedKanban: LucideIcon, SquareDashedMousePointer: LucideIcon, SquareDivide: LucideIcon;
  export const SquareDot: LucideIcon, SquareEqual: LucideIcon, SquareFunction: LucideIcon, SquareKanban: LucideIcon, SquareLibrary: LucideIcon, SquareM: LucideIcon, SquareMenu: LucideIcon, SquareMinus: LucideIcon;
  export const SquareMousePointer: LucideIcon, SquareParking: LucideIcon, SquareParkingOff: LucideIcon, SquarePen: LucideIcon, SquarePercent: LucideIcon, SquarePi: LucideIcon, SquarePilcrow: LucideIcon, SquarePlay: LucideIcon;
  export const SquarePlus: LucideIcon, SquarePower: LucideIcon, SquareRadical: LucideIcon, SquareScissors: LucideIcon, SquareSigma: LucideIcon, SquareSlash: LucideIcon, SquareSplitHorizontal: LucideIcon, SquareSplitVertical: LucideIcon;
  export const SquareSquare: LucideIcon, SquareStack: LucideIcon, SquareTerminal: LucideIcon, SquareUser: LucideIcon, SquareUserRound: LucideIcon, SquareX: LucideIcon, Squircle: LucideIcon, Squirrel: LucideIcon;
  export const Stamp: LucideIcon, Star: LucideIcon, StarHalf: LucideIcon, StarOff: LucideIcon, StepBack: LucideIcon, StepForward: LucideIcon, Stethoscope: LucideIcon, Sticker: LucideIcon;
  export const StickyNote: LucideIcon, Store: LucideIcon, StretchHorizontal: LucideIcon, StretchVertical: LucideIcon, Strikethrough: LucideIcon, Subscript: LucideIcon, Sun: LucideIcon, SunDim: LucideIcon;
  export const SunMedium: LucideIcon, SunMoon: LucideIcon, SunSnow: LucideIcon, Sunrise: LucideIcon, Sunset: LucideIcon, Superscript: LucideIcon, SwatchBook: LucideIcon, SwissFranc: LucideIcon;
  export const SwitchCamera: LucideIcon, Sword: LucideIcon, Swords: LucideIcon, Syringe: LucideIcon, Table: LucideIcon, Table2: LucideIcon, TableCellsMerge: LucideIcon, TableCellsSplit: LucideIcon;
  export const TableColumnsSplit: LucideIcon, TableOfContents: LucideIcon, TableProperties: LucideIcon, TableRowsSplit: LucideIcon, Tablet: LucideIcon, TabletSmartphone: LucideIcon, Tablets: LucideIcon, Tag: LucideIcon;
  export const Tags: LucideIcon, Tally1: LucideIcon, Tally2: LucideIcon, Tally3: LucideIcon, Tally4: LucideIcon, Tally5: LucideIcon, Tangent: LucideIcon, Target: LucideIcon;
  export const Telescope: LucideIcon, Tent: LucideIcon, TentTree: LucideIcon, Terminal: LucideIcon, TestTube: LucideIcon, TestTubeDiagonal: LucideIcon, TestTubes: LucideIcon, Text: LucideIcon;
  export const TextCursor: LucideIcon, TextCursorInput: LucideIcon, TextQuote: LucideIcon, TextSearch: LucideIcon, TextSelect: LucideIcon, Theater: LucideIcon, Thermometer: LucideIcon, ThermometerSnowflake: LucideIcon;
  export const ThermometerSun: LucideIcon, ThumbsDown: LucideIcon, ThumbsUp: LucideIcon, Ticket: LucideIcon, TicketCheck: LucideIcon, TicketMinus: LucideIcon, TicketPercent: LucideIcon, TicketPlus: LucideIcon;
  export const TicketSlash: LucideIcon, TicketX: LucideIcon, Tickets: LucideIcon, TicketsPlane: LucideIcon, Timer: LucideIcon, TimerOff: LucideIcon, TimerReset: LucideIcon, ToggleLeft: LucideIcon;
  export const ToggleRight: LucideIcon, Toilet: LucideIcon, Tornado: LucideIcon, Torus: LucideIcon, Touchpad: LucideIcon, TouchpadOff: LucideIcon, TowerControl: LucideIcon, ToyBrick: LucideIcon;
  export const Tractor: LucideIcon, TrafficCone: LucideIcon, TrainFront: LucideIcon, TrainFrontTunnel: LucideIcon, TrainTrack: LucideIcon, TramFront: LucideIcon, Trash: LucideIcon, Trash2: LucideIcon;
  export const TreeDeciduous: LucideIcon, TreePalm: LucideIcon, TreePine: LucideIcon, Trees: LucideIcon, Trello: LucideIcon, TrendingDown: LucideIcon, TrendingUp: LucideIcon, TrendingUpDown: LucideIcon;
  export const Triangle: LucideIcon, TriangleAlert: LucideIcon, TriangleRight: LucideIcon, Trophy: LucideIcon, Truck: LucideIcon, Turtle: LucideIcon, Tv: LucideIcon, TvMinimal: LucideIcon;
  export const TvMinimalPlay: LucideIcon, Twitch: LucideIcon, Twitter: LucideIcon, Type: LucideIcon, TypeOutline: LucideIcon, Umbrella: LucideIcon, UmbrellaOff: LucideIcon, Underline: LucideIcon;
  export const Undo: LucideIcon, Undo2: LucideIcon, UndoDot: LucideIcon, UnfoldHorizontal: LucideIcon, UnfoldVertical: LucideIcon, Ungroup: LucideIcon, University: LucideIcon, Unlink: LucideIcon;
  export const Unlink2: LucideIcon, Unplug: LucideIcon, Upload: LucideIcon, Usb: LucideIcon, User: LucideIcon, UserCheck: LucideIcon, UserCog: LucideIcon, UserMinus: LucideIcon;
  export const UserPen: LucideIcon, UserPlus: LucideIcon, UserRound: LucideIcon, UserRoundCheck: LucideIcon, UserRoundCog: LucideIcon, UserRoundMinus: LucideIcon, UserRoundPen: LucideIcon, UserRoundPlus: LucideIcon;
  export const UserRoundSearch: LucideIcon, UserRoundX: LucideIcon, UserSearch: LucideIcon, UserX: LucideIcon, Users: LucideIcon, UsersRound: LucideIcon, Utensils: LucideIcon, UtensilsCrossed: LucideIcon;
  export const UtilityPole: LucideIcon, Variable: LucideIcon, Vault: LucideIcon, Vegan: LucideIcon, VenetianMask: LucideIcon, Vibrate: LucideIcon, VibrateOff: LucideIcon, Video: LucideIcon;
  export const VideoOff: LucideIcon, Videotape: LucideIcon, View: LucideIcon, Voicemail: LucideIcon, Volleyball: LucideIcon, Volume: LucideIcon, Volume1: LucideIcon, Volume2: LucideIcon;
  export const VolumeOff: LucideIcon, VolumeX: LucideIcon, Vote: LucideIcon, Wallet: LucideIcon, WalletCards: LucideIcon, WalletMinimal: LucideIcon, Wallpaper: LucideIcon, Wand: LucideIcon;
  export const WandSparkles: LucideIcon, Warehouse: LucideIcon, WashingMachine: LucideIcon, Watch: LucideIcon, Waves: LucideIcon, WavesLadder: LucideIcon, Waypoints: LucideIcon, Webcam: LucideIcon;
  export const Webhook: LucideIcon, WebhookOff: LucideIcon, Weight: LucideIcon, Wheat: LucideIcon, WheatOff: LucideIcon, WholeWord: LucideIcon, Wifi: LucideIcon, WifiHigh: LucideIcon;
  export const WifiLow: LucideIcon, WifiOff: LucideIcon, WifiZero: LucideIcon, Wind: LucideIcon, WindArrowDown: LucideIcon, Wine: LucideIcon, WineOff: LucideIcon, Workflow: LucideIcon;
  export const Worm: LucideIcon, WrapText: LucideIcon, Wrench: LucideIcon, X: LucideIcon, Youtube: LucideIcon, Zap: LucideIcon, ZapOff: LucideIcon, ZoomIn: LucideIcon;
  export const ZoomOut: LucideIcon;
}

declare module "motion/react" {
  export const motion: Record<string, import("react").ComponentType<Record<string, unknown>>>;
  export const AnimatePresence: import("react").ComponentType<{
    children?: import("react").ReactNode;
    mode?: "sync" | "wait" | "popLayout";
    initial?: boolean;
  }>;
  export const MotionConfig: import("react").ComponentType<{
    children?: import("react").ReactNode;
    reducedMotion?: "user" | "always" | "never";
    transition?: Record<string, unknown>;
  }>;
}

declare module "framer-motion" {
  export * from "motion/react";
}
