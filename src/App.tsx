import { useState, useEffect } from 'react';
import {
  Shield,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Download,
  Star,
  X,
  CheckCircle,
  Briefcase,
  GraduationCap,
  Award,
  BookOpen,
  Trophy,
  Activity,
  Menu,
} from 'lucide-react';
import {
  profileInfo,
  experiences,
  projects,
  skillCategories,
  certifications,
  education,
  achievements,
  Project
} from './data/portfolioData';
import { useTextAnimations } from './hooks/useTextAnimations';
import { BuildLogRail, type BuildLogChapter } from './components/BuildLogRail';

// -------------------------------------------------------------
// Narrative structure: the page is a "build log" told in six
// chronological chapters, mirrored by the BuildLogRail nav.
// -------------------------------------------------------------
const CHAPTERS: BuildLogChapter[] = [
  { id: 'hero', label: '01 — INIT' },
  { id: 'about', label: '02 — ARCHITECT' },
  { id: 'experience', label: '03 — SHIP' },
  { id: 'projects', label: '04 — PROOF' },
  { id: 'audit', label: '05 — AUDIT' },
  { id: 'connect', label: '06 — CONNECT' },
];

type Cluster = 'client' | 'ai-ml' | 'security-iot';

const CLUSTER_META: Record<Cluster, { title: string; eyebrow: string }> = {
  client: { title: 'Client Work', eyebrow: 'cat ./clients/*.log' },
  'ai-ml': { title: 'AI & Automation', eyebrow: 'run ./automation/*.py' },
  'security-iot': { title: 'Security & Hardware', eyebrow: 'nmap -sV ./systems' },
};

const CLUSTER_ORDER: Cluster[] = ['client', 'ai-ml', 'security-iot'];

const PROJECT_CLUSTERS: Record<string, Cluster> = {
  caakanksha: 'client',
  xcplllp: 'client',
  xenelasia: 'client',
  inkandcotton: 'client',
  resumetrics: 'ai-ml',
  einsteinsys: 'ai-ml',
  stir: 'ai-ml',
  vantix: 'ai-ml',
  naukrikhoj: 'ai-ml',
  multimodal: 'ai-ml',
  minipython: 'ai-ml',
  rubberducky: 'security-iot',
  localfirewall: 'security-iot',
  netshield: 'security-iot',
  jarvis: 'security-iot',
  certvault: 'security-iot',
  securekro: 'security-iot',
  ironclad: 'security-iot',
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [typedTitle, setTypedTitle] = useState('');
  const [blink, setBlink] = useState(true);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useTextAnimations(true);

  // 3D Tilt calculation for the hero portrait card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    const rotateX = -(y / (box.height / 2)) * 10;
    const rotateY = (x / (box.width / 2)) * 10;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  // Typewriter effect for the hero sub-header
  useEffect(() => {
    const titles = [
      "Lead Full-Stack Architect",
      "Founder, BizFlows Studio",
      "Certified Ethical Hacker (CEH)"
    ];
    let titleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const handleType = () => {
      const currentTitle = titles[titleIdx];
      if (!isDeleting) {
        setTypedTitle(currentTitle.substring(0, charIdx + 1));
        charIdx++;
        if (charIdx === currentTitle.length) {
          isDeleting = true;
          timer = setTimeout(handleType, 2200);
          return;
        }
      } else {
        setTypedTitle(currentTitle.substring(0, charIdx - 1));
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          titleIdx = (titleIdx + 1) % titles.length;
        }
      }
      timer = setTimeout(handleType, isDeleting ? 40 : 80);
    };

    handleType();
    return () => clearTimeout(timer);
  }, []);

  // Blinking cursor
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(prev => !prev);
    }, 500);
    return () => clearInterval(blinkInterval);
  }, []);

  // Wave coords for .btn-wave ripple buttons
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const btn = target.closest('.btn-wave') as HTMLElement | null;
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      btn.style.setProperty('--x', `${x}px`);
      btn.style.setProperty('--y', `${y}px`);
    };

    document.addEventListener('mouseover', handleMouse);
    return () => document.removeEventListener('mouseover', handleMouse);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-gray-200 font-sans z-10">

      <BuildLogRail chapters={CHAPTERS} />

      {/* Static Aurora / Stars / Grid layers — BizFlows background system */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-1"></div>
        <div className="aurora-blob aurora-blob-2"></div>
        <div className="aurora-blob aurora-blob-3"></div>
        <div className="stars-field"></div>
        <div className="dot-grid"></div>
        <div className="noise-overlay"></div>
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#030303]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <a href="#hero" className="flex items-center space-x-2 group" onClick={() => setMobileMenuOpen(false)}>
            <span className="font-mono text-accent font-bold text-xl tracking-wider">&lt;</span>
            <span className="font-bold text-white text-base sm:text-lg tracking-wide group-hover:text-accent transition-colors">SUJEET KANSAL</span>
            <span className="font-mono text-accent font-bold text-xl tracking-wider">/&gt;</span>
          </a>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold uppercase tracking-wider">
            <a href="#about" className="text-gray-400 hover:text-accent transition-colors">About</a>
            <a href="#experience" className="text-gray-400 hover:text-accent transition-colors">Experience</a>
            <a href="#projects" className="text-gray-400 hover:text-accent transition-colors">Projects</a>
            <a href="#audit" className="text-gray-400 hover:text-accent transition-colors">Credentials</a>
            <a href={profileInfo.mainSite} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">BizFlows Studio</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profileInfo.resumeUrl}
              download
              className="flex items-center space-x-2 bg-white text-black hover:bg-white/90 font-bold uppercase tracking-wider text-[10px] px-4 sm:px-5 py-3 rounded-lg transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] btn-wave btn-glow"
            >
              <Download size={12} />
              <span>Resume</span>
            </a>

            <button
              className="md:hidden p-2.5 rounded-lg border border-white/10 text-gray-300 hover:text-white hover:border-white/20 transition-colors"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile nav dropdown */}
        <div className={`md:hidden grid transition-[grid-template-rows] duration-300 ease-out ${mobileMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <nav className="overflow-hidden border-t border-white/5 bg-[#030303]/95 flex flex-col px-4 sm:px-6 text-sm font-semibold uppercase tracking-wider">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-4 text-gray-300 hover:text-accent border-b border-white/5 transition-colors">About</a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="py-4 text-gray-300 hover:text-accent border-b border-white/5 transition-colors">Experience</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-4 text-gray-300 hover:text-accent border-b border-white/5 transition-colors">Projects</a>
            <a href="#audit" onClick={() => setMobileMenuOpen(false)} className="py-4 text-gray-300 hover:text-accent border-b border-white/5 transition-colors">Credentials</a>
            <a href={profileInfo.mainSite} target="_blank" rel="noopener noreferrer" className="py-4 text-gray-300 hover:text-accent transition-colors">BizFlows Studio</a>
          </nav>
        </div>
      </header>

      {/* ============================================================ */}
      {/* CHAPTER 01 — INIT (Hero)                                      */}
      {/* ============================================================ */}
      <section id="hero" className="relative min-h-[85vh] flex items-center justify-center pt-8 pb-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">

          <div className="lg:col-span-7 flex flex-col space-y-6 text-left" data-reveal>
            <div className="inline-flex items-center space-x-2 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-semibold text-emerald-400 w-fit">
              <Shield size={12} className="animate-pulse" />
              <span>EC-Council CEH Certified Ethical Hacker</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-none uppercase">
              HI, I'M <br />
              <span className="text-stroke block text-5xl sm:text-6xl md:text-8xl font-black mt-3">
                SUJEET KANSAL
              </span>
            </h1>

            <div className="min-h-10 font-mono text-sm sm:text-lg md:text-xl text-accent flex items-center bg-white/5 border border-white/10 px-4 py-2 rounded-lg w-fit max-w-full">
              <span>&gt; {typedTitle}</span>
              <span className={`${blink ? 'opacity-100' : 'opacity-0'} ml-1 font-bold text-white`}>|</span>
            </div>

            <p className="text-gray-400 max-w-xl text-lg md:text-xl leading-relaxed">
              {profileInfo.shortIntro} I design secure-by-default applications, automate algorithms, and build enterprise portal architectures.
            </p>

            <div className="flex flex-wrap gap-4 pt-4 items-center">
              <a
                href={profileInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-3 rounded-lg text-sm uppercase tracking-wider font-semibold transition-all btn-wave"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={profileInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-3 rounded-lg text-sm uppercase tracking-wider font-semibold transition-all btn-wave"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profileInfo.email}`}
                className="flex items-center space-x-2 border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-3 rounded-lg text-sm uppercase tracking-wider font-semibold transition-all btn-wave"
              >
                <Mail size={14} />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center relative perspective-1000" data-reveal data-reveal-delay="150">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
                transition: 'transform 0.15s ease-out',
                transformStyle: 'preserve-3d'
              }}
              className="relative w-full max-w-sm aspect-[4/5] clay-card flex flex-col justify-between overflow-hidden cursor-pointer group select-none"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 pointer-events-none"></div>
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

              <div className="relative w-full h-[84%] overflow-hidden bg-black/40" style={{ transform: 'translateZ(25px)' }}>
                <img
                  src="/sujeet_photo.jpg"
                  alt="Sujeet Kansal Portrait"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                    maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)'
                  }}
                  className="w-full h-full object-cover object-top filter brightness-[0.98] saturate-[1.05] contrast-[1.02] transition-all duration-500 group-hover:scale-[1.05]"
                />
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-cyan-500/5 blur-2xl pointer-events-none"></div>
              </div>

              <div className="px-5 py-3.5 flex-grow flex items-center justify-between border-t border-white/5 bg-black/20" style={{ transform: 'translateZ(15px)' }}>
                <h3 className="text-sm font-bold text-white tracking-wide uppercase">Sujeet Kansal</h3>
                <span className="text-[10px] font-mono text-gray-400 tracking-wider">NOIDA, IN</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* CHAPTER 02 — ARCHITECT (About + Education)                    */}
      {/* ============================================================ */}
      <section id="about" className="py-16 md:py-24 border-t border-white/5 relative bg-black/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16" data-reveal>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">About Me & Education</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-4 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">

            <div className="md:col-span-7 glass-aurora p-8 rounded-xl flex flex-col justify-between" data-reveal>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Briefcase size={20} className="text-accent" />
                  <span>My Journey</span>
                </h3>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                  As the <strong className="text-white">Founder of BizFlows Studio</strong>, I lead a premium digital studio engineering responsive applications, full-stack client dashboards, and automated AI software.
                </p>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                  My dual focus in <strong className="text-white">Full-Stack Development</strong> and <strong className="text-white">Cybersecurity</strong> allows me to write secure-by-design applications. I audit dependencies, run vulnerability assessments using OWASP guidelines, and secure API boundaries.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-accent">Full-Stack Architecture</span>
                <span className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-accent">Cybersecurity Auditing</span>
                <span className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-accent">AI Integration</span>
              </div>
            </div>

            <div className="md:col-span-5 glass-aurora p-8 rounded-xl flex flex-col justify-between relative overflow-hidden group" data-reveal data-reveal-delay="150">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full"></div>
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <GraduationCap size={22} className="text-accent" />
                  <span>Education</span>
                </h3>

                <div className="border-l-2 border-accent/40 pl-4 space-y-2">
                  <h4 className="text-base font-semibold text-white">{education.college.degree}</h4>
                  <p className="text-xs text-gray-500 font-mono">{education.college.institution} &bull; {education.college.location}</p>
                  <p className="text-xs text-gray-300">
                    Specialization: <span className="text-accent font-medium">{education.college.specialization}</span>
                  </p>
                  <p className="text-xs font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded w-fit">
                    CGPA: {education.college.cgpa} &bull; {education.college.status}
                  </p>
                </div>

                <div className="border-l-2 border-white/10 pl-4 space-y-3">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1">
                    <BookOpen size={12} className="text-gray-400" />
                    <span>Schooling History</span>
                  </h4>
                  <ul className="text-xs text-gray-400 space-y-1">
                    {education.schools.map((school, index) => (
                      <li key={index} className="flex justify-between">
                        <span>{school.name}</span>
                        <span className="text-gray-600 font-mono font-bold text-[10px]">{school.location}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CHAPTER 03 — SHIP (Experience)                                */}
      {/* ============================================================ */}
      <section id="experience" className="py-16 md:py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16" data-reveal>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Professional Experience</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-4 rounded"></div>
          </div>

          <div className="max-w-4xl mx-auto relative border-l border-white/10 pl-6 md:pl-10 space-y-12">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative group" data-reveal style={{ transitionDelay: `${idx * 80}ms` }}>
                <div className="absolute left-[-31px] md:left-[-47px] top-1.5 w-4 h-4 rounded-full bg-[#030303] border-2 border-accent flex items-center justify-center group-hover:scale-125 transition-all">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></div>
                </div>

                <div className="glass-aurora p-6 md:p-8 rounded-xl">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors">{exp.role}</h3>
                      <p className="text-base font-medium text-gray-400 mt-1">
                        {exp.companyUrl ? (
                          <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors inline-flex items-center space-x-1">
                            <span>{exp.company}</span>
                            <ExternalLink size={12} />
                          </a>
                        ) : exp.company}
                      </p>
                    </div>
                    <div className="text-right md:text-right flex flex-col items-start md:items-end">
                      <span className="text-xs font-mono text-accent bg-accent/5 border border-accent/10 px-2 py-1 rounded">
                        {exp.period}
                      </span>
                      <span className="text-sm text-gray-500 mt-1">{exp.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-gray-400 list-none pl-0">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle size={14} className="text-accent mt-1 mr-3 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.certificateUrl && (
                    <div className="mt-5 pt-4 border-t border-white/5">
                      <a
                        href={exp.certificateUrl}
                        download
                        className="inline-flex items-center space-x-1.5 text-xs text-accent hover:underline font-mono"
                      >
                        <Download size={12} />
                        <span>Download Internship Certificate</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CHAPTER 04 — PROOF (Projects, in three thematic clusters)     */}
      {/* ============================================================ */}
      <section id="projects" className="py-16 md:py-24 border-t border-white/5 bg-black/10 relative">
        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-16" data-reveal>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Featured Projects</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-600 mt-4 rounded"></div>
          </div>

          {CLUSTER_ORDER.map((cluster) => {
            const meta = CLUSTER_META[cluster];
            const items = projects.filter((p) => PROJECT_CLUSTERS[p.id] === cluster);
            if (items.length === 0) return null;

            return (
              <div key={cluster} className="mb-20 last:mb-0">
                <div className="flex flex-wrap items-baseline gap-4 mb-8" data-reveal>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white">{meta.title}</h3>
                  <span className="text-xs font-mono text-accent/70 tracking-wide">$ {meta.eyebrow}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {items.map((p, idx) => (
                    <div
                      key={p.id}
                      data-reveal
                      style={{ transitionDelay: `${(idx % 2) * 100}ms` }}
                      className="glass-aurora p-6 md:p-8 rounded-xl flex flex-col justify-between group h-full cursor-pointer relative overflow-hidden"
                      onClick={() => setSelectedProject(p)}
                    >
                      <div className="absolute top-0 right-0 text-xs font-mono font-bold tracking-widest text-accent/40 bg-white/5 px-4 py-1.5 border-b border-l border-white/5 rounded-bl-xl uppercase">
                        {p.category === 'security-iot' ? 'IoT / Sec' : p.category}
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{p.title}</h3>
                        <p className="text-xs text-accent font-mono tracking-wide">{p.subtitle}</p>
                        <p className="text-gray-400 text-base leading-relaxed line-clamp-3">
                          {p.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {p.techStack.map((tech) => (
                            <span key={tech} className="text-xs font-mono px-2 py-0.5 bg-white/5 border border-white/5 text-gray-400 rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6 border-t border-white/5 mt-6 flex justify-between items-center">
                        <span className="text-xs font-mono text-accent group-hover:underline flex items-center space-x-1">
                          <span>Explore details & reviews</span>
                          <ExternalLink size={12} />
                        </span>

                        {p.reviews && p.reviews.length > 0 && (
                          <div className="flex items-center space-x-1 text-yellow-400">
                            <Star size={12} fill="currentColor" />
                            <span className="text-xs font-mono">Client Review</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* ============================================================ */}
      {/* CHAPTER 05 — AUDIT (Certifications + Capability Scan)         */}
      {/* ============================================================ */}
      <section id="audit" className="py-16 md:py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            <div className="lg:col-span-8 space-y-6">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-8" data-reveal>Credentials & Certifications</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {certifications.map((cert, idx) => (
                  <div key={idx} data-reveal style={{ transitionDelay: `${(idx % 4) * 80}ms` }} className="glass-aurora p-6 rounded-xl flex flex-col justify-between group relative overflow-hidden">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-accent">
                          <Award size={20} />
                        </div>
                        {cert.score && (
                          <span className="text-xs font-mono font-bold px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full uppercase tracking-wider">
                            Score: {cert.score}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-md font-bold text-white group-hover:text-accent transition-colors line-clamp-2">
                          {cert.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{cert.issuer} &bull; {cert.period}</p>
                      </div>
                    </div>

                    <div className="mt-4 border-t border-white/5 pt-4 flex items-center justify-between gap-4">
                      <div className="flex items-center space-x-2">
                        {cert.badgeUrl ? (
                          <img
                            src={cert.badgeUrl}
                            alt={cert.title}
                            className="w-8 h-8 object-contain rounded border border-white/5 bg-white/5"
                          />
                        ) : cert.credentialId ? (
                          <div className="flex flex-col">
                            <span className="text-[9px] font-mono text-gray-600 uppercase">ID</span>
                            <span className="text-[10px] font-mono text-gray-400 truncate max-w-[120px]">{cert.credentialId}</span>
                          </div>
                        ) : (
                          <span className="text-[10px] font-mono text-gray-500">Audited Node</span>
                        )}
                      </div>

                      {cert.certificateUrl && (
                        <div className="flex items-center space-x-3">
                          <a
                            href={cert.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-mono text-accent hover:underline uppercase tracking-wider font-semibold"
                          >
                            View
                          </a>
                          <span className="text-gray-700 select-none">|</span>
                          <a
                            href={cert.certificateUrl}
                            download
                            className="inline-flex items-center space-x-1 text-[10px] font-mono text-gray-400 hover:text-white uppercase tracking-wider transition-colors"
                          >
                            <Download size={10} />
                            <span>DL</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8">

              <div className="glass-aurora p-6 md:p-8 rounded-xl space-y-4" data-reveal>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Trophy size={20} className="text-yellow-400" />
                  <span>Achievements</span>
                </h3>
                {achievements.map((ach, idx) => (
                  <div key={idx} className="border-l-2 border-yellow-400/40 pl-4 py-1">
                    <h4 className="text-base font-bold text-white uppercase tracking-wider">{ach.title}</h4>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">{ach.detail}</p>
                  </div>
                ))}
              </div>

              <div className="glass-aurora p-6 md:p-8 rounded-xl space-y-4" data-reveal data-reveal-delay="150">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Activity size={20} className="text-emerald-400" />
                  <span>Personal Hobbies</span>
                </h3>
                <ul className="text-xs text-gray-400 space-y-2 list-none pl-0">
                  {profileInfo.hobbies.map((hobby, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <span className="text-accent font-mono">&gt;</span>
                      <span>{hobby}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

          {/* Capability Scan — replaces the old terminal skills playground with an
              earned "audit" metaphor (he's CEH-certified) instead of fake CLI roleplay. */}
          <div className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-12" data-reveal>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Capability Scan</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-4 rounded"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {skillCategories.map((cat, idx) => (
                <div
                  key={cat.title}
                  data-reveal
                  style={{ transitionDelay: `${idx * 100}ms` }}
                  className="glass-aurora p-6 rounded-xl space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">{cat.title}</h3>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                  </div>
                  <ul className="space-y-1.5">
                    {cat.skills.map((skill) => (
                      <li key={skill} className={`text-xs font-mono px-2 py-1 rounded border bg-white/5 ${cat.accentColor}`}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* CHAPTER 06 — CONNECT (Footer)                                 */}
      {/* ============================================================ */}
      <footer id="connect" className="border-t border-white/5 py-12 bg-black/60 relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6" data-reveal>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-bold text-white text-lg tracking-wide">SUJEET KANSAL</span>
            <span className="text-sm text-gray-500 mt-1 font-mono">Full-Stack Architect & Certified Ethical Hacker</span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href={profileInfo.mainSite} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">BizFlows Studio</a>
          </div>

          <p className="text-sm text-gray-500 font-mono">
            &copy; {new Date().getFullYear()} Sujeet Kansal. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Project Details & Reviews Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl glass-aurora rounded-xl overflow-hidden max-h-[90vh] flex flex-col animate-fade-in">

            <div className="p-6 border-b border-white/5 bg-[#09090b] flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">{selectedProject.title}</h3>
                <p className="text-xs text-accent font-mono mt-1">{selectedProject.subtitle}</p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-grow">

              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-widest font-mono">Overview</h4>
                <p className="text-gray-300 text-base leading-relaxed">{selectedProject.description}</p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-widest font-mono">Technical Architecture</h4>
                <ul className="space-y-2 text-sm md:text-base text-gray-300 list-none pl-0">
                  {selectedProject.details.map((detail, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-accent mr-2 font-mono">&gt;</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-widest font-mono">Technologies & API Integrations</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech} className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-lg">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.reviews && selectedProject.reviews.length > 0 && (
                <div className="border-t border-white/5 pt-6 space-y-3">
                  <h4 className="text-sm font-semibold text-yellow-400 uppercase tracking-widest font-mono flex items-center space-x-1.5">
                    <Star size={14} fill="currentColor" />
                    <span>Client Testimonial</span>
                  </h4>
                  {selectedProject.reviews.map((rev, index) => (
                    <div key={index} className="bg-yellow-500/5 border border-yellow-500/10 rounded-xl p-5 space-y-3 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 blur-2xl rounded-full"></div>
                      <div className="flex items-center space-x-1 text-yellow-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                      <p className="italic text-gray-300 text-base leading-relaxed">
                        "{rev.comment}"
                      </p>
                      <div className="flex flex-col">
                        <span className="text-base font-bold text-white">{rev.clientName}</span>
                        <span className="text-sm text-gray-500 mt-0.5">{rev.clientRole}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>

            <div className="p-6 border-t border-white/5 bg-[#09090b] flex flex-wrap gap-3 items-center justify-between">
              <span className="text-sm text-gray-500 font-mono">ID: {selectedProject.id}</span>
              <div className="flex items-center space-x-3">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-lg text-xs transition-all font-semibold"
                  >
                    <Github size={14} />
                    <span>View Repository</span>
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 btn-accent-gradient hover:opacity-90 text-black font-bold px-4 py-2.5 rounded-lg text-xs transition-all accent-glow-pulse shadow-md"
                  >
                    <ExternalLink size={14} />
                    <span>Launch Live Site</span>
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
