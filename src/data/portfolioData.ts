export interface Review {
  clientName: string;
  clientRole: string;
  comment: string;
  rating: number;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  category: 'client' | 'personal' | 'ai-ml' | 'hackathon' | 'security-iot';
  reviews?: Review[];
}

export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  highlights: string[];
  certificateUrl?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  score?: string;
  period: string;
  credentialId?: string;
  badgeUrl?: string;
  certificateUrl?: string;
}

export interface School {
  name: string;
  location?: string;
  details?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  accentColor: string;
}

export const profileInfo = {
  name: "Sujeet Kansal",
  title: "Software Engineer & Cybersecurity Professional | Founder, BizFlows",
  shortIntro: "B.Tech Computer Science student specializing in Cybersecurity & AI, building production-grade SaaS systems, secure firewall solutions, and web architectures.",
  email: "kansalsujeetdps@gmail.com",
  phone: "+91 9917128864",
  github: "https://github.com/white-venom",
  linkedin: "https://linkedin.com/in/kansalsujeet5310",
  mainSite: "https://bizflows.in",
  resumeUrl: "/Sujeet_Kansal_Resume.pdf",
  cehBadgeUrl: "/ceh_badge.png",
  hobbies: [
    "Exploring ethical hacking & web security testing",
    "Reviewing and experimenting with tech gadgets",
    "Creative content creation and video editing",
    "Working on IoT projects and hardware integration",
    "Engaging in coding challenges and problem-solving",
    "Video games (strategy & simulation)"
  ]
};

export const education = {
  college: {
    degree: "B.Tech in Computer Science and Engineering",
    specialization: "Cybersecurity",
    institution: "Bennett University (The Times Group)",
    location: "Greater Noida, India",
    period: "2023 – 2027",
    cgpa: "7.54",
    status: "Current Year - 3rd Year (2025-2026)"
  },
  schools: [
    { name: "Lal Bahadur Shastri Senior Secondary School", location: "Kota" },
    { name: "Gurukul The School", location: "Ghaziabad", details: "High School Diploma" },
    { name: "Delhi Public School", location: "Hapur" }
  ]
};

export const achievements = [
  {
    title: "Smart India Hackathon (SIH) 2024",
    detail: "Secured 201st Rank among more than 800 teams nationwide in All India SIH 2024."
  }
];

export const experiences: Experience[] = [
  {
    role: "Software Developer Intern",
    company: "AFI Digital Services LLP",
    location: "Noida, India",
    period: "Feb 2026 – Present",
    highlights: [
      "Contributing to frontend and backend components of client-facing corporate web applications.",
      "Conducting vulnerability assessments aligned with OWASP Top 10 to identify and remediate security loopholes.",
      "Developing Python automation scripts for internal API workflows and data processing tasks."
    ]
  },
  {
    role: "Full Stack Development Intern",
    company: "Cognifyz IT Solutions",
    companyUrl: "https://www.cognifyz.com",
    location: "Remote",
    period: "May 2026 – Jun 2026",
    highlights: [
      "Successfully developed and optimized full-stack web applications using React and Node.js.",
      "Maintained clean coding standards, state management flows, and mobile-first responsive layouts.",
      "Earned internship completion certification (ID: CTI/A1/C358299) with recognition for dedication and attention to detail."
    ],
    certificateUrl: "/Cognifyz_Internship_Certificate.pdf"
  },
  {
    role: "Remote Technology Consultant",
    company: "CA Akanksha Shashank & Associates",
    companyUrl: "https://caakanksha.com",
    location: "Remote",
    period: "Jan 2026 – Present",
    highlights: [
      "Retained post-delivery for ongoing consulting, scaling server infrastructure and introducing secure role-based access.",
      "Optimized load times by 40% and improved Google Lighthouse SEO scores to 95+.",
      "Conducted security reviews and implemented robust API authorization policies."
    ]
  },
  {
    role: "Founder & Full-Stack Developer",
    company: "BizFlows Studio",
    companyUrl: "https://bizflows.in",
    location: "Remote",
    period: "Dec 2025 – Present",
    highlights: [
      "Founded a freelance web development venture; acquired and delivered 2 paid client projects using AI-assisted workflows.",
      "Engineered bespoke solutions for clients using modern tech stacks (React, Vite, Node, Tailwind).",
      "Accelerated development workflows to deliver complex features ahead of schedule."
    ]
  }
];

export const certifications: Certification[] = [
  {
    title: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    period: "Feb 2026",
    credentialId: "ECC1463920857",
    badgeUrl: "/certificates/EC-Council - Certified Ethical Hacker (CEH).jpg",
    certificateUrl: "/certificates/ECC CEH Certificate.pdf"
  },
  {
    title: "Programming in C++ Hands-on Introduction (Specialization)",
    issuer: "Codio / Coursera",
    period: "Nov 2024",
    certificateUrl: "/certificates/Codio - Programming in C++ Hands-on Introduction (Specialization).jpeg"
  },
  {
    title: "Object-Oriented C++: Inheritance and Encapsulation",
    issuer: "Codio",
    period: "Nov 2024",
    credentialId: "9MHA4LDPEOKW",
    certificateUrl: "/certificates/Codio - OOP C++ Inheritance and Encapsulation.jpeg"
  },
  {
    title: "C++ Object Basics: Functions, Recursion, and Objects",
    issuer: "Codio",
    period: "Nov 2024",
    certificateUrl: "/certificates/Codio - C++ Object Basics Functions Recursion and Objects.jpeg"
  },
  {
    title: "C++ Basic Structures: Vectors, Pointers, Strings, Files",
    issuer: "Codio",
    period: "Nov 2024",
    certificateUrl: "/certificates/Codio - C++ Basic Structures Vectors Pointers Strings Files.jpeg"
  },
  {
    title: "C++ Basics: Selection and Iteration",
    issuer: "Codio",
    period: "Nov 2024",
    certificateUrl: "/certificates/Codio - C++ Basics Selection and Iteration.jpeg"
  },
  {
    title: "Object-Oriented Data Structures in C++",
    issuer: "University of Illinois Urbana-Champaign",
    period: "Dec 2024",
    certificateUrl: "/certificates/Illinois - Object-Oriented Data Structures in C++.jpeg"
  },
  {
    title: "Impactful Communication",
    issuer: "Infosys Springboard",
    period: "Oct 2025",
    certificateUrl: "/certificates/Impactful Communication.pdf"
  },
  {
    title: "Public Speaking",
    issuer: "Infosys Springboard",
    period: "Oct 2025",
    certificateUrl: "/certificates/Public Speaking.pdf"
  },
  {
    title: "Business Intelligence & Analytics (Elite)",
    issuer: "NPTEL / IIT Madras",
    score: "78%",
    period: "Jan – Apr 2026",
    credentialId: "NPTEL26CS64S262602698",
    certificateUrl: "/certificates/BIA Certificate.pdf"
  },
  {
    title: "Introduction to Information Retrieval (Elite)",
    issuer: "NPTEL / IISER Kolkata & IIT Madras",
    score: "68%",
    period: "Jan – Apr 2026",
    credentialId: "NPTEL26CS13S962600487",
    certificateUrl: "/certificates/IIR Certificate.pdf"
  },
  {
    title: "Blockchain and its Applications (Elite)",
    issuer: "NPTEL / IIT Kharagpur",
    score: "62%",
    period: "Jan – Apr 2026",
    credentialId: "NPTEL26CS34S762600371",
    certificateUrl: "/certificates/Blockchain Certificate.pdf"
  },
  {
    title: "Network Defense (Verified Badge)",
    issuer: "Cisco Networking Academy",
    period: "2025",
    badgeUrl: "/certificates/Network Defense.png",
    certificateUrl: "/certificates/Cisco - Network Defense.jpg"
  },
  {
    title: "Introduction to Cybersecurity (Verified Badge)",
    issuer: "Cisco Networking Academy",
    period: "2025",
    badgeUrl: "/certificates/Intro to Cybersecurity.png",
    certificateUrl: "/certificates/Cisco - Introduction to Cybersecurity.jpg"
  },
  {
    title: "Learn Bug Bounty Hunting & Web Security Testing From Scratch",
    issuer: "Udemy",
    period: "2024",
    certificateUrl: "/certificates/Udemy - Bug Bounty Hunting and Web Security Testing (v2).jpg"
  },
  {
    title: "Learn Ethical Hacking From Scratch",
    issuer: "Udemy",
    period: "2024",
    certificateUrl: "/certificates/Udemy - Learn Ethical Hacking From Scratch 2024 (v2).jpg"
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM",
    period: "2025",
    certificateUrl: "/certificates/AI Certificate.pdf"
  },
  {
    title: "Databases & SQL for Data Science with Python",
    issuer: "IBM",
    period: "2025",
    certificateUrl: "/certificates/IBM - Databases and SQL for Data Science with Python.jpeg"
  },
  {
    title: "Data Visualization with R",
    issuer: "IBM",
    period: "2025",
    certificateUrl: "/certificates/IBM - Data Visualization with R.jpeg"
  },
  {
    title: "Design Thinking & Innovation (DTI)",
    issuer: "NPTEL / College",
    period: "2025",
    certificateUrl: "/certificates/DTI Certificate.pdf"
  },
  {
    title: "Design and Analysis of Algorithms",
    issuer: "Bennett University / CSE Audited",
    period: "2025",
    certificateUrl: "/certificates/DAA Certificate.pdf"
  },
  {
    title: "Operating Systems Architecture",
    issuer: "Bennett University / CSE Audited",
    period: "2025",
    certificateUrl: "/certificates/OS Certificate.pdf"
  }
];

export const projects: Project[] = [
  {
    id: "certvault",
    title: "CertVault",
    subtitle: "Secure Certificate Repository (Hackaccino Hackathon - Top Team)",
    description: "A platform built during the Hackaccino Hackathon that allows users to securely upload, verify, and manage digital certificates from platforms like Coursera/Udemy, creating a verified profile link for recruiters.",
    details: [
      "Developed secure OTP-based user authentication and verified profile sharing.",
      "Engineered flexible backend file handling supporting .pdf, .jpg, .png, .pem, and .cert files.",
      "Achieved a position among the top team finalists, validating usability and concept integrity."
    ],
    techStack: ["React.js", "Node.js", "Express", "OTP Auth", "File Upload API", "Tailwind CSS"],
    githubUrl: "https://github.com/white-venom",
    category: "hackathon"
  },
  {
    id: "netshield",
    title: "NetShield Firewall",
    subtitle: "Python-Based Linux Host Firewall",
    description: "A lightweight, Python-based host-level Linux firewall tool built to allow easy blocking, unblocking, and filtering of distraction/dangerous domains by managing hosts file configurations and DNS cache flushing.",
    details: [
      "Enables parental control and workplace productivity by restricting specific domains.",
      "Blocks/unblocks websites instantly by editing the /etc/hosts file with safe routing configurations.",
      "Includes instant DNS cache flushing features to ensure configurations apply globally on the host OS."
    ],
    techStack: ["Python", "Linux System API", "DNS Utilities", "Shell Scripting"],
    githubUrl: "https://github.com/white-venom",
    category: "personal"
  },
  {
    id: "caakanksha",
    title: "CA Akanksha Portal",
    subtitle: "Full-Stack CA Firm Portal & CMS",
    description: "A secure, client-facing Chartered Accountant portal featuring role-based access control (RBAC), secure document uploads, and Gemini AI-powered automated SEO blog generation.",
    details: [
      "Implemented a secure client dashboard with document upload and tracking.",
      "Developed a custom CMS allowing one-click automated SEO blog drafts generated via Gemini API.",
      "Constructed strict role-based access control protecting confidential financial documents."
    ],
    techStack: ["React", "Express", "Node.js", "Gemini API", "Supabase", "Tailwind CSS"],
    liveUrl: "https://caakanksha.com",
    category: "client",
    reviews: [
      {
        clientName: "Akanksha Shashank",
        clientRole: "Founder, CA Akanksha & Associates",
        comment: "Sujeet built a brilliant portal for our firm. Our clients can now upload their files securely, and the AI blog generator saves us hours of content writing every week. Exceptional engineering!",
        rating: 5
      }
    ]
  },
  {
    id: "xcplllp",
    title: "XCPL Corporate Platform",
    subtitle: "Enterprise Portal & Scheduling Hub",
    description: "A premium corporate web platform integrated with an AI-powered conversational chatbot, automated Google Calendar client booking, and Razorpay payment gateway integrations.",
    details: [
      "Built a custom client intake chatbot powered by generative AI models.",
      "Integrated Google Calendar API to allow real-time appointment scheduling synchronized across teams.",
      "Set up seamless Razorpay payments for automated deposit and invoice collection."
    ],
    techStack: ["React", "Vite", "Razorpay API", "Google Calendar API", "Tailwind CSS"],
    liveUrl: "https://xcplllp.com",
    category: "client",
    reviews: [
      {
        clientName: "Corporate Client",
        clientRole: "Operations Lead, XCPL LLP",
        comment: "The booking and payment system works flawlessly. Our customer onboarding has become fully automated, letting us focus on core operations. Highly recommend Sujeet's full-stack expertise.",
        rating: 5
      }
    ]
  },
  {
    id: "vantix",
    title: "Vantix Trading Bot",
    subtitle: "Automated Algorithmic Trading Bot",
    description: "A full-stack algorithmic trading bot executing and backtesting trading strategies on live National Stock Exchange (NSE) data using technical analysis indicators.",
    details: [
      "Implements 6 concurrent trading strategies including Opening Range Breakout (ORB), VWAP Mean Reversion, and EMA Crossover.",
      "Features a robust paper trading engine with SQLite state tracking and real-time PnL monitoring.",
      "Integrates Gemini AI to perform real-time sentiment analysis on market news to filter high-probability entries."
    ],
    techStack: ["Python", "FastAPI", "Next.js", "SQLite", "TA-Lib", "Yahoo Finance API"],
    githubUrl: "https://github.com/white-venom",
    category: "personal",
    reviews: [
      {
        clientName: "Market Analyst (Beta Tester)",
        clientRole: "Quant Researcher",
        comment: "The latency on signal processing is extremely low. Backtesting ORB strategies on live NSE data with position-sizing rules worked perfectly. Outstanding logic structure.",
        rating: 5
      }
    ]
  },
  {
    id: "resumetrics",
    title: "Resumetrics Classifier",
    subtitle: "AI-Powered Resume Classifier (React & R-Engine)",
    description: "An AI-powered CV checker designed to simplify resume screening. Evaluates resume grammar, layout, and content quality using a dynamic NLP classification engine.",
    details: [
      "Features a real-time feedback parser built with React.js frontend.",
      "Utilizes an advanced resume classifier to score and tag talent categories.",
      "Constructed a comparison engine offering actionable text optimization tips for job-seekers."
    ],
    techStack: ["React.js", "R-Engine", "NLP", "Text Processing APIs"],
    githubUrl: "https://github.com/white-venom",
    category: "ai-ml"
  },
  {
    id: "rubberducky",
    title: "USB Rubber Ducky & iOS Breaker",
    subtitle: "ATtiny85 Pentesting Payloads",
    description: "Custom hardware penetration testing payloads designed on ATtiny85 microcontrollers, simulating keyboard injections (Rubber Ducky) and executing iOS passcode brute-forcing benchmarks.",
    details: [
      "Programmed Keystroke Injection payloads simulating human typing speeds on target operating systems.",
      "Built a hardware-level iOS 4-Digit Passcode Breaker for mobile device security analysis.",
      "Engineered IoT WiFi Cloner & Blocker utilities utilizing ESP32 camera streaming and network testing modules."
    ],
    techStack: ["ATtiny85", "C / C++", "ESP32 SDK", "Hardware Security", "Pentesting Tools"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "localfirewall",
    title: "Intrusion Detection Firewall",
    subtitle: "NFTables & Snort Network Security",
    description: "A custom network security firewall and intrusion detection system (IDS) configured on Linux servers to defend against unauthorized penetration scans.",
    details: [
      "Deployed automated packet-filtering firewalls using IPTables and NFTables.",
      "Created custom alert rules inside Snort to flag Nmap scans, SQL injection attempts, and network threats.",
      "Configured automated security reports based on log file analysis."
    ],
    techStack: ["NFTables", "Snort IDS", "Linux Security", "Network Forensics"],
    category: "security-iot"
  },
  {
    id: "xenelasia",
    title: "Xenelasia Group",
    subtitle: "Strategic Advisory & Technology Firm Website",
    description: "A modern corporate site for a strategic advisory firm spanning digital marketing, virtual CFO services, AI automation, and cyber security consulting, built with an AI-assisted content layer for client intake.",
    details: [
      "Built a fast, modern marketing site on React 19 and Vite for a multi-service advisory firm.",
      "Integrated Gemini AI for dynamic content generation and Razorpay for service payments.",
      "Structured the site to clearly separate four distinct service lines for enterprise clients."
    ],
    techStack: ["React 19", "Vite", "TypeScript", "Gemini API", "Razorpay"],
    category: "client"
  },
  {
    id: "inkandcotton",
    title: "Ink & Cotton Club",
    subtitle: "Scrollytelling Brand Experience for a Textile Label",
    description: "A premium, animation-led landing page for a textile/fashion brand, built around a single scroll-driven narrative instead of static sections — the same scrollytelling approach used to redesign this portfolio.",
    details: [
      "Designed a lightweight React + Vite build optimized purely for scroll-triggered storytelling.",
      "Produced and integrated custom video/photo assets to support the narrative pacing.",
      "Kept the dependency footprint minimal to maintain smooth scroll performance on mobile."
    ],
    techStack: ["React", "Vite", "Scroll-Driven Animation", "Tailwind CSS"],
    category: "client"
  },
  {
    id: "einsteinsys",
    title: "EINSTEIN.sys",
    subtitle: "Red-Team Security AI Console",
    description: "An AI-powered security analysis console that pairs local LLMs with Gemini for live reconnaissance and exploitation research — the same flagship engine referenced as BizFlows' advanced backend tooling.",
    details: [
      "Built multi-session chat with switchable local Ollama models and a Gemini fallback, plus AI-assisted prompt enhancement.",
      "Added RAG over a codebase with a local ChromaDB vector store and hybrid Ollama/Gemini embeddings, streamed over SSE.",
      "Rendered an interactive react-three-fiber console UI on top of a FastAPI backend handling model orchestration."
    ],
    techStack: ["React 19", "FastAPI", "Ollama", "ChromaDB", "LangChain", "Gemini API"],
    category: "ai-ml"
  },
  {
    id: "stir",
    title: "STIR",
    subtitle: "AI-Powered Scan, Test, Interview & Recruit Platform",
    description: "A full-stack recruiting platform that parses resumes, scores candidates with AI, and generates tailored interview questions to speed up technical hiring pipelines.",
    details: [
      "Built resume parsing for PDF/DOCX using PyMuPDF and python-docx with structured field extraction.",
      "Used Gemini AI to score and rank candidates and auto-generate role-specific interview questions.",
      "Shipped a FastAPI backend with MongoDB storage and a React frontend, containerized with Docker."
    ],
    techStack: ["FastAPI", "MongoDB", "Gemini API", "React", "Docker"],
    category: "ai-ml"
  },
  {
    id: "jarvis",
    title: "Jarvis",
    subtitle: "Multimodal Voice Assistant with Intruder Sentry Mode",
    description: "A Python voice assistant combining conversational AI, face recognition, and wake-word detection, including an automated 'Sentry Mode' that detects intruders via webcam and pushes real-time alerts.",
    details: [
      "Integrated Gemini for conversation, Porcupine for wake-word triggering, and ElevenLabs for natural TTS responses.",
      "Built face recognition with MediaPipe for authorized-user detection and Google Drive integration for data sync.",
      "Engineered 'Sentry Mode': automated camera-based intruder detection with instant Pushbullet push alerts."
    ],
    techStack: ["Python", "Gemini API", "MediaPipe", "Porcupine", "ElevenLabs", "Pushbullet API"],
    category: "security-iot"
  },
  {
    id: "naukrikhoj",
    title: "NaukriKhoj",
    subtitle: "AI Job & Internship Console (CV-Graded Pipeline)",
    description: "A personal job-hunting platform that reads live job boards, grades every posting against your CV with Gemini, tailors CV and cover letter for the strong matches, and tracks each application to an outcome — with a human approval gate before anything is sent.",
    details: [
      "Architected 52 API routes over a 22-model Prisma/Postgres schema, ingesting eight job sources with cross-scan de-duplication.",
      "Used Gemini to grade every posting A–F against a parsed CV and generate source-cited, tailored application documents.",
      "Integrated Gmail reply detection and Google Calendar scheduling; shipped as a Next.js 14 PWA with lint/type/test CI."
    ],
    techStack: ["Next.js 14", "TypeScript", "Prisma", "Postgres", "Gemini API", "Tailwind CSS"],
    githubUrl: "https://github.com/white-venom",
    category: "ai-ml"
  },
  {
    id: "securekro",
    title: "SecureKro",
    subtitle: "Real-Time Family Safety & Location Platform",
    description: "A full-stack Android + FastAPI platform for real-time family location sharing, geofenced safe zones, and location history, with a three-role JWT hierarchy (Super Admin / Parent / Child) and a one-tap emergency SOS.",
    details: [
      "Built a Kotlin / Jetpack Compose (MVVM) app with a foreground location service, Room offline cache, and Google Maps.",
      "Engineered a FastAPI + WebSocket backend that streams live locations and pushes server-side geofence-breach alerts.",
      "Added a real-time Emergency SOS: a child's single tap pushes a critical, buffered alert to the parent with last-known location."
    ],
    techStack: ["Kotlin", "Jetpack Compose", "FastAPI", "WebSockets", "Room", "Redis"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "ironclad",
    title: "IronClad",
    subtitle: "Pose-Verified Discipline Enforcer (Android)",
    description: "A fully-offline Android app that gamifies a daily routine behind hard-to-cheat gates — a full-screen alarm you can only silence with ML-Kit pose-verified push-ups, followed by QR-scan and Wi-Fi-drop checkpoints, all tracked as an RPG.",
    details: [
      "Implemented push-up rep counting with ML Kit Pose Detection plus accelerometer verification to reject shake / tap cheats.",
      "Built full-screen overlay alarms via AlarmManager and SYSTEM_ALERT_WINDOW that survive home / back / app-switch.",
      "Persisted streaks, XP, and session logs offline in Room; Wi-Fi-drop detection confirms genuine cycling sessions."
    ],
    techStack: ["Kotlin", "ML Kit Pose", "AlarmManager", "SensorManager", "Room"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "multimodal",
    title: "Multimodal Sentiment Analysis",
    subtitle: "BERT + ResNet-50 Fusion Classifier",
    description: "A deep-learning model that fuses a BERT text encoder with a ResNet-50 image encoder to classify sentiment from text and image jointly — catching the cases where the picture carries the signal the caption hides.",
    details: [
      "Fused 768-d BERT and 2048-d ResNet-50 feature vectors into a joint Positive / Neutral / Negative classification head.",
      "Swapped the ResNet classification layer for an identity layer to extract visual features for late fusion.",
      "Trained in Colab and packaged a runnable, end-to-end inference demo for local use."
    ],
    techStack: ["PyTorch", "BERT", "ResNet-50", "Transformers", "Python"],
    githubUrl: "https://github.com/white-venom",
    category: "ai-ml"
  },
  {
    id: "minipython",
    title: "Python Lab Collection",
    subtitle: "Games, Computer Vision & Automation Tooling",
    description: "A collection of four finished, runnable Python builds: Snake and Flappy Bird (with playable web builds), an OpenCV face-detection tool, and TYPEX Pro — a tactical auto-typer with turbo, natural, and stealth modes.",
    details: [
      "Shipped two Pygame arcade games compiled to browser-playable web builds with sound and persistent high scores.",
      "Built real-time and image-based face detection on OpenCV Haar cascades.",
      "Engineered TYPEX Pro, a CustomTkinter automation tool with human-like typing patterns and randomized stealth delays."
    ],
    techStack: ["Python", "Pygame", "OpenCV", "CustomTkinter", "PyAutoGUI"],
    githubUrl: "https://github.com/white-venom",
    category: "personal"
  },
  {
    id: "chess-engine",
    title: "Chess Engine",
    subtitle: "Playable chess with an alpha-beta AI",
    description: "A chess engine you play in the browser — legal move generation from scratch (verified with perft: 20/400/8902 at depths 1–3), an alpha-beta search opponent with a piece-square evaluation, and a plain-JS board. No libraries.",
    details: [
      "Wrote full legal move generation including castling, en passant, promotion and pins; verified against known perft node counts.",
      "Built a negamax + alpha-beta AI with capture-first move ordering and a material/piece-square evaluation.",
      "Zero dependencies — the whole thing is three script tags and a bit of CSS."
    ],
    techStack: ["JavaScript", "Alpha-Beta", "Canvas/DOM"],
    liveUrl: "https://white-venom.github.io/chess-engine/",
    githubUrl: "https://github.com/white-venom/chess-engine",
    category: "personal"
  },
  {
    id: "pathfinding",
    title: "Pathfinding Visualizer",
    subtitle: "BFS · Dijkstra · A* · Greedy, animated",
    description: "Draw walls, drag the endpoints, and watch four search algorithms find their way across a grid — with a live count of how many cells each one explores, so the value of a heuristic is obvious.",
    details: [
      "Implemented BFS, Dijkstra, A* and greedy best-first over one code path with a binary-heap frontier.",
      "On an open grid A* explores a fraction of BFS for the same optimal path; verified path-optimality in tests.",
      "Pure DOM grid with animated frontier/visited/path states."
    ],
    techStack: ["JavaScript", "A* / Dijkstra", "Binary Heap"],
    liveUrl: "https://white-venom.github.io/pathfinding-visualizer/",
    githubUrl: "https://github.com/white-venom/pathfinding-visualizer",
    category: "personal"
  },
  {
    id: "rubiks-cube",
    title: "Rubik's Cube",
    subtitle: "Interactive 3D cube (Three.js)",
    description: "A 3D Rubik's cube you can turn face-by-face with the mouse or keyboard, scramble, and solve — built on a real face-turn engine that re-parents and bakes cubie transforms so nothing drifts.",
    details: [
      "27-cubie model; face turns pivot the nine cubies of a layer, animate, then bake the transform back to the grid.",
      "Queued moves, scramble + playback solve, mouse-orbit and keyboard controls.",
      "Rendered with Three.js; move engine hand-written."
    ],
    techStack: ["Three.js", "JavaScript", "3D / WebGL"],
    liveUrl: "https://white-venom.github.io/rubiks-cube/",
    githubUrl: "https://github.com/white-venom/rubiks-cube",
    category: "personal"
  },
  {
    id: "sorting-viz",
    title: "Sorting Visualizer",
    subtitle: "Six algorithms, comparison/swap counters",
    description: "Quick, merge, heap, bubble, insertion and selection sort racing on the same bars, with a running count of comparisons and swaps — the honest way to feel O(n log n) vs O(n²).",
    details: [
      "Each algorithm is an async routine over a shared array with a cancellable run loop.",
      "Comparison/swap counters make the complexity difference tangible.",
      "All six checked against Array.sort on random inputs; plain canvas, no libraries."
    ],
    techStack: ["JavaScript", "Canvas", "Algorithms"],
    liveUrl: "https://white-venom.github.io/sorting-visualizer/",
    githubUrl: "https://github.com/white-venom/sorting-visualizer",
    category: "personal"
  },
  {
    id: "mini-sheet",
    title: "Mini Spreadsheet",
    subtitle: "A real formula engine in the browser",
    description: "A small spreadsheet that understands formulas — cell references, ranges, arithmetic and functions — and recomputes every dependent cell in the correct order when you edit, with circular references caught instead of hanging.",
    details: [
      "Recursive-descent formula parser → AST; dependencies extracted and topologically sorted (Kahn's) before evaluation.",
      "Cycle detection (#CYCLE!), #DIV/0!, error propagation; DOM-free engine that's unit-tested in node.",
      "SUM/AVERAGE/MIN/MAX/COUNT, ranges, inline editing, keyboard nav, localStorage."
    ],
    techStack: ["JavaScript", "Parser / AST", "Topological Sort"],
    liveUrl: "https://white-venom.github.io/mini-spreadsheet/",
    githubUrl: "https://github.com/white-venom/mini-spreadsheet",
    category: "personal"
  },
  {
    id: "tiny-interpreter",
    title: "spark — a Tiny Language",
    subtitle: "Lexer, parser & tree-walking interpreter",
    description: "A small dynamically-typed programming language that runs in the browser — write code, run it. A real lexer → recursive-descent parser → tree-walking interpreter, with variables, control flow, and first-class functions that support closures and recursion.",
    details: [
      "Recursive-descent parser with precedence climbing; environment-chain scoping; closures capture their defining scope.",
      "`return` unwinds via exceptions and a step-counter turns infinite loops into a clean error instead of a frozen tab.",
      "DOM-free interpreter unit-tested in node (arithmetic, recursion, closures, error cases)."
    ],
    techStack: ["JavaScript", "Lexer / Parser", "Interpreter"],
    liveUrl: "https://white-venom.github.io/tiny-interpreter/",
    githubUrl: "https://github.com/white-venom/tiny-interpreter",
    category: "personal"
  },
  {
    id: "regex-engine",
    title: "Regex Engine",
    subtitle: "Thompson NFA — linear-time, no backtracking",
    description: "A regular-expression engine built from scratch on a Thompson NFA, with a live match highlighter. It never touches the built-in RegExp — and because it walks an NFA instead of backtracking, patterns like (a*)*b that hang other engines match instantly.",
    details: [
      "Tokenize → shunting-yard to postfix → Thompson construction → linear-time subset simulation.",
      "Supports literals, ., character classes, |, groups, and * + ? quantifiers.",
      "Engine is DOM-free and unit-tested against JavaScript's own RegExp; the pathological (a*)*b case stays ~1ms."
    ],
    techStack: ["JavaScript", "NFA / Automata", "Compilers"],
    liveUrl: "https://white-venom.github.io/regex-engine/",
    githubUrl: "https://github.com/white-venom/regex-engine",
    category: "personal"
  },
  {
    id: "neural-net",
    title: "Neural Net Playground",
    subtitle: "Autograd + MLP from scratch, live training",
    description: "A neural network that trains in the browser with no ML libraries — a hand-written reverse-mode autograd engine and an MLP on top. Pick a 2D dataset and watch the decision boundary bend to fit as it learns.",
    details: [
      "Reverse-mode automatic differentiation (micrograd-style): every value remembers its op, .backward() walks the graph.",
      "MLP (neuron → layer → network) built purely on the autograd; standard SGD training loop.",
      "Gradient-checked against finite differences and shown to actually learn XOR in the tests."
    ],
    techStack: ["JavaScript", "Autograd / Backprop", "Neural Networks"],
    liveUrl: "https://white-venom.github.io/neural-net-playground/",
    githubUrl: "https://github.com/white-venom/neural-net-playground",
    category: "ai-ml"
  },
  {
    id: "huffman",
    title: "Huffman Coding",
    subtitle: "Compression, visualized",
    description: "Type text and watch it compress — the code table, the encoded bit-string, the bits saved, and the Huffman tree the codes came from. Frequent characters get short codes, rare ones long, so typical text ends up 40–60% smaller.",
    details: [
      "Greedy tree construction (repeatedly merge the two least-frequent nodes) → prefix codes → encode/decode.",
      "Live SVG of the tree; a running check that the bits decode back exactly.",
      "DOM-free engine round-trip tested in node, including single-symbol and one-character edge cases."
    ],
    techStack: ["JavaScript", "Greedy / Trees", "SVG"],
    liveUrl: "https://white-venom.github.io/huffman-coding/",
    githubUrl: "https://github.com/white-venom/huffman-coding",
    category: "personal"
  },
  {
    id: "game-of-life",
    title: "Game of Life",
    subtitle: "Conway's cellular automaton",
    description: "Conway's Game of Life — draw cells, stamp patterns like the Gosper glider gun, and watch complex behaviour emerge from four tiny rules. The grid wraps at the edges.",
    details: [
      "Toroidal grid on a Uint8Array with double-buffered stepping — no per-cell allocation.",
      "Draw with the mouse, stamp patterns (glider, LWSS, pulsar, glider gun), randomise.",
      "Rules verified in a node test: a block stays put, a blinker oscillates, a glider translates by (1,1)."
    ],
    techStack: ["JavaScript", "Cellular Automata", "Canvas"],
    liveUrl: "https://white-venom.github.io/game-of-life/",
    githubUrl: "https://github.com/white-venom/game-of-life",
    category: "personal"
  },
  {
    id: "boids",
    title: "Boids",
    subtitle: "Emergent flocking simulation",
    description: "A flocking simulation where a whole flock emerges from three simple per-bird rules — separation, alignment, cohesion — with no leader. Tune the forces and push the flock around with the mouse.",
    details: [
      "Reynolds' 1986 model: each boid steers by neighbours inside its perception radius; forces summed and capped.",
      "Tunable rule weights, mouse attract/repel, motion trails.",
      "Plain canvas; the flock is emergent, not scripted."
    ],
    techStack: ["JavaScript", "Simulation", "Canvas"],
    liveUrl: "https://white-venom.github.io/boids-flocking/",
    githubUrl: "https://github.com/white-venom/boids-flocking",
    category: "personal"
  },
  {
    id: "markdown-editor",
    title: "Markdown Editor",
    subtitle: "Live editor with a from-scratch parser",
    description: "A live Markdown editor — type on the left, rendered on the right. The Markdown-to-HTML converter is written by hand (no marked/showdown): headings, lists, blockquotes, fenced code, emphasis, links and images.",
    details: [
      "Block + inline parser; escapes HTML before inserting its own tags, so pasted markup is inert (no XSS).",
      "Code spans are extracted first so ** inside `code` isn't turned into bold.",
      "DOM-free converter unit-tested in node; editor has live preview, word count, copy-HTML, localStorage."
    ],
    techStack: ["JavaScript", "Parsing", "DOM"],
    liveUrl: "https://white-venom.github.io/markdown-editor/",
    githubUrl: "https://github.com/white-venom/markdown-editor",
    category: "personal"
  },
  {
    id: "fractal-explorer",
    title: "Fractal Explorer",
    subtitle: "Zoomable Mandelbrot set",
    description: "Zoom endlessly into the Mandelbrot set. Every pixel is a point in the complex plane, coloured by how long z stays bounded under z → z² + c — all the infinite structure falls out of that one iteration.",
    details: [
      "Per-pixel escape-time rendering straight into an ImageData buffer; smooth colouring removes the banding.",
      "Zoom-to-cursor, drag-to-pan, adjustable iteration detail, colour palettes.",
      "Plain canvas — no WebGL, just the arithmetic."
    ],
    techStack: ["JavaScript", "Complex Math", "Canvas"],
    liveUrl: "https://white-venom.github.io/fractal-explorer/",
    githubUrl: "https://github.com/white-venom/fractal-explorer",
    category: "personal"
  },
  {
    id: "raycaster",
    title: "Raycaster",
    subtitle: "Fake 3D from a 2D grid (Wolfenstein-style)",
    description: "A first-person raycasting engine — the trick id Software used in Wolfenstein 3D. The world is a flat 2D grid, but one ray per screen column turns it into rooms and corridors you can walk through with WASD.",
    details: [
      "DDA ray-march per column to the nearest wall; wall-stripe height is inverse to distance.",
      "Fisheye correction via cos(rayAngle − playerAngle) and side shading for depth; live minimap.",
      "No 3D library — grid, trigonometry, and a lot of vertical rectangles."
    ],
    techStack: ["JavaScript", "Raycasting", "Canvas"],
    liveUrl: "https://white-venom.github.io/raycaster/",
    githubUrl: "https://github.com/white-venom/raycaster",
    category: "personal"
  },
  {
    id: "text-diff",
    title: "Text Diff",
    subtitle: "LCS line diff, like git",
    description: "Paste two versions of some text and see the minimal set of changes — added lines in green, removed in red — computed with a longest-common-subsequence table, the same idea behind git diff.",
    details: [
      "LCS-length DP over the two line arrays, then a walk that emits the smallest add/delete sequence.",
      "Only genuinely changed lines get marked — not everything after the first difference.",
      "DOM-free engine unit-tested in node, including a check that applying the diff reconstructs the new text."
    ],
    techStack: ["JavaScript", "Dynamic Programming", "LCS"],
    liveUrl: "https://white-venom.github.io/text-diff/",
    githubUrl: "https://github.com/white-venom/text-diff",
    category: "personal"
  },
  {
    id: "sudoku",
    title: "Sudoku Solver",
    subtitle: "Backtracking solver + generator",
    description: "Type in a Sudoku and solve it, or generate a fresh one — and with animate on, watch the depth-first search guess digits and back out of dead ends in real time.",
    details: [
      "Backtracking with row/column/box constraint pruning; even the hardest puzzles solve instantly.",
      "Animated step-replay of the search, plus a puzzle generator (fill a board, then remove clues).",
      "DOM-free solver tested in node against a known puzzle, a very hard one, and an empty board."
    ],
    techStack: ["JavaScript", "Backtracking", "Constraint Search"],
    liveUrl: "https://white-venom.github.io/sudoku-solver/",
    githubUrl: "https://github.com/white-venom/sudoku-solver",
    category: "personal"
  },
  {
    id: "verlet",
    title: "Verlet Physics",
    subtitle: "Cloth & rope from points and sticks",
    description: "A physics sandbox with no physics library — cloth, rope, nets and bridges built from Verlet-integrated points and distance-constraint sticks. Drag the fabric, or switch to the cut tool and slice it.",
    details: [
      "Verlet integration: a point stores its previous position, so velocity is implicit and the step is a couple of lines.",
      "Sticks are distance constraints, solved a few times per frame for stiffness; some points pinned so gravity has something to pull on.",
      "Drag and a segment-intersection cut tool; plain canvas."
    ],
    techStack: ["JavaScript", "Physics / Verlet", "Canvas"],
    liveUrl: "https://white-venom.github.io/verlet-physics/",
    githubUrl: "https://github.com/white-venom/verlet-physics",
    category: "personal"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Cybersecurity",
    skills: ["Ethical Hacking (CEH)", "OWASP Top 10", "Vulnerability Assessments", "Penetration Testing", "Snort IDS / Wireshark", "Burp Suite / Nmap", "Metasploit / Kali Linux", "NFTables / IPTables Firewalls"],
    accentColor: "border-emerald-500/30 text-emerald-400 text-shadow-emerald"
  },
  {
    title: "Languages & Core",
    skills: ["Python", "Java", "C++ / DSA", "SQL (MySQL/SQLite)", "R (Data Visualization)", "TypeScript / JavaScript"],
    accentColor: "border-cyan-500/30 text-cyan-400 text-shadow-cyan"
  },
  {
    title: "Web & Integrations",
    skills: ["React.js (Vite / Next.js)", "HTML5 / CSS3", "Express", "Node.js", "FastAPI", "Razorpay / Gemini AI APIs", "Google Calendar API", "Supabase / Vercel"],
    accentColor: "border-blue-500/30 text-blue-400 text-shadow-blue"
  },
  {
    title: "Hardware, AI & Tools",
    skills: ["ESP32 / IoT Development", "ATtiny85 microcontrollers", "TensorFlow Machine Learning", "Git / GitHub", "Docker", "Linux / Raspberry Pi", "After Effects", "Premiere Pro Video Editing"],
    accentColor: "border-purple-500/30 text-purple-400 text-shadow-purple"
  }
];
