export type ProjectVisualType =
  | 'vexa'
  | 'mobility'
  | 'raksha'
  | 'visa'
  | 'sign'
  | 'drought';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  accent: string;
  visualType: ProjectVisualType;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface SkillNode {
  name: string;
  context: string;
}

export interface SkillOrbitGroup {
  id: string;
  index: string;
  label: string;
  subtitle: string;
  color: string;
  tilt: [number, number, number];
  skills: SkillNode[];
}

export interface TimelineItem {
  id: string;
  year: string;
  tag: string;
  title: string;
  organization: string;
  summary: string;
  verifyUrl?: string;
}

export const PROFILE = {
  name: 'Shaik Mohammad Shafi',
  shortName: 'SHAFI',
  roleLine: 'Software Engineer · Full-Stack & Data Systems',
  manifesto:
    "I don't just build applications. I engineer interactive products, live streaming pipelines, and autonomous AI systems built for the real world.",
  university: 'SRM University-AP',
  degree: 'B.Tech CSE',
  cgpa: '8.64 CGPA',
  location: 'Guntur, India',
  email: 'sk.mohammadshafi3044@gmail.com',
  phone: '+91 62816 39579',
  githubUrl: 'https://github.com/mohammadshafishaik',
  githubHandle: 'mohammadshafishaik',
  linkedinUrl: 'https://www.linkedin.com/in/shaik-mohammad-shafi-646654276',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vexa',
    index: '01',
    title: 'VEXA',
    tagline: 'Real-Time Service Marketplace',
    category: 'Mobile · Real-Time · Monorepo',
    accent: '#2D6BFF',
    visualType: 'vexa',
    summary:
      'Customers post service jobs and providers compete via instant live Socket.io bidding—complete with a React Native Android app, Express + Prisma backend, Next.js admin console, and automated APK releases.',
    highlights: ['Live Socket.io Bidding', 'Job Revision Approvals', 'Android + Admin + API'],
    stack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Socket.io', 'Next.js'],
    liveUrl: 'https://vexa-download-site.vercel.app/',
    liveLabel: 'Launch Vexa',
    githubUrl: 'https://github.com/mohammadshafishaik/vexa-mobile-app',
  },
  {
    id: 'urban-mobility',
    index: '02',
    title: 'URBAN MOBILITY',
    tagline: 'NYC Subway Streaming Observatory',
    category: 'Streaming Data · Cloud · BI',
    accent: '#38BDF8',
    visualType: 'mobility',
    summary:
      'Cloud transit observatory on Microsoft Azure streaming live NYC MTA updates through Apache Kafka and Spark Structured Streaming into PostgreSQL, paired with multi-year ridership exploration in Tableau.',
    highlights: ['Kafka + Spark Streaming', 'Azure Cloud Pipeline', 'Live Map + Tableau'],
    stack: ['Apache Kafka', 'Spark Streaming', 'PySpark', 'Parquet', 'PostgreSQL', 'Tableau', 'Azure'],
    liveUrl: 'https://mobility-7ff2vjplw4tkm.centralindia.cloudapp.azure.com/index.html',
    liveLabel: 'Open Live Observatory',
    githubUrl: 'https://github.com/mohammadshafishaik/urban-mobility-observatory',
  },
  {
    id: 'raksha',
    index: '03',
    title: 'RAKSHA',
    tagline: "Women's Safety & Geospatial SOS",
    category: 'Mobile · Geospatial · Award Winner',
    accent: '#60A5FA',
    visualType: 'raksha',
    summary:
      'Emergency safety platform featuring one-tap SOS alerts, live GPS tracking, and real-time Google Maps discovery for nearby police stations and hospitals. Placed 3rd among 100+ teams at CODE4HER.',
    highlights: ['One-Tap SOS Dispatch', 'Police & Hospital Radar', '3rd Place · CODE4HER'],
    stack: ['React Native', 'Node.js', 'PostgreSQL', 'Google Maps API', 'REST APIs', 'JWT'],
    githubUrl: 'https://github.com/mohammadshafishaik/Raksha-backend',
    secondaryGithubUrl: 'https://github.com/mohammadshafishaik/Raksha-frontend',
    secondaryGithubLabel: 'Mobile Client',
  },
  {
    id: 'visa-dispute',
    index: '04',
    title: 'VISA DISPUTE AI',
    tagline: 'Autonomous Claim Adjudicator',
    category: 'Agentic AI · RAG · Backend',
    accent: '#818CF8',
    visualType: 'visa',
    summary:
      'Event-driven dispute engine built with FastAPI and LangGraph that validates card claims across seven security gates, retrieves Visa rules from ChromaDB, and routes low-confidence cases to human review.',
    highlights: ['LangGraph State Machine', 'ChromaDB Rule RAG', '7-Gate Security Check'],
    stack: ['Python', 'FastAPI', 'LangGraph', 'ChromaDB', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/mohammadshafishaik/visa-dispute-agent',
  },
  {
    id: 'sign-language',
    index: '05',
    title: 'SIGN TO SPEECH',
    tagline: 'Live Computer Vision Translator',
    category: 'Computer Vision · Deep Learning',
    accent: '#2DD4BF',
    visualType: 'sign',
    summary:
      'Real-time camera pipeline extracting 21-point hand skeletons with MediaPipe Hands and classifying American Sign Language gestures via TensorFlow CNN into text and spoken audio.',
    highlights: ['21-Node Hand Skeleton', 'Live Camera Inference', 'Speech Synthesis'],
    stack: ['Python', 'TensorFlow', 'MediaPipe', 'OpenCV', 'CNN'],
    githubUrl: 'https://github.com/mohammadshafishaik/SIGN-LANGUAGE-TO-SPEECH-AND-TEXT',
  },
  {
    id: 'drought-forecasting',
    index: '06',
    title: 'DROUGHT FORECAST',
    tagline: '40-Year Climate Time-Series ML',
    category: 'Machine Learning · Time-Series',
    accent: '#94A3B8',
    visualType: 'drought',
    summary:
      'Automated meteorological ETL transforming four decades of multi-station weather observations into multi-horizon drought severity forecasts benchmarked across XGBoost, SARIMA, and State Space models.',
    highlights: ['40-Year Weather ETL', 'Seasonal Lag Features', 'XGBoost + SARIMA'],
    stack: ['Python', 'XGBoost', 'SARIMA', 'State Space', 'Pandas', 'NumPy'],
    githubUrl:
      'https://github.com/mohammadshafishaik/Probabilistic-Drought-Forecasting-using-Time-Series-Modeling',
  },
];

// Segmented into focused 5-6 skill orbits — never an overwhelming skill dump
export const SKILL_ORBITS: SkillOrbitGroup[] = [
  {
    id: 'fullstack',
    index: '01',
    label: 'Full-Stack & Mobile',
    subtitle: 'End-to-end apps, real-time sockets & cross-platform clients',
    color: '#2D6BFF',
    tilt: [0.35, 0.2, 0.1],
    skills: [
      { name: 'React & Next.js', context: 'Web dashboards & Vexa operations admin console' },
      { name: 'React Native', context: 'Cross-platform Android apps for Vexa & Raksha' },
      { name: 'TypeScript', context: 'End-to-end type-safe UI state & API contracts' },
      { name: 'Node.js & Express', context: 'Production REST APIs, JWT auth & webhooks' },
      { name: 'Socket.io', context: 'Sub-100ms live bidding rooms & instant event push' },
      { name: 'FastAPI', context: 'Async Python backend for Visa Dispute AI agent' },
    ],
  },
  {
    id: 'data',
    index: '02',
    label: 'Big Data & Cloud',
    subtitle: 'Fault-tolerant event streams, columnar lakes & BI views',
    color: '#38BDF8',
    tilt: [-0.4, 0.3, -0.15],
    skills: [
      { name: 'Apache Kafka', context: 'Partitioned live transit event ingestion on Azure' },
      { name: 'Spark Streaming', context: 'Checkpointed PySpark microbatch processing' },
      { name: 'Apache Parquet', context: 'Columnar storage & historical batch reconciliation' },
      { name: 'PostgreSQL & Prisma', context: 'Indexed relational schemas, views & ORM migrations' },
      { name: 'Tableau', context: 'Interactive demand & live service observatories' },
      { name: 'Azure & Docker', context: 'Cloud Linux VM deployment & containerized services' },
    ],
  },
  {
    id: 'ai',
    index: '03',
    label: 'AI & Machine Learning',
    subtitle: 'Agentic RAG workflows, computer vision & forecasting',
    color: '#818CF8',
    tilt: [0.25, -0.45, 0.2],
    skills: [
      { name: 'LangGraph & RAG', context: 'Autonomous Visa dispute state machine + ChromaDB' },
      { name: 'TensorFlow', context: '26-class real-time ASL gesture CNN classifier' },
      { name: 'MediaPipe & OpenCV', context: 'Live 30 FPS 21-point hand landmark vision' },
      { name: 'XGBoost & SARIMA', context: '40-year multi-horizon drought index forecasting' },
      { name: 'Scikit-Learn', context: 'Feature pipelines, clustering & baseline evaluation' },
    ],
  },
  {
    id: 'languages',
    index: '04',
    label: 'Core Languages',
    subtitle: 'Strong systems foundations & certified language mastery',
    color: '#2DD4BF',
    tilt: [-0.25, -0.25, 0.3],
    skills: [
      { name: 'Python', context: 'Primary language for PySpark, ML & FastAPI backends' },
      { name: 'Java (OCP SE 17)', context: 'Oracle Certified Professional Java SE 17 Developer' },
      { name: 'TypeScript / JS', context: 'Full-stack web, mobile & real-time services' },
      { name: 'SQL', context: 'Window functions, analytical views & query tuning' },
      { name: 'C / C++', context: 'Data structures, algorithms & systems programming' },
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'edunet',
    year: '2025',
    tag: 'Internship',
    title: 'Full Stack Development Intern',
    organization: 'Edunet Foundation',
    summary:
      'Architected the relational PostgreSQL schema, Node.js REST APIs, Google Maps emergency lookup, and JWT-secured SOS alert system for Raksha.',
  },
  {
    id: 'code4her',
    year: '2025',
    tag: 'Award',
    title: '3rd Place — CODE4HER Hackathon',
    organization: '100+ Competing Teams',
    summary:
      "Awarded top-3 honors among 100+ teams for building Raksha's real-time women's safety and emergency dispatch platform.",
  },
  {
    id: 'redhat',
    year: '2026',
    tag: 'Verified Credential',
    title: 'Red Hat Certified Cloud-Native Developer',
    organization: 'Red Hat',
    summary: 'Certified in cloud-native application development, containers, and deployment.',
    verifyUrl: 'https://www.credly.com/badges/515c18f2-69df-4382-93c5-df48ab68d9a0/public_url',
  },
  {
    id: 'oracle',
    year: '2026',
    tag: 'Verified Credential',
    title: 'Oracle Certified Professional: Java SE 17',
    organization: 'Oracle',
    summary: 'Certified in modern Java SE 17 concurrency, streams, and modular architecture.',
    verifyUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=6D4291C991953763A3CD75951CF039B3881F12FB520E5C85FCAAD0068F5BC630',
  },
  {
    id: 'srm',
    year: '2023 — Now',
    tag: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'SRM University-AP · 8.64 CGPA',
    summary:
      'Focused on Big Data Analytics, distributed systems, machine learning, and full-stack product engineering.',
  },
];

export const CURATED_REPOS = [
  {
    index: '01',
    name: 'vexa-mobile-app',
    title: 'Vexa Service Marketplace',
    stack: 'TypeScript · React Native · Socket.io · Prisma',
    url: 'https://github.com/mohammadshafishaik/vexa-mobile-app',
  },
  {
    index: '02',
    name: 'urban-mobility-observatory',
    title: 'Urban Mobility Observatory',
    stack: 'Python · Kafka · Spark · PostgreSQL · Tableau',
    url: 'https://github.com/mohammadshafishaik/urban-mobility-observatory',
  },
  {
    index: '03',
    name: 'visa-dispute-agent',
    title: 'Visa Dispute AI Agent',
    stack: 'Python · FastAPI · LangGraph · ChromaDB',
    url: 'https://github.com/mohammadshafishaik/visa-dispute-agent',
  },
  {
    index: '04',
    name: 'Raksha-backend',
    title: 'Raksha Safety Platform',
    stack: 'Node.js · PostgreSQL · Google Maps · JWT',
    url: 'https://github.com/mohammadshafishaik/Raksha-backend',
  },
  {
    index: '05',
    name: 'SIGN-LANGUAGE-TO-SPEECH-AND-TEXT',
    title: 'Sign Language to Speech',
    stack: 'Python · TensorFlow · MediaPipe · OpenCV',
    url: 'https://github.com/mohammadshafishaik/SIGN-LANGUAGE-TO-SPEECH-AND-TEXT',
  },
  {
    index: '06',
    name: 'Probabilistic-Drought-Forecasting-using-Time-Series-Modeling',
    title: 'Drought Forecasting Engine',
    stack: 'Python · XGBoost · SARIMA · Time-Series',
    url: 'https://github.com/mohammadshafishaik/Probabilistic-Drought-Forecasting-using-Time-Series-Modeling',
  },
];
