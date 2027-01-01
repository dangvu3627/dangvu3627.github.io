/** Fields marked "bold" may wrap their key fact in **double asterisks**. */
export interface Profile {
  name: string;
  /** Hero, under the name: education left, current work right */
  facts: { label: string; value: string }[];
  status: string;
  about: string;
  email: string;
  github: string;
  linkedin: string;
  resume: string;
}

export interface Experience {
  role: string;
  org: string;
  dates: string;
  place: string;
  /** Optional 2:1 logo, root-relative to /public */
  image?: string;
  /** Bold */
  points: string[];
}

export interface Project {
  id: string;
  name: string;
  /** What it is, readable without the points */
  what: string;
  date: string;
  /** First link is the row's main link */
  links: { label: string; href: string }[];
  image: string;
  /** Bold */
  points: string[];
  /** Bold. The story behind it, in Sam's own words */
  note?: string;
  tags: string[];
  /** Large picture and heading */
  lead?: boolean;
  /** Muted looping demo in place of the picture; `image` is its poster */
  video?: { src: string; label: string };
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const profile: Profile = {
  name: 'Sam Vu',
  facts: [
    { label: 'Studying Computer Science at', value: 'University of Waterloo' },
    { label: 'Currently contributing to', value: 'WARG Embedded Flight Software Team' },
  ],
  status: 'Open to Summer 2027 co-op',
  about: 'An aspiring dreamer who wants to put things to the sky',
  email: 'dangvu3627@gmail.com',
  github: 'https://github.com/dangvu3627',
  linkedin: 'https://linkedin.com/in/sam-vu-waterloo/',
  resume: '/resume.pdf',
};

export const experience: Experience[] = [
  {
    role: 'Embedded Flight Software Developer',
    org: 'Waterloo Aerial Robotics Group (WARG)',
    dates: 'Sep 2026 – Present',
    place: 'Waterloo, ON',
    image: '/img/experience/warg.webp',
    points: [
      'Developing a **CAN blackbox logger** in C on **STM32** to record flight-system CAN traffic for debugging',
      'Wrote STM32 firmware reading an **MCP3004 ADC over SPI** and mapping each reading to a **PWM** output',
      'Coordinate asynchronously with the firmware team through Git feature branches and Confluence docs',
    ],
  },
  {
    role: 'Co-Lead, Sumobot Team',
    org: 'TDCH Robotics Club',
    dates: 'Sep 2025 – Nov 2025',
    place: 'Vaughan, ON',
    points: [
      'Co-led a 5-person team at the Ontario Tech University Sumobot competition, placing in the **top 16**',
      'Built a high-torque LEGO sumo robot with a **25:1 gear reduction** to out-push opponents',
    ],
  },
];

/** Shown as the last row under Experience. */
export const education: Experience = {
  role: 'Bachelor of Computer Science (Co-op)',
  org: 'University of Waterloo',
  dates: 'Sep 2026 – May 2031',
  place: 'Waterloo, ON',
  points: [
    // Drop "(intended)" once admission is confirmed, here and in `meta`.
    '**Digital Hardware Specialization** (intended)',
    "**President's Scholarship of Distinction** (2026)",
    'Lester B. Pearson International Scholarship Nominee (2025)',
  ],
};

export const projects: Project[] = [
  {
    id: 'chip8',
    name: 'CHIP-8 Emulator',
    what: 'A 1977 virtual machine rebuilt in C++20, running Pong and Tetris',
    date: 'Dec 2026',
    lead: true,
    links: [{ label: 'GitHub', href: 'https://github.com/dangvu3627/chip8-emu' }],
    image: '/img/projects/chip8.webp',
    video: {
      src: '/img/projects/chip8-demo.mp4',
      label: 'Screen recording of the CHIP-8 emulator running Pong and Tetris',
    },
    points: [
      '**34 opcodes** in a fetch-decode-execute loop, dispatched through function-pointer tables',
      'Passes **all six** Timendus quirk checks, after fixing carry-flag and memory-safety bugs',
      '**60 Hz** timers, input and display, decoupled from CPU speed',
    ],
    note: "**Hardest bug:** drawing sprites. In Pong, moving the paddle past the top edge made random dots appear until I got the clipping right. I started from Austin Morlan's guide, then guarded every memory read and write, checked ROM loading and got SDL2 audio working. I kept it modular in case I come back to it.",
    tags: ['C++', 'SDL2', 'CMake'],
  },
  {
    id: 'watcourses',
    name: 'WATcourses',
    what: 'A drag-and-drop degree planner for Waterloo CS students',
    date: 'Dec 2026',
    lead: true,
    links: [
      { label: 'Live app', href: 'https://dangvu3627.github.io/WATcourses/' },
      { label: 'GitHub', href: 'https://github.com/dangvu3627/WATcourses' },
    ],
    image: '/img/projects/watcourses.webp',
    points: [
      '**18 degree plans** and **404 courses** on a prerequisite graph',
      'Rejects any move that breaks prerequisite order',
      'Fully parses **99.5%** of requisites for courses in the plans',
    ],
    tags: ['TypeScript', 'React', 'Vitest', 'GitHub Actions'],
  },
  {
    id: 'quadcopter',
    name: 'Arduino Quadcopter',
    what: 'A drone build with its own 2.4\u00a0GHz controller',
    date: 'Nov 2025',
    lead: true,
    links: [{ label: 'GitHub', href: 'https://github.com/dangvu3627/Arduino-Drone' }],
    image: '/img/projects/drone.webp',
    // It never took off, so don't call it flight-tested.
    points: [
      'Arduino Nano with an **MPU6050 IMU**',
      '**6-channel** controller, and a receiver with a **1\u00a0s failsafe**',
      'Radio link and motors **tested on the ground**',
    ],
    note: "**What went wrong:** the sensor readings were too unstable for it to take off. Before that, the radio modules wouldn't pair until I changed their input voltage. That taught me to check the hardware first instead of working around it in code.",
    tags: ['C++', 'Arduino', 'nRF24L01', 'MPU6050', 'ESCs'],
  },
  {
    id: 'split',
    name: 'Split',
    what: 'A bill-splitting app that scans the receipt',
    date: 'Nov 2026',
    links: [{ label: 'GitHub', href: 'https://github.com/zzzeldris/Split' }],
    image: '/img/projects/split.webp',
    points: [
      'Built by a **2-person team** at a hackathon',
      'Idempotent PayPal Orders API requests **block duplicate charges**',
    ],
    tags: ['Node.js', 'Gemini API', 'PayPal API'],
  },
  {
    id: 'pyronac',
    name: 'Pyronac',
    what: 'A fire history map built from satellite data',
    date: 'Oct 2026',
    links: [
      { label: 'Live app', href: 'https://pyronac.andrewli.app' },
      { label: 'GitHub', href: 'https://github.com/andrewl746/pyronac' },
    ],
    image: '/img/projects/pyronac.webp',
    points: [
      'I built the frontend in a 6-person team, in **48 hours** at NASA Space Apps Challenge 2026',
      'The team cut monthly data error **from 78.5% to 9.2%**; I presented it to the judges',
    ],
    tags: ['React', 'TypeScript'],
  },
];

export const skills: SkillGroup[] = [
  { group: 'Languages', items: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript'] },
  { group: 'Microcontrollers', items: ['STM32', 'ESP32', 'Arduino (ATmega328P)'] },
  { group: 'Protocols', items: ['CAN', 'SPI', 'I2C', 'UART', 'PWM', 'PPM', 'ADC'] },
  {
    group: 'Embedded concepts',
    items: ['Timer interrupts', 'Real-time loops', 'Failsafes', 'Flash/NVS', 'Debouncing'],
  },
  {
    group: 'Hardware',
    items: ['IMU (MPU6050)', 'ESCs', 'Motors', 'Servos', 'nRF24L01', 'OLED', 'Rotary encoders'],
  },
  { group: 'Developer tools', items: ['Git', 'STM32CubeIDE', 'PlatformIO', 'VS Code'] },
];

/**
 * Sections in page order. `label` is the nav link; `id` is also the scroll-tracking key.
 * Headings read "$ command word".
 */
export const sections = [
  { id: 'projects', label: 'Projects', command: 'ls', word: 'projects' },
  { id: 'experience', label: 'Experience', command: 'cat', word: 'experience' },
  { id: 'skills', label: 'Skills', command: 'cat', word: 'skills' },
  { id: 'contact', label: 'Contact', command: 'cat', word: 'contact' },
] as const;

/** Static HUD readouts along the top of the hero frame (decorative). */
export const telemetry = ['REC', '02:28:00', 'BAT: 23%'];

/** Status callouts shown beside the guide drone (decorative). */
export const droneLabels = {
  takeoff: 'TAKEOFF',
  landing: 'LANDING',
  landed: 'LANDED',
  lock: 'TGT LOCK',
  patrol: 'PATROL',
  spotted: 'BOGEY',
  charge: 'ENGAGE',
  hit: 'BONK!',
  miss: 'MISSED',
  knocked: 'HEY!',
  recover: 'RECOVERING',
  ouch: 'OUCH!',
  payback: 'PAYBACK',
  locking: 'LOCKING',
  fire: 'FOX 2',
  splash: 'SPLASH',
};

/** Hero buttons and contact copy. */
export const cta = {
  resume: 'Resume',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  email: 'Email',
  playDemo: 'Play demo',
  pauseDemo: 'Pause demo',
  skipIntro: 'Skip intro',
};

export const contact = {
  title: "Let's talk",
  pitch:
    "I'm looking for a Summer 2027 co-op. If your team writes code that runs close to the hardware, send me an email.",
};

export const meta = {
  title: 'Sam Vu · Embedded & Hardware Portfolio',
  description:
    'Sam Vu: Computer Science (Co-op) at the University of Waterloo, Digital Hardware Specialization (intended). Embedded flight software at WARG.',
  ogImage: '/og.png',
  skipLink: 'Skip to content',
  copyright: '© 2026 Sam Vu',
};
