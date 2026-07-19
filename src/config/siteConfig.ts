/**
 * ─────────────────────────────────────────────────────────────────────────
 *  OWNER TODO — every placeholder for the whole site lives in this file.
 *  Search for "[" to find what still needs filling in.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  /** Google Drive share link for the OverSee APK (anyone-with-link) */
  driveApkUrl: 'https://drive.google.com/file/d/1swehZ6y_iH85ONg6G1hGcE7NViUqD-bJ/view?usp=sharing',

  research: {
    /** IEEE short paper — final, hosted locally */
    ieeePaperPdf: '/assets/oversee-ieee-paper.pdf',
    /** Student Research Colloquium 2026 poster */
    posterImage: '/assets/thesis-poster.png',
    /** TODO: link to the full thesis paper when it's finalized — placeholder until then */
    fullPaperUrl: '[PAPER_URL]',
    /** Structured authorship for machine-generated citations — see src/lib/citations.ts */
    citation: {
      authors: [
        { given: 'Shikkari Jerard', middle: 'I.', family: 'Ipil' },
        { given: 'Kyle Azriel', middle: 'P.', family: 'Aganinta' },
        { given: 'Bea Margaret', middle: 'B.', family: 'Ganotisi' },
        { given: 'John Benedict', middle: 'F.', family: 'Tuyay' },
      ],
      titleSentenceCase:
        "Detection and scoring of inappropriate language in children's Android devices using Levenshtein algorithm",
      year: 2026,
      institution: 'FEU Institute of Technology',
      location: 'Manila, Philippines',
      type: 'B.S. thesis',
      bibKey: 'ipil2026oversee',
    },
  },

  /** OverSee APK facts — size measured from the 108,136,654-byte build */
  apkRequirements: {
    android: 'Android 11+',
    size: '103 MB',
    version: '1.0',
  },

  /** Verified thesis facts — do not change without checking the paper */
  stats: {
    accuracy: 98.75,       // overall detection-pipeline accuracy (%)
    obfuscated: 95.56,     // combined extraction accuracy across 180 obfuscated test cases (paper: 95.56%)
    evalLow: 4.53,         // weighted-mean evaluation range …
    evalHigh: 4.87,        // … "Strongly Agree"
    ocrBaseline: 100,      // baseline OCR character recognition (%)
  },

  /** Verified problem-space statistics — cited from external sources */
  problemStats: {
    fbAccounts: {
      value: '73.2%',
      text: 'of Filipino children aged 9–11 already have their own Facebook account',
      source: 'UNICEF Philippines, 2021',
    },
    onlineRisks: {
      value: '70%',
      prefix: 'nearly',
      text: 'of Filipino minors aged 9–17 have encountered online risks — harmful language included',
      source: 'Disrupting Harm · UNICEF/ECPAT, 2023',
    },
  },

  /** Verified evaluation respondents — paper: 45 total (15 IT professionals, 30 guardians) */
  evaluation: {
    respondents: 45,
    itProfessionals: 15,
    guardians: 30,
  },

  /** Verified ISO/IEC 25010 performance metrics — all eight characteristics PASSED */
  iso: {
    cpu: '36.6%',       // average CPU usage on child's device
    ram: '179 MB',      // average RAM usage
    battery: '8.09%/hr', // battery drain per hour
  },

  thesisTitle:
    "Detection and Scoring of Inappropriate Language in Children's Android Devices Using Levenshtein Algorithm",

  team: [
    {
      name: 'Shikkari Jerard I. Ipil',
      role: 'Project Manager & Back-End Developer',
    },
    { name: 'Kyle Azriel P. Aganinta', role: 'Documentation & Research' },
    {
      name: 'Bea Margaret B. Ganotisi',
      role: 'Front-End & Database Developer',
    },
    {
      name: 'John Benedict F. Tuyay',
      role: 'Documentation & Quality Assurance',
    },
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
    demoPoster: '/assets/demo-poster.jpg',
  },

  /** Unlisted YouTube upload of the thesis demo walkthrough */
  demoYoutubeId: 'J_BNlS_gKp8',
} as const
