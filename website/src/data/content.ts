import {
  Activity,
  AudioLines,
  BadgeCheck,
  Download,
  FolderSearch,
  Headphones,
  Layers3,
  Lock,
  MonitorDown,
  Sparkles,
  WandSparkles,
  Waves,
} from 'lucide-react';

export const downloadLinks = {
  windows: 'https://github.com/UsmanovMahmudkhan/glasswave/releases/download/v0.1.0/product-windows-setup.exe',
  macos: 'https://github.com/UsmanovMahmudkhan/glasswave/releases/download/v0.1.0/product-macos-arm64.dmg',
};

export const downloadNotes = {
  windows: 'Unsigned preview build. If SmartScreen appears, choose More info -> Run anyway.',
  macos: 'Unsigned preview build. If macOS blocks launch, right-click GlassWave and choose Open.',
};

export const navItems = [
  { label: 'Story', href: '#story' },
  { label: 'Features', href: '#features' },
  { label: 'Flow', href: '#how-it-works' },
  { label: 'Preview', href: '#preview' },
  { label: 'FAQ', href: '#faq' },
];

export const storyBeats = [
  {
    title: 'Your library deserves more than another list.',
    body: 'Most desktop players flatten years of collecting into file rows, faded album art, and menus that never learned how you listen.',
    stat: '01',
  },
  {
    title: 'GlassWave turns local music into a living room.',
    body: 'It scans your folders, keeps playback private, and wraps every session in responsive visual rooms built around mood, focus, and memory.',
    stat: '02',
  },
  {
    title: 'The result feels quiet, cinematic, and fully yours.',
    body: 'No cloud lock-in. No account wall. Just a refined desktop companion that makes your collection feel newly alive.',
    stat: '03',
  },
];

export const features = [
  {
    title: 'Private by default',
    body: 'Playback, scanning, and mood organization stay on your machine. Your listening history is not shipped elsewhere.',
    icon: Lock,
  },
  {
    title: 'Atmospheric playback',
    body: 'Animated rooms, ambient layers, and album-led color systems make each session feel intentional without distracting from the music.',
    icon: Waves,
  },
  {
    title: 'Library intelligence',
    body: 'Fast scanning, metadata parsing, lyric support, and playlist views keep large local collections easy to navigate.',
    icon: FolderSearch,
  },
  {
    title: 'Desktop polish',
    body: 'Built for Windows and macOS with native installer downloads, keyboard-friendly controls, and a focused desktop layout.',
    icon: MonitorDown,
  },
];

export const steps = [
  {
    title: 'Point GlassWave at your music',
    body: 'Choose your local folders once. The scanner organizes albums, artists, lyrics, and file metadata into a clean library.',
    icon: FolderSearch,
  },
  {
    title: 'Choose the room for the moment',
    body: 'Start from library, focus, lyrics, or mood rooms. Every surface is tuned for browsing, playback, and staying in flow.',
    icon: Layers3,
  },
  {
    title: 'Press play and let the interface breathe',
    body: 'The player reacts with subtle motion, color, and audio-aware visual energy while keeping controls close at hand.',
    icon: AudioLines,
  },
];

export const previewStats = [
  { label: 'Local-first library', value: '100%' },
  { label: 'Cross-platform installers', value: '2' },
  { label: 'Ambient rooms', value: '8+' },
];

export const soundfieldCards = [
  {
    title: 'Mood Rooms',
    body: 'Aurora, Focus, Lyrics, and Library views shift the interface around the way you want to listen.',
    value: '08',
    icon: Waves,
  },
  {
    title: 'Live Visual Energy',
    body: 'Playback surfaces pulse with restrained motion, spectrum lines, and room lighting instead of noisy gimmicks.',
    value: '64',
    icon: Activity,
  },
  {
    title: 'Lyrics in Context',
    body: 'Keep the words close without losing the atmosphere of the room or the shape of the current track.',
    value: 'LRC',
    icon: AudioLines,
  },
  {
    title: 'Fast Local Scan',
    body: 'Point the app at your collection and let GlassWave resolve albums, metadata, playlists, and files.',
    value: 'SSD',
    icon: FolderSearch,
  },
];

export const faqs = [
  {
    question: 'Where do the download buttons point?',
    answer:
      'The Windows and macOS buttons point to real installer assets hosted on the GlassWave v0.1.0 GitHub Release, so the website does not ship placeholder binaries.',
  },
  {
    question: 'Does GlassWave require an account?',
    answer:
      'No. The product story is local-first: your library scanning and playback experience are designed to run on your desktop without an account gate.',
  },
  {
    question: 'Can I deploy this landing page as a static site?',
    answer:
      'Yes. Build the Vite app and deploy the generated dist folder to any static host. Files in public/downloads are copied to the root downloads path.',
  },
  {
    question: 'Is the mobile menu functional?',
    answer:
      'Yes. Navigation items scroll to the correct sections, the mobile menu opens and closes, and download links remain available on small screens.',
  },
];

export const ambientIcons = [
  Sparkles,
  Headphones,
  Activity,
  WandSparkles,
  BadgeCheck,
  Download,
];
