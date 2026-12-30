/**
 * Portfolio content configuration for Asmita Samanta.
 * Edit values below to replace placeholders with verified personal details.
 */

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  details: string;
  isPlaceholder?: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  group: 'Core & Analysis' | 'AI & Intelligence' | 'Hardware & IoT';
  focus: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI & ML' | 'IoT & Embedded' | 'Software';
  technologies?: string[];
  summary: string;
  overview?: string;
  problem?: string;
  results?: string;
  githubUrl?: string;
  screenshotUrl: string;
  screenshotAlt: string;
  year?: string;
  highlights?: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  summary: string;
  credentialUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface SoftSkillItem {
  id: string;
  name: string;
  description: string;
}

export const PROFILE = {
  name: 'Asmita Samanta',
  displayName: 'Asmita Samanta',
  roleLine: 'B.Tech in Computer Science and Engineering',
  college: 'Asansol Engineering College',
  graduationYear: '2029',
  location: 'Asansol, West Bengal, India',
  email: 'asmitasamanta07@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/asmita-samanta-8738a7434/',
  linkedinLabel: 'linkedin.com/in/asmita-samanta-8738a7434',
  githubUrl: 'https://github.com/asmita-samanta',
  githubLabel: 'github.com/asmita-samanta',
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_9.29.42_PM_99a6ef74.jpeg',
  portraitAlt: 'Portrait of Asmita Samanta',
  careerInterests: ['Data Analytics', 'AI Development', 'Data Science'],
  heroHeadline: 'Building data-driven systems with clarity and purpose.',
  heroIntro:
    'Computer Science and Engineering student at Asansol Engineering College (Class of 2029), focused on Data Analytics, AI Development, and Data Science. Interested in turning structured data and practical engineering concepts into dependable software and connected solutions.',
  aboutParagraphs: [
    'I am pursuing my B.Tech in Computer Science and Engineering at Asansol Engineering College, with an expected graduation year of 2029. My academic foundation combines programming fundamentals in C, structured data analysis with Excel, theoretical concepts of Artificial Intelligence, Machine Learning fundamentals, and hands-on embedded prototyping using IoT and Arduino.',
    'My long-term goal is to grow as a Data Analyst, AI Developer, or Data Scientist—contributing to projects where clean data reasoning, sound model thinking, and thoughtful engineering directly solve real-world problems.',
  ],
  strengths: [
    {
      index: '01',
      title: 'Structured Analytical Approach',
      description: 'Breaking unfamiliar problems into measurable steps before choosing tools or writing code.',
    },
    {
      index: '02',
      title: 'Cross-Domain Curiosity',
      description: 'Comfortable moving between spreadsheet analysis, software logic, AI theory, and physical Arduino hardware.',
    },
    {
      index: '03',
      title: 'Consistent Learner',
      description: 'Focused on strengthening core fundamentals steadily through coursework, prototypes, and collaborative projects.',
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Asansol Engineering College',
    period: '2025 — 2029',
    score: 'SGPA 1: 9.1 · SGPA 2: 8.8',
    details:
      'Relevant focus areas include programming in C, data analytics fundamentals, Machine Learning concepts, AI theory, IoT architecture, and Arduino-based prototyping.',
  },
  {
    id: 'hs',
    degree: 'Higher Secondary (Class XII)',
    institution: 'Burnpur Riverside School',
    period: '2024 — 2025',
    score: 'Percentage: 85.6%',
    details: 'Board: CBSE · Primary Subjects: Physics, Chemistry, Mathematics, Biology.',
  },
  {
    id: 'secondary',
    degree: 'Secondary (Class X)',
    institution: 'Burnpur Riverside School',
    period: '2022 — 2023',
    score: 'Percentage: 94.2%',
    details: 'Board: CBSE.',
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'c-lang',
    name: 'C',
    group: 'Core & Analysis',
    focus: 'Structured Programming',
    description: 'Core procedural logic, pointers, arrays, control flow, and foundational algorithmic problem solving.',
  },
  {
    id: 'excel',
    name: 'Excel',
    group: 'Core & Analysis',
    focus: 'Data Analytics & Reporting',
    description: 'Organizing datasets, formulas, conditional logic, sorting, filtering, and visual chart summaries.',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    group: 'AI & Intelligence',
    focus: 'Supervised & Classification Workflows',
    description: 'Foundational concepts of training, feature preparation, classification tasks, and model evaluation.',
  },
  {
    id: 'ai-theory',
    name: 'AI (Theory)',
    group: 'AI & Intelligence',
    focus: 'Core Artificial Intelligence Concepts',
    description: 'Understanding intelligent agents, search strategies, knowledge representation, and ethical AI principles.',
  },
  {
    id: 'iot',
    name: 'IoT',
    group: 'Hardware & IoT',
    focus: 'Connected Sensor Systems',
    description: 'Connecting physical sensors and actuators to structured monitoring and automation workflows.',
  },
  {
    id: 'arduino',
    name: 'Arduino',
    group: 'Hardware & IoT',
    focus: 'Embedded Prototyping',
    description: 'Microcontroller circuit design, sensor interfacing, control logic, and rapid hardware testing.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vehicle-service-management',
    title: 'Vehicle Service & Management System',
    category: 'Software',
    technologies: ['C', 'File Handling (TXT)', 'Role-Based Auth'],
    summary:
      'A console-based Vehicle Service & Management System written in C featuring Admin/User role-based authentication and persistent file-based data storage.',
    overview:
      'Manages user accounts in users_db.txt (Admin and User roles) and persists structured vehicle service records in a pipe-delimited (|) vehicle_db.txt file across sessions. Automatically prompts registration when the database file does not exist yet.',
    problem:
      'Manual vehicle service tracking makes record lookups, updates, and role-based access control difficult to maintain reliably across sessions.',
    results:
      'Implements 5 role-controlled CRUD workflows (Add, View All, Search, Edit Own/All, Delete) storing 11 pipe-delimited fields per vehicle record with persistent TXT storage.',
    githubUrl: 'https://github.com/asmita-samanta/Vehicle-Service-Management-System',
    screenshotUrl: '/src/assets/images/project_vehicle_service_1798551094387.jpg',
    screenshotAlt: 'Representative preview visual for the Vehicle Service & Management System',
    year: '[Add Year]',
    highlights: [
      'Role-based authentication (users_db.txt): User IDs encouraged to match Vehicle Number for scoped access.',
      'Access control matrix: Users add and edit their own vehicle; Admins view all, edit all, and delete; Search is open to both.',
      'Stores 11 pipe-delimited fields in vehicle_db.txt (owner, mobile, type, model, fuel, license dates, last service, centre).',
      'Built cleanly in standard C (vehicle.c) — compiles with GCC or Clang (Windows, Linux, macOS).',
    ],
  },
  {
    id: 'smart-home-automation',
    title: 'Arduino-Based Smart Home Automation',
    category: 'IoT & Embedded',
    technologies: ['Arduino UNO', 'DHT11 & LDR', '16×2 I2C LCD', 'Relay Module'],
    summary:
      'An IoT lab prototype on Arduino UNO monitoring ambient temperature (DHT11) and light intensity (LDR) with live I2C LCD readout, automatic night lighting, and hysteresis-controlled cooling fan.',
    overview:
      'Built for EC(CS)-391 — Internet of Things Lab (December 2026) at Asansol Engineering College (MAKAUT-affiliated) under Prof. Mr. Intekhab Hussain (Group-05). Combines environmental sensing, electrically isolated active-LOW relay switching for a DC motor fan, and automated LED lighting.',
    problem:
      'Manual control of household lights and cooling fans increases unnecessary energy usage and lacks live sensing or hysteresis protection against rapid relay switching.',
    results:
      'Working hardware prototype polling DHT11 every 2.5 s with a 3.0 °C hysteresis band (fan ON ≥ 21.0 °C, OFF ≤ 18.0 °C), LDR night-light trigger (threshold 400), and live 16×2 I2C (0x27) display.',
    githubUrl: 'https://github.com/asmita-samanta/Smart-Home-Automation',
    screenshotUrl: '/src/assets/images/project_smart_home_1798551094490.jpg',
    screenshotAlt: 'Representative preview visual for the Arduino-Based Smart Home Automation IoT project',
    year: 'Dec 2026',
    highlights: [
      'Temperature & Fan Control: DHT11 (Pin 2) read every 2500 ms; active-LOW relay (Pin 7) turns fan ON ≥ 21.0 °C and OFF ≤ 18.0 °C.',
      'Automatic Night Light: LDR photoresistor (A0) with DARK_THRESHOLD = 400 switches the White LED (Pin 6).',
      'Live Readout & Indicators: 16×2 I2C LCD (0x27) displays temperature, LDR value, and fan state alongside Green (ON) and Red (OFF) LEDs.',
      'Academic Team Project: EC(CS)-391 IoT Lab, Group-05 (Asansol Engineering College), guided by Prof. Mr. Intekhab Hussain.',
    ],
  },
  {
    id: 'plant-disease-detection',
    title: 'Plant Disease Detection System',
    category: 'AI & ML',
    summary:
      'A Machine Learning project focused on identifying plant leaf health conditions to support earlier detection and better crop care.',
    screenshotUrl: '/src/assets/images/project_plant_disease_1798551095733.jpg',
    screenshotAlt: 'Representative preview visual for the Plant Disease Detection System',
  },
  {
    id: 'customer-query-classification',
    title: 'Customer Query Category Classification System',
    category: 'AI & ML',
    summary:
      'A classification system designed to automatically sort incoming customer queries into relevant support categories for faster routing.',
    screenshotUrl: '/src/assets/images/project_query_classification_1798551095623.jpg',
    screenshotAlt: 'Representative preview visual for the Customer Query Category Classification System',
  },
];

export const CERTIFICATIONS: CredentialItem[] = [
  {
    id: 'cert-arduino-rpi',
    title: 'Getting started with Arduino',
    organization: 'Raspberry Pi Foundation',
    period: '30 Dec 2026',
    summary:
      'Certificate of completion awarded to Asmita Samanta for successfully completing Getting started with Arduino (signed by Rachel Arthur, Chief Learning Officer, raspberrypi.org).',
    imageUrl: '/assets/aistudio/image_a1aea02c.png',
    imageAlt: 'Raspberry Pi Foundation Certificate of completion for Getting started with Arduino awarded to Asmita Samanta',
  },
  {
    id: 'cert-genai-nasscom',
    title: 'Gen AI Tools',
    organization: 'FutureSkills Prime · Nasscom IT-ITeS SSC',
    period: '08 Aug 2026',
    summary:
      'Certificate of Participation aligned to competency standards developed by IT-ITeS Sector Skills Council Nasscom in collaboration with Industry and Government. Certificate ID: 26080833375 (Issued 08/08/2026).',
    imageUrl: '/assets/aistudio/image_de1cda68.png',
    imageAlt: 'FutureSkills Prime and Nasscom IT-ITeS SSC Certificate of Participation for Gen AI Tools awarded to Asmita Samanta',
  },
];

export const COMPETITIONS: CredentialItem[] = [
  {
    id: 'comp-ihmmc-2026',
    title: 'Innovative Hardware Model Making Competition 2026 (IHMMC-2026)',
    organization: 'AEC Hardware Club · Asansol Engineering College (International Level)',
    period: '16–17 Mar 2026',
    summary:
      'Certificate of Participation for building and exhibiting the project "Smart Water Management & Leakage Prevention System" as a 1st year CSE student at the competition cum exhibition IHMMC-2026 held at Asansol Engineering College, West Bengal.',
    imageUrl: '/assets/aistudio/image_ef608f80.png',
    imageAlt:
      'Certificate of Participation for Asmita Samanta at the Innovative Hardware Model Making Competition 2026 (IHMMC-2026)',
  },
];

export const ACHIEVEMENTS: CredentialItem[] = [
  {
    id: 'ach-ankur-2025',
    title: 'Ankur Samman',
    organization: 'CESC Limited',
    period: '2025',
    summary: 'Honoured for creditable achievement in the AISSC Examination 2025.',
  },
  {
    id: 'ach-ankur-2023',
    title: 'Ankur Samman',
    organization: 'CESC Limited',
    period: '2023',
    summary: 'Honoured for creditable achievement in the AISS Examination 2023.',
  },
  {
    id: 'ach-sishu-super-2018',
    title: 'Sishu Manjari — Super Achiever Award for Dancing',
    organization: 'CESC Limited',
    period: '2018',
    summary: 'Recipient of the Super Achiever Award for Dancing at Sishu Manjari 2018.',
  },
  {
    id: 'ach-sishu-outstanding-2018',
    title: 'Sishu Manjari — Outstanding Performer Award for Dancing',
    organization: 'CESC Limited',
    period: '2018',
    summary: 'Recipient of the Outstanding Performer Award for Dancing at Sishu Manjari 2018.',
  },
];

export const SOFT_SKILLS: SoftSkillItem[] = [
  {
    id: 'soft-1',
    name: 'Problem Solving',
    description: 'Approaching technical and analytical challenges methodically from root cause to practical solution.',
  },
  {
    id: 'soft-2',
    name: 'Analytical Thinking',
    description: 'Evaluating patterns, trade-offs, and evidence objectively before drawing conclusions.',
  },
  {
    id: 'soft-3',
    name: 'Communication',
    description: 'Explaining technical ideas clearly to both engineering peers and non-technical audiences.',
  },
  {
    id: 'soft-4',
    name: 'Team Collaboration',
    description: 'Working constructively in group projects, sharing ownership, and integrating feedback.',
  },
  {
    id: 'soft-5',
    name: 'Adaptability',
    description: 'Picking up unfamiliar concepts, tools, and project requirements with composure.',
  },
  {
    id: 'soft-6',
    name: 'Time Management',
    description: 'Balancing coursework, project milestones, and self-paced skill development reliably.',
  },
];
