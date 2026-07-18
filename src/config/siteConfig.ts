/**
 * ─────────────────────────────────────────────────────────────────────────
 *  OWNER TODO — every placeholder for the whole site lives in this file.
 *  Search for "[" to find what still needs filling in.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  /** TODO: paste the Google Drive APK share link */
  driveApkUrl: '[DRIVE_APK_URL]',

  /** TODO: fill in once the APK is finalized */
  apkRequirements: {
    android: 'Android 11+',
    size: '[APK_SIZE]',
    version: '[VERSION]',
  },

  /** Verified thesis facts — do not change without checking the paper */
  stats: {
    accuracy: 98.75, // overall detection-pipeline accuracy (%)
    obfuscated: 94, // extraction rate for obfuscated text ("over 94%")
    evalLow: 4.53, // weighted-mean evaluation range …
    evalHigh: 4.87, // … "Strongly Agree"
    ocrBaseline: 100, // baseline OCR character recognition (%)
  },

  thesisTitle:
    "Detection and Scoring of Inappropriate Language in Children's Android Devices Using Levenshtein Algorithm",

  team: [
    { name: 'Kyle Azriel P. Aganinta', role: '[ROLE]' },
    { name: 'Bea Margaret B. Ganotisi', role: '[ROLE]' },
    { name: 'Shikkari Jerard I. Ipil', role: '[ROLE]' },
    { name: 'John Benedict F. Tuyay', role: '[ROLE]' },
  ],

  adviser: 'Dr. Hazel San L. Patilano',
  institution: 'FEU Institute of Technology',
  program: 'B.S. Computer Science (Software Engineering) · 2026',

  /** Drop real files into /public/assets with these names (see the README there) */
  assets: {
    logo: '/assets/logo-oversee.png',
    screenDashboard: '/assets/screen-dashboard.png',
    screenFlagged: '/assets/screen-flagged.png',
    screenTrends: '/assets/screen-trends.png',
    screenFeed: '/assets/screen-feed.png',
    screenDetection: '/assets/screen-detection.png',
    demoVideo: '/assets/demo.mp4',
    demoPoster: '/assets/demo-poster.jpg',
  },
} as const
