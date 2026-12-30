export const PROFILE = {
  brandShort: 'Abdullah',
  brandSuffix: 'Sec',
  fullName: 'Abdullah Ansar',
  roleLine: 'ABDULLAH ANSAR · BLUE TEAM',
  title: 'Cybersecurity Student · SOC & Threat Intelligence',
  location: 'Islamabad, Pakistan',
  university: 'Air University Islamabad (NCSA, E-9 Campus)',
  degree: 'BS Cybersecurity (2026 – 2030)',
  email: 'abdullahansar483@gmail.com',
  universityEmail: '2603669@students.au.edu.pk',
  phone: '+92 347 5939769',
  githubUrl: 'https://github.com/abdullah-cybersec-collab',
  githubHandle: 'github.com/abdullah-cybersec-collab',
  linkedinUrl: 'https://www.linkedin.com/in/abdullah-ansar-91485037a',
  linkedinHandle: 'linkedin.com/in/abdullah-ansar-91485037a',
  heroPortrait: '/src/assets/images/abdullah_cyber_hero_1798652974964.jpg',
  objective:
    'Focused on Cybersecurity, with interests in network security, ethical hacking, digital forensics, and threat detection. Developing practical and technical skills to pursue a career in Cybersecurity and help protect digital systems and sensitive information.',
  heroBio:
    'BS Cybersecurity student at Air University Islamabad (NCSA), focused on SOC operations, network defense, and ethical hacking — building hands-on expertise in threat hunting, cloud security, and AI-assisted detection.',
};

export const HERO_METRICS = [
  { value: '9', label: 'Verified Certifications', detail: 'IBM · Cisco · Microsoft · AWS' },
  { value: '2', label: 'Security Projects', detail: 'Live web tools & detection lab' },
  { value: '2030', label: 'BS Cybersecurity', detail: 'Air University (NCSA)' },
  { value: '5', label: 'Workshops & Challenges', detail: 'National CTFs, OSINT & labs' },
];

export const ABOUT_CARDS = [
  {
    id: 'student',
    kicker: 'Education',
    title: 'Cybersecurity Student',
    description:
      'Pursuing BS Cybersecurity at Air University Islamabad (NCSA), Class of 2030, with coursework in network security, ethical hacking, and computer networks.',
  },
  {
    id: 'defense',
    kicker: 'Blue Team Focus',
    title: 'SOC & Threat Intelligence',
    description:
      'Building practical intuition for alert triage, log correlation, MITRE ATT&CK mapping, incident notes, and defensive threat hunting workflows.',
  },
  {
    id: 'future',
    kicker: 'Growth Area',
    title: 'Cloud & AI Security',
    description:
      'Exploring Google Cloud, Microsoft Azure, Microsoft 365 threat defense, and generative AI applications for faster modern cyber defense.',
  },
];

export interface SkillGroup {
  id: string;
  category: 'defense' | 'offense' | 'engineering';
  code: string;
  title: string;
  summary: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'soc',
    category: 'defense',
    code: 'SOC',
    title: 'Security Operations',
    summary: 'Monitoring, investigating, and triaging endpoint and auth alerts.',
    skills: ['SOC Monitoring', 'Incident Response', 'Alert Triage', 'SIEM Integration', 'Intrusion Detection'],
  },
  {
    id: 'cti',
    category: 'defense',
    code: 'CTI',
    title: 'Threat Intelligence & Hunting',
    summary: 'Mapping adversary behavior and analyzing emerging threat groups.',
    skills: ['CTI', 'Threat Hunting', 'MITRE ATT&CK', 'Threat Landscapes', 'Defensive Tactics'],
  },
  {
    id: 'eh',
    category: 'offense',
    code: 'PEN',
    title: 'Ethical Hacking',
    summary: 'Hands-on testing fundamentals and structured vulnerability reporting.',
    skills: ['Kali Linux', 'WebSploit', 'Vulnerability Assessment', 'Security Reporting'],
  },
  {
    id: 'iam',
    category: 'defense',
    code: 'IAM',
    title: 'Identity & Vulnerability Mgmt',
    summary: 'Reducing attack surfaces with structured risk and access controls.',
    skills: ['IAM Basics', 'Vulnerability Management', 'Cyber Security Risk', 'Whitelisting'],
  },
  {
    id: 'code',
    category: 'engineering',
    code: 'DEV',
    title: 'Programming & Tools',
    summary: 'Writing scripts, security web apps, and managing versioned workflows.',
    skills: ['Python', 'C++', 'HTML', 'CSS', 'JavaScript', 'GitHub', 'VS Code'],
  },
  {
    id: 'cloud',
    category: 'engineering',
    code: 'CLD',
    title: 'Cloud & AI Security',
    summary: 'Securing cloud identities and applying AI concepts to cyber defense.',
    skills: ['Google Cloud', 'Azure', 'Microsoft 365 Defense', 'Generative AI', 'Cryptography Basics'],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  url: string;
  image: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cybershield-360',
    title: 'CyberShield 360',
    period: 'Sep 2026 – Jan 2027',
    subtitle: 'Security Workspace Web App · Team of 3',
    description:
      'An on-device security workspace combining awareness labs, credential protection, and rapid threat analysis utilities in one unified browser dashboard.',
    highlights: [
      'Built an on-device workspace with an encrypted password vault and breach checker.',
      'Added MalwareScan, MailGuard, LinkLens, and a PhisAware Lab for file, email, and URL analysis.',
      'Designed a dashboard featuring scan history, Ctrl+K quick search, themes, and 2FA-protected login.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Security UI'],
    url: 'https://cybershield-360.ai.studio/',
    image: '/src/assets/images/project_cybershield_360_1798652975153.jpg',
  },
  {
    id: 'endpoint-threat-hunter',
    title: 'Endpoint Threat Hunter',
    period: 'Sep 2026 – Jan 2027',
    subtitle: 'Mini SOC Detection Lab · MITRE ATT&CK Mapper',
    description:
      'A rule-based endpoint threat hunting engine that correlates Sysmon, Auditd, and security logs into actionable, MITRE-mapped alerts.',
    highlights: [
      'Correlates endpoint telemetry logs into prioritized alerts across monitored hosts.',
      'Maps detections to MITRE ATT&CK tactics and filters benign admin activity with whitelists.',
      'Includes host risk scoring, attack-chain detection, and exportable incident reports.',
    ],
    stack: ['Sysmon', 'Auditd', 'MITRE ATT&CK', 'Log Analysis'],
    url: 'https://abdullah-cybersec-collab.github.io/threat-hunter/',
    image: '/src/assets/images/project_threat_hunter_1798652975903.jpg',
  },
];

export interface CertificateItem {
  id: string;
  org: string;
  category: 'IBM' | 'Cisco' | 'Microsoft' | 'Other';
  title: string;
  date: string;
  description: string;
  url: string;
  credentialType: 'Credly Badge' | 'PDF Certificate' | 'Verified Certificate' | 'Microsoft Achievement' | 'Course Completion';
}

const CREDLY = 'https://www.credly.com/badges/';

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ibm-fundamentals',
    org: 'IBM SkillsBuild',
    category: 'IBM',
    title: 'Cybersecurity Fundamentals',
    date: 'Aug 2026',
    description: 'Threat groups, threat landscapes, attack vectors, and core defense strategies.',
    url: `${CREDLY}9739e71a-72de-4387-8c8f-71b493aa072a/linked_in_profile`,
    credentialType: 'Credly Badge',
  },
  {
    id: 'ibm-cti',
    org: 'IBM SkillsBuild',
    category: 'IBM',
    title: 'Threat Intelligence & Hunting',
    date: 'Aug 2026',
    description: 'Getting started with Cyber Threat Intelligence (CTI) and proactive Threat Hunting (CTH).',
    url: `${CREDLY}17caaf44-5c38-416c-9e01-ad56f470408b/linked_in_profile`,
    credentialType: 'Credly Badge',
  },
  {
    id: 'microsoft-m365',
    org: 'Microsoft Learn',
    category: 'Microsoft',
    title: 'Defend Against Threats with Microsoft 365',
    date: 'Aug 2026',
    description: 'Verified Microsoft Learn achievement covering M365 threat protection and security posture.',
    url: 'https://learn.microsoft.com/en-us/users/abdullahansar-2953/achievements/y4sqs47r',
    credentialType: 'Microsoft Achievement',
  },
  {
    id: 'cisco-intro',
    org: 'Cisco Networking Academy',
    category: 'Cisco',
    title: 'Introduction to Cybersecurity',
    date: 'Aug 2026',
    description: 'Core security principles, cyber risk assessment, and incident response foundations.',
    url: `${CREDLY}7dc0ef1d-cd36-4700-86a9-576be5fc560d/linked_in_profile`,
    credentialType: 'Credly Badge',
  },
  {
    id: 'cisco-ethical-hacker',
    org: 'Cisco Networking Academy',
    category: 'Cisco',
    title: 'Ethical Hacker',
    date: '2026',
    description: 'Penetration testing lifecycle, reconnaissance, exploitation concepts, and reporting.',
    url: `${CREDLY}dc603fa1-3df4-424b-b977-f0a292a1bd44/public_url`,
    credentialType: 'Credly Badge',
  },
  {
    id: 'tata-forage',
    org: 'TATA · Forage',
    category: 'Other',
    title: 'Cybersecurity Analyst Job Simulation',
    date: '2026',
    description: 'Practical exercises in Identity Access Management (IAM) and vulnerability management.',
    url: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_6a81d895aa694bdf89bd815e_1786898289274_completion_certificate.pdf',
    credentialType: 'PDF Certificate',
  },
  {
    id: 'cisco-python',
    org: 'Cisco Networking Academy',
    category: 'Cisco',
    title: 'Python Essentials 1',
    date: '2026',
    description: 'Python fundamentals supporting security automation, log parsing, and scripting.',
    url: `${CREDLY}277b9d57-72f4-45bf-a9b9-3f11993e7091/linked_in_profile`,
    credentialType: 'Credly Badge',
  },
  {
    id: 'hackerrank',
    org: 'HackerRank',
    category: 'Other',
    title: 'Verified Technical Certificate',
    date: '2026',
    description: 'Timed assessment verifying problem-solving and programming competency on HackerRank.',
    url: 'https://www.hackerrank.com/certificates/iframe/381320856217',
    credentialType: 'Verified Certificate',
  },
  {
    id: 'aws-genai',
    org: 'AWS',
    category: 'Other',
    title: 'Generative AI for Cybersecurity',
    date: 'Jan 2026',
    description: 'Foundations of applying generative AI and diffusion models in modern cybersecurity careers.',
    url: '',
    credentialType: 'Course Completion',
  },
];

export interface EducationItem {
  years: string;
  title: string;
  institution: string;
  location: string;
  description: string;
  coursework?: string[];
  current?: boolean;
}

export const EDUCATION: EducationItem[] = [
  {
    years: '2026 – 2030',
    title: 'BS Cyber Security',
    institution: 'Air University Islamabad (NCSA, E-9 Campus)',
    location: 'Islamabad, PK',
    description:
      'Majoring in Cyber Security with coursework in network security, ethical hacking, computer networks, and information security.',
    coursework: ['Network Security', 'Ethical Hacking', 'SOC Operations', 'Information Security'],
    current: true,
  },
  {
    years: '2024 – 2026',
    title: 'Intermediate (ICS — Computer Science)',
    institution: 'Superior College',
    location: 'M.B.DIN, PK',
    description: 'Built a strong academic foundation in computing, mathematics, and structured programming.',
  },
  {
    years: '2022 – 2024',
    title: 'Matriculation (Science)',
    institution: 'KRL Model College for Boys',
    location: 'Pakistan',
    description: 'Early groundwork in science, logic, and core technology principles.',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Hack The Holidays — CTF 2026',
    org: 'Peshawar Pentesters · Dec 26, 2026',
    description:
      'Participated in the online CTF tackling hands-on Web, API, and server-side security challenges (ID: HTH26-U6XD-8BCU).',
  },
  {
    title: 'OSINT From Zero — 2-Day Workshop',
    org: 'CyberSec Pakistan × APIsec U Pakistan · Dec 2026',
    description:
      'Completed practical training in Web OSINT, digital footprinting, SOCMINT, GEOINT, satellite imagery, and maritime & aviation intelligence.',
  },
  {
    title: 'Pakistan Cybersecurity Challenge 2026',
    org: 'Four-Day National Challenge',
    description:
      'Attended the four-day challenge, gaining hands-on exposure to cybersecurity practices and networking with industry professionals.',
  },
  {
    title: 'Nexus Defenders × NCCIA Digital Safety Workshop',
    org: 'Digital Safety Workshop',
    description:
      'Participated in the Digital Safety Workshop organised by Nexus Defenders in collaboration with NCCIA (National Cyber Crime Investigation Agency).',
  },
  {
    title: 'Thrive Institute of Wellness Development',
    org: 'Leadership & AI Ethics Workshop',
    description:
      'Completed the workshop "Sustainable Mental Health, Leadership and Responsible Use of AI".',
  },
];

export const DEMO_LOG_LINES = [
  { level: 'INFO', text: 'sensor online — monitoring endpoint logs' },
  { level: 'WARN', text: 'auth: 5 failed SSH logins from 185.220.101.4' },
  { level: 'ALERT', text: 'rule T1110 triggered: possible brute force' },
  { level: 'ACTION', text: 'triage: source IP isolated & rule tightened' },
  { level: 'DONE', text: 'incident note archived · case closed' },
];

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Laiba Farhat',
    role: 'Teacher',
    quote:
      'Abdullah explained a phishing attack flow to the whole class with clarity that beat any slideshow.',
  },
  {
    name: 'Laraib Javed',
    role: 'Teacher',
    quote:
      'Rare discipline for his stage. He documents every security lab and finding like a true analyst.',
  },
  {
    name: 'Syeda Areeba Fatima',
    role: 'Teacher',
    quote:
      'Consistently curious in network defense discussions and quick to connect theory with real incidents.',
  },
  {
    name: 'Yousaf Ur Rehman',
    role: 'Teacher',
    quote:
      'Brings strong problem-solving habits and genuine blue-team focus to every coursework challenge.',
  },
  {
    name: 'Muhammad Rabi',
    role: 'Classmate',
    quote:
      'His structured notes and lab walkthroughs helped our whole study group breeze through networking.',
  },
  {
    name: 'Muhammad Umar',
    role: 'CTF Teammate',
    quote:
      'Calm under pressure. He spotted the anomaly in the packet capture while the rest of us were still guessing.',
  },
  {
    name: 'Ahmad Raza',
    role: 'Friend',
    quote:
      'Ask him anything about Linux logs or threat hunting — chances are he already tested it in his home lab.',
  },
];
