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
  featured?: boolean;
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
  title: "Full-Stack Engineer & Certified Ethical Hacker",
  shortIntro: "B.Tech Computer Science student specializing in Cybersecurity & AI, building production-grade SaaS systems, secure firewall solutions, and web architectures.",
  email: "kansalsujeetdps@gmail.com",
  phone: "+91 9917128864",
  github: "https://github.com/white-venom",
  linkedin: "https://linkedin.com/in/kansalsujeet5310",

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
    sgpa: "9.16",
    status: "Current Year - 4th Year, 7th Semester"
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
      "Developing Python automation scripts for internal API workflows and data processing tasks.",
      "Internship extended by a further six months from Aug 2026 on the strength of performance, with a pre-placement offer on the table."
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
    role: "Freelance Full-Stack Developer",
    company: "Independent",
    location: "Remote",
    period: "Dec 2025 – Present",
    highlights: [
      "Delivering production websites and portals for paying clients across chartered accountancy, legal, government supply, automotive and D2C food.",
      "Six client sites live and in use: caakanksha.com, taxamc.com, revvmotiv.com, gayatrienterprises.in, thehealthmantra.com and inkandcottonclub.com.",
      "Owning each engagement end to end — scoping, build, deployment, SEO and post-launch maintenance — including a Laravel admin so clients manage their own content."
    ]
  },
  {
    role: "Cyber Security & Ethical Hacking Intern",
    company: "SparkIIT",
    location: "Remote",
    period: "Aug 2025 – Sep 2025",
    highlights: [
      "Completed a 46-day project-based internship in cyber security and ethical hacking.",
      "Worked hands-on with reconnaissance, vulnerability assessment and exploitation tooling in a controlled lab environment.",
      "Operated under a formal code of conduct, confidentiality and data-protection agreement covering all engagement material."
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
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy (via Bennett University)",
    period: "Aug 2025",
    credentialId: "8340561d-e2c8-4cad-adc7-bad99257988d",
    certificateUrl: "/certificates/Cisco - Getting Started with Cisco Packet Tracer.pdf"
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
    id: "taxamc",
    title: "TaxAMC",
    subtitle: "Online CA Practice — GST, ITR & Audit Portal",
    description: "A client-acquisition site for a chartered accountancy practice covering GST filing, income-tax returns and audit services, with an AI-assisted content layer for service explanations and enquiry handling.",
    details: [
      "Built the service architecture around the practice's actual filing workflows rather than a generic brochure layout.",
      "Wired a Gemini-backed content layer through a small Express service so copy and enquiry replies stay editable without redeploying.",
      "Shipped and maintained live at taxamc.com."
    ],
    techStack: ["React", "React Router", "Express", "Gemini API", "Tailwind CSS", "Vite"],
    liveUrl: "https://taxamc.com",
    category: "client",
    featured: true
  },
  {
    id: "revvmotiv",
    title: "RevvMotiv",
    subtitle: "Automotive Styling Storefront with Laravel Admin",
    description: "A custom car-styling and aero-parts brand site — a Next.js storefront backed by a Laravel admin where the client manages products, media and content themselves, with Lighthouse and SEO work carried through to launch.",
    details: [
      "Split the build into a Next.js storefront and a Laravel admin, so the client edits catalogue and copy without touching code.",
      "Added chart-backed admin reporting and HEIC image handling, because the client's product photos came straight off an iPhone.",
      "Audited and tuned the result against Lighthouse, and documented the SEO work as a delivered report."
    ],
    techStack: ["Next.js", "React", "Laravel", "PHP", "Chart.js"],
    liveUrl: "https://revvmotiv.com",
    category: "client",
    featured: true
  },
  {
    id: "gayatri",
    title: "Gayatri Enterprises",
    subtitle: "Government IT Supplier — Corporate Site & Backend",
    description: "A corporate site for a government IT hardware supplier, built as an animated React front end against its own backend service, with the product and tender-facing content structured for procurement buyers.",
    details: [
      "Structured the catalogue and credentials around what a government procurement buyer needs to verify before shortlisting.",
      "Used GSAP and Lenis for scroll-driven motion, keeping the corporate tone rather than over-animating it.",
      "Separated the web front end from its backend service so content updates do not require a front-end deploy."
    ],
    techStack: ["React", "React Router", "GSAP", "Lenis", "Tailwind CSS", "Vite"],
    liveUrl: "https://gayatrienterprises.in",
    category: "client"
  },
  {
    id: "healthmantra",
    title: "The Health Mantra",
    subtitle: "D2C Salad Subscription Brand Site",
    description: "A premium subscription site for a salad delivery brand — a scroll-led React front end over a separate backend, built to carry the product story and convert to a recurring plan rather than a one-off order.",
    details: [
      "Led the page with a scroll-driven product narrative, since the brand sells a habit rather than a single item.",
      "Used GSAP and Lenis for the motion layer and Sonner for order feedback, keeping interaction legible on mobile.",
      "Deployed front end and backend separately, with the build handed over as a versioned deploy bundle."
    ],
    techStack: ["React", "GSAP", "Lenis", "Sonner", "Vite"],
    liveUrl: "https://thehealthmantra.com",
    category: "client"
  },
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
    category: "hackathon",
    featured: true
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
    featured: true,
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
    liveUrl: "https://inkandcottonclub.com",
    category: "client"
  },
  {
    id: "einsteinsys",
    title: "EINSTEIN.sys",
    subtitle: "Red-Team Security AI Console",
    description: "An AI-powered security analysis console that pairs local LLMs with Gemini for live reconnaissance and exploitation research.",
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
    category: "ai-ml",
    featured: true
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
  },
  {
    id: "hawkeye-siem",
    title: "HawkEye SIEM",
    subtitle: "Browser-Only Security Information & Event Management Console",
    description: "A working mini-SIEM that runs entirely in a browser tab — it ingests raw log text, normalises it to one event schema, runs a detection-rule DSL over the stream, correlates matches into alerts, and renders a SOC console. No backend, no API keys, no network calls.",
    details: [
      "Wrote a log normaliser that folds several raw formats into a single event schema before detection runs.",
      "Built a small detection-rule DSL plus a correlation stage, so related matches roll up into one alert instead of a wall of hits.",
      "Kept the whole pipeline client-side — parsing, detection and correlation all happen in the tab, so the demo needs no infrastructure."
    ],
    techStack: ["TypeScript", "Detection Rule DSL", "Log Parsing", "Event Correlation"],
    liveUrl: "https://white-venom.github.io/hawkeye-siem/",
    githubUrl: "https://github.com/white-venom/hawkeye-siem",
    category: "security-iot"
  },
  {
    id: "asm-platform",
    title: "ASM Platform",
    subtitle: "Attack Surface Management with a From-Scratch Risk Model",
    description: "Discovers an organisation's internet-facing hosts, scores how risky each one is with a risk model written from scratch, and produces an analyst-style triage and remediation plan per host — async scan workers on FastAPI behind a React dashboard.",
    details: [
      "Ran scans as async jobs on a FastAPI worker, persisting hosts, findings and scan state to SQLite.",
      "Trained a logistic-regression risk scorer from scratch rather than importing one, reaching 99.5% training accuracy on the labelled finding set.",
      "Added an AI triage endpoint that turns raw findings into a written remediation plan, surfaced live in a React and TypeScript dashboard."
    ],
    techStack: ["FastAPI", "React", "TypeScript", "SQLite", "Logistic Regression"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "malware-sandbox",
    title: "Malware Analysis Sandbox",
    subtitle: "Containment-First Static & Dynamic File Triage",
    description: "A defensive analysis tool for suspicious files: safe static triage that never executes anything, plus opt-in detonation inside an ephemeral, network-less Docker container, emitting a structured JSON report and a scored human summary.",
    details: [
      "Performed static triage first — the tool never executes a sample to reach its default verdict.",
      "Ran opt-in dynamic detonation inside a throwaway, network-less container so nothing escapes the guest.",
      "Made the isolation check fail closed: if containment cannot be guaranteed the run is refused rather than executed on the host."
    ],
    techStack: ["Python", "Docker", "Static Analysis", "Sandboxing"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "cspm-scanner",
    title: "CSPM Scanner",
    subtitle: "Cloud Posture Scanning Before Infrastructure Is Applied",
    description: "A rule-driven Cloud Security Posture Management scanner that evaluates infrastructure configuration against least-privilege standards and the CIS AWS Foundations Benchmarks, reading the normalised config tree from terraform show -json so regressions are caught before anything is deployed.",
    details: [
      "Scanned configuration statically instead of polling cloud APIs, so misconfigurations surface pre-apply rather than after a bucket is already public.",
      "Needs zero cloud credentials, which keeps broad read-only IAM permissions out of CI runners entirely.",
      "Written against the Python 3 standard library with no external dependencies."
    ],
    techStack: ["Python", "Terraform", "CIS Benchmarks", "IaC Security"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "sast-scanner",
    title: "SAST Scanner",
    subtitle: "AST-Based Static Application Security Testing for Python",
    description: "A deterministic static analysis scanner for Python codebases and CI security gating. It parses source into an abstract syntax tree to find dangerous execution sinks, injection vectors, weak crypto primitives and deserialisation flaws, without ever executing the target code.",
    details: [
      "Walked the AST rather than regex-matching source, which removes the false positives that fire on comments, docstrings and names like model.evaluate().",
      "Paired AST inspection with a fast regex pass for embedded credentials, API tokens and private keys.",
      "Built entirely on the Python 3 standard library, so it drops into a CI gate with no dependency surface of its own."
    ],
    techStack: ["Python", "AST Analysis", "CI/CD Security", "Secret Detection"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "ids-anomaly",
    title: "Flow Anomaly IDS",
    subtitle: "Behavioural Intrusion Detection That Survives Encryption",
    description: "A high-throughput network intrusion detection system that works on connection flows rather than packet payloads, evaluating statistical flow invariants, timing intervals, destination dispersion and volume distributions — so it still detects when traffic is TLS 1.3 encrypted.",
    details: [
      "Detected on flow behaviour instead of payload signatures, which is what keeps it useful where Snort and Suricata go blind on encrypted traffic.",
      "Scored connections on timing intervals, destination dispersion and volume distribution rather than matching known strings.",
      "Implemented with only the Python 3 standard library — math, statistics and collections."
    ],
    techStack: ["Python", "Network Forensics", "Anomaly Detection", "Flow Analysis"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "api-fuzzer",
    title: "HawkEye-API Fuzzer",
    subtitle: "OWASP API Security Top 10 Contract Auditor",
    description: "A static contract analyser and fuzzer for REST APIs that audits OpenAPI declarations against the OWASP API Security Top 10 (2023), catching authorization bypasses, broken authentication, mass assignment, unpaginated collections and exposed diagnostics before code reaches a production gateway.",
    details: [
      "Audited Swagger v2 and OpenAPI v3 declarations directly, so findings land at design time rather than after deployment.",
      "Mapped each finding to a specific OWASP API Security Top 10 (2023) category instead of emitting generic warnings.",
      "Zero third-party dependencies — strictly the Python 3 standard library."
    ],
    techStack: ["Python", "OpenAPI", "OWASP API Top 10", "Fuzzing"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "pywaf",
    title: "PyWAF-Shield",
    subtitle: "Defensive Web Application Firewall & Reverse Proxy",
    description: "A defensive WAF and reverse proxy that sits in front of web applications and REST APIs, inspecting inbound HTTP traffic in real time to intercept OWASP Top 10 attack vectors, enforce rate limiting and block suspicious IP ranges before requests reach the origin.",
    details: [
      "Inspected requests inline as a reverse proxy, so malicious traffic is stopped ahead of the upstream service.",
      "Enforced per-client rate limiting and IP-range blocking alongside the signature checks.",
      "Built on http.server and threading from the standard library, with no external dependencies in the request path."
    ],
    techStack: ["Python", "Reverse Proxy", "OWASP Top 10", "Rate Limiting"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "phishing-sim",
    title: "Phishing-Awareness Simulator",
    subtitle: "Authorized Internal Security-Training Framework",
    description: "A framework for running authorized internal phishing-awareness training — the kind a blue team uses to measure and improve how staff handle suspicious email. It sends no email and collects no credentials; demo responses are simulated so the metrics have data to work against.",
    details: [
      "Modelled campaign, cohort and response tracking so a training programme can be measured over time.",
      "Deliberately scoped to defensive use: no delivery path and no credential capture anywhere in the codebase.",
      "Reported per-cohort susceptibility metrics, which is the output a security-awareness programme is actually judged on."
    ],
    techStack: ["Python", "Security Awareness", "Blue Team", "Campaign Metrics"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "aegis-vault",
    title: "AegisVault",
    subtitle: "Zero-Knowledge Secret Store & X.509 Certificate Auditor",
    description: "A standalone zero-knowledge cryptographic vault for API secrets, database credentials and private keys, combining AES-256-GCM authenticated encryption with PBKDF2-HMAC-SHA256 key stretching, plus an automated X.509 certificate lifecycle auditor.",
    details: [
      "Encrypted with AES-256-GCM so tampering is detected, not merely decryption failure, and stretched keys over 100,000 PBKDF2-HMAC-SHA256 rounds.",
      "Persisted zero plaintext — secrets exist decrypted only in memory for the life of a call.",
      "Audited X.509 certificates for weak keys, approaching expiry and insecure signature algorithms."
    ],
    techStack: ["Python", "AES-256-GCM", "PBKDF2", "X.509 / TLS"],
    githubUrl: "https://github.com/white-venom",
    category: "security-iot"
  },
  {
    id: "interview-platform",
    title: "Live Interview Platform",
    subtitle: "Shared Editor with Server-Side Sandboxed Grading",
    description: "A live coding-interview app where interviewer and candidate share one editor in real time and the candidate's Python is graded on the server against hidden tests — in a sandboxed subprocess, so the tests never reach the browser and a runaway loop cannot take the server down.",
    details: [
      "Synced the shared editor over WebSockets so both sides see keystrokes as they happen.",
      "Graded submissions server-side against hidden tests, which keeps the test cases out of the client entirely.",
      "Ran candidate code in a sandboxed subprocess under a timeout — the infinite-loop case is covered by the test suite."
    ],
    techStack: ["FastAPI", "React", "TypeScript", "WebSockets", "SQLite"],
    githubUrl: "https://github.com/white-venom",
    category: "personal"
  },
  {
    id: "whiteboard",
    title: "Collaborative Whiteboard",
    subtitle: "Conflict-Free Multi-User Drawing Surface",
    description: "A whiteboard several people can draw on at once without fighting over the result — pen, shapes, move and colours, with live cross-tab sync and each participant's cursor visible.",
    details: [
      "Resolved concurrent edits with CRDT merge semantics, so two people drawing at once converge instead of overwriting each other.",
      "Synced live across tabs over BroadcastChannel, including remote cursor positions.",
      "Covered the merge logic with a test suite rather than trusting it by eye."
    ],
    techStack: ["React", "TypeScript", "CRDT", "BroadcastChannel", "Vite"],
    githubUrl: "https://github.com/white-venom",
    category: "personal"
  },
  {
    id: "node-editor",
    title: "Node Dataflow Editor",
    subtitle: "Visual Programming Canvas with Live Value Propagation",
    description: "A node-based dataflow editor — drag nodes onto a canvas, wire an output into an input, and watch values flow through and update live. A small slice of what Blender's shader editor or n8n do: a program you build by connecting boxes.",
    details: [
      "Evaluated the graph in dependency order so a change at any node propagates through everything downstream.",
      "Labelled live values directly on the wires, which makes the dataflow legible instead of abstract.",
      "Included an animated Time source node so graphs run continuously rather than only on edit."
    ],
    techStack: ["React", "TypeScript", "Graph Evaluation", "Canvas", "Vite"],
    githubUrl: "https://github.com/white-venom",
    category: "personal"
  },
  {
    id: "kettle-lsm",
    title: "Kettle Storage Engine",
    subtitle: "LSM-Tree Key/Value Engine Built From Scratch",
    description: "An LSM-tree key/value storage engine — the family of engine underneath RocksDB, LevelDB and Cassandra — with the skip list, Bloom filter, on-disk SSTables, write-ahead log and compaction all written by hand. Built twice: TypeScript with a live visualiser, and a C++ port.",
    details: [
      "Implemented the memtable skip list, Bloom filters, SSTable format and compaction directly rather than wrapping a library.",
      "Verified correctness with a differential test — 30,000 operations checked against std::map — plus crash recovery through write-ahead-log replay.",
      "Shipped a browser visualiser for the TypeScript build that shows the memtable, SSTables, Bloom filters and compaction as they run."
    ],
    techStack: ["C++", "TypeScript", "LSM-Tree", "Bloom Filter", "Write-Ahead Log"],
    liveUrl: "https://white-venom.github.io/kettle-lsm/",
    githubUrl: "https://github.com/white-venom/kettle-lsm",
    category: "personal",
    featured: true
  },
  {
    id: "route-planner",
    title: "Route Planner",
    subtitle: "Dijkstra vs A* Shortest-Path Routing in C++",
    description: "Shortest-path routing over a road network in C++. Every intersection carries an (x, y) position, so A* can use straight-line distance as an admissible heuristic — guaranteeing the same optimal route as Dijkstra while exploring far less of the graph.",
    details: [
      "Implemented Dijkstra and A* over a 48,400-node city graph with a binary-heap frontier.",
      "Confirmed both agree on optimal cost across 200 trips, which is the check that proves the heuristic is admissible.",
      "Measured the payoff: A* opens roughly 12% as many nodes as Dijkstra for the same answer."
    ],
    techStack: ["C++", "Dijkstra", "A* Search", "Graph Algorithms"],
    githubUrl: "https://github.com/white-venom",
    category: "personal"
  },
  {
    id: "srke",
    title: "SRKE Whiteboards Audit",
    subtitle: "Website Security, Performance & Conversion Review",
    description: "A full audit of a manufacturer's online presence — website, Amazon storefront and social — delivered as a prioritised report with 15 findings graded by severity, covering WordPress security exposure, mobile performance, SEO gaps and trust signals.",
    details: [
      "Flagged the WordPress attack surface — outdated plugins and missing monitoring — as the highest-severity technical risk.",
      "Traced mobile load time against the three-second abandonment threshold and specified the image, plugin and caching fixes.",
      "Graded every finding by severity and paired it with a concrete remediation, so the client could work the list in order."
    ],
    techStack: ["Security Audit", "WordPress", "Core Web Vitals", "Technical SEO"],
    category: "client"
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Cybersecurity",
    skills: ["Ethical Hacking (CEH)", "OWASP Top 10", "Vulnerability Assessments", "Penetration Testing", "Snort IDS / Wireshark", "Burp Suite / Nmap", "Metasploit / Kali Linux", "NFTables / IPTables Firewalls", "SAST & Static Analysis", "SIEM & Log Correlation", "Malware Sandboxing", "Cloud Posture (CSPM / CIS)", "Applied Cryptography (AES-GCM / PBKDF2)"],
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
    skills: ["ESP32 / IoT Development", "ATtiny85 microcontrollers", "TensorFlow Machine Learning", "Git / GitHub", "Docker", "Terraform / IaC", "Linux / Raspberry Pi", "After Effects", "Premiere Pro Video Editing"],
    accentColor: "border-purple-500/30 text-purple-400 text-shadow-purple"
  }
];

/* ---------------------------------------------------------------
   Per-mode slices. Builder and Breaker are curated views, not the
   whole record — the merged mode is the one that shows everything.
   --------------------------------------------------------------- */
const SECURITY_TRACK = /CEH|Ethical Hacking|Bug Bounty|Cisco|Cybersecurity|Network Defense|Packet Tracer/i;
const SOFT_SKILL = /Communication|Public Speaking|Design Thinking/i;

export const securityCertifications = certifications.filter(
  (c) => SECURITY_TRACK.test(c.title) || SECURITY_TRACK.test(c.issuer)
);

export const engineeringCertifications = certifications.filter(
  (c) => !SECURITY_TRACK.test(c.title) && !SECURITY_TRACK.test(c.issuer) && !SOFT_SKILL.test(c.title)
);

// Roles where the security work is the point, for the breaker view.
export const securityExperiences = experiences.filter(
  (e) => /Cyber|Security/i.test(e.role) || e.highlights.some((h) => /OWASP|vulnerabilit|security/i.test(h))
);
