import { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Download,
  Star,
  X,
  ArrowUpRight,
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
  Project,
} from './data/portfolioData';
import { useTextAnimations } from './hooks/useTextAnimations';

// -------------------------------------------------------------
// Projects are grouped into three thematic clusters, presented
// as one continuous numbered index (No 01 .. No N).
// -------------------------------------------------------------
type Cluster = 'client' | 'ai-ml' | 'security-iot';

const CLUSTER_META: Record<Cluster, { title: string; cmd: string }> = {
  client: { title: 'Client Work', cmd: './clients' },
  'ai-ml': { title: 'AI & Automation', cmd: './ai' },
  'security-iot': { title: 'Security & Systems', cmd: './systems' },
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

const CAT_LABEL: Record<string, string> = {
  client: 'Client',
  personal: 'Personal',
  'ai-ml': 'AI / ML',
  hackathon: 'Hackathon',
  'security-iot': 'Security',
};

const pad2 = (n: number) => String(n).padStart(2, '0');

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedNo, setSelectedNo] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useTextAnimations(true);

  // Build a flat, globally-numbered project index in cluster order.
  const numbered: { project: Project; no: number }[] = [];
  CLUSTER_ORDER.forEach((cluster) => {
    projects
      .filter((p) => PROJECT_CLUSTERS[p.id] === cluster)
      .forEach((project) => numbered.push({ project, no: numbered.length + 1 }));
  });
  const noOf = (id: string) => {
    const found = numbered.find((n) => n.project.id === id);
    return found ? pad2(found.no) : '00';
  };

  const openProject = (p: Project) => {
    setSelectedProject(p);
    setSelectedNo(noOf(p.id));
  };

  return (
    <div>
      {/* ---------------- Top bar ---------------- */}
      <header className="topbar">
        <div className="topbar__inner">
          <a href="#top" className="brand" onClick={() => setMobileMenuOpen(false)}>
            <span className="tick">/</span> Sujeet Kansal
          </a>
          <nav className="nav">
            <a href="#profile">Profile</a>
            <a href="#experience">Experience</a>
            <a href="#work">Work</a>
            <a href="#credentials">Credentials</a>
            <a href={profileInfo.mainSite} target="_blank" rel="noopener noreferrer">BizFlows ↗</a>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a href={profileInfo.resumeUrl} download className="btn btn--solid">
              <Download size={13} /> Résumé
            </a>
            <button
              className="icon-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <div className={`mnav ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="mnav__inner">
            <a href="#profile" onClick={() => setMobileMenuOpen(false)}>Profile</a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a>
            <a href="#work" onClick={() => setMobileMenuOpen(false)}>Work</a>
            <a href="#credentials" onClick={() => setMobileMenuOpen(false)}>Credentials</a>
            <a href={profileInfo.mainSite} target="_blank" rel="noopener noreferrer">BizFlows Studio ↗</a>
          </div>
        </div>
      </header>

      {/* ---------------- Hero ---------------- */}
      <section id="top" className="hero">
        <div className="wrap">
          <div className="hero__grid">
            <div data-reveal>
              <span className="hero__badge">◆ EC-Council CEH — Certified Ethical Hacker</span>
              <h1 className="hero__title">
                Secure<br />systems<span className="red">,</span><br />shipped.
              </h1>
              <p className="hero__lede">{profileInfo.shortIntro}</p>
              <div className="hero__meta">
                <span><b>Role</b> — Software Engineer</span>
                <span><b>Focus</b> — Full-Stack · Security · AI</span>
                <span><b>Based</b> — Noida, IN</span>
              </div>
              <div className="hero__actions">
                <a href="#work" className="btn">View Work</a>
                <a href={profileInfo.github} target="_blank" rel="noopener noreferrer" className="btn">
                  <Github size={13} /> GitHub
                </a>
                <a href={`mailto:${profileInfo.email}`} className="btn">
                  <Mail size={13} /> Email
                </a>
              </div>
            </div>

            <div className="portrait" data-reveal data-reveal-delay="150">
              <div className="portrait__frame">
                <img src="/sujeet_photo.jpg" alt="Sujeet Kansal" />
              </div>
              <div className="portrait__cap">
                <b>Sujeet Kansal</b>
                <span>NOIDA · IN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap"><hr className="rule" /></div>

      {/* ---------------- 01 Profile + Education ---------------- */}
      <section id="profile" className="section">
        <div className="wrap">
          <div className="section__head" data-reveal>
            <span className="section__index">§ 01 / Profile</span>
            <h2 className="section__title">About &amp; Education</h2>
            <p className="section__note">Dual focus in full-stack engineering and cybersecurity — building secure-by-design systems.</p>
          </div>

          <div className="about-grid">
            <div className="panel" data-reveal>
              <div className="panel__k">The short version</div>
              <p>
                As the <strong>Founder of BizFlows Studio</strong>, I lead a small studio building
                responsive applications, full-stack client dashboards, and automated AI software.
              </p>
              <p>
                My dual focus in <strong>full-stack development</strong> and <strong>cybersecurity</strong>{' '}
                lets me write secure-by-design applications — I audit dependencies, run OWASP-aligned
                vulnerability assessments, and harden API boundaries.
              </p>
              <div className="tagrow">
                <span className="pill">Full-Stack Architecture</span>
                <span className="pill">Cybersecurity Auditing</span>
                <span className="pill">AI Integration</span>
              </div>
            </div>

            <div className="panel" data-reveal data-reveal-delay="120">
              <div className="panel__k">Education</div>
              <div className="edu">
                <div className="edu__deg">{education.college.degree}</div>
                <div className="edu__meta">{education.college.institution} · {education.college.location}</div>
                <div className="edu__meta">Specialization: {education.college.specialization}</div>
                <span className="edu__cgpa">CGPA {education.college.cgpa} · {education.college.status}</span>
              </div>
              <ul className="edu-list">
                {education.schools.map((school, i) => (
                  <li key={i}>
                    <span>{school.name}</span>
                    <span>{school.location}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 02 Experience ---------------- */}
      <section id="experience" className="section section--tint">
        <div className="wrap">
          <div className="section__head" data-reveal>
            <span className="section__index">§ 02 / Experience</span>
            <h2 className="section__title">Where I&apos;ve Shipped</h2>
            <p className="section__note">Internships, consulting, and a founded studio — delivery and security in equal measure.</p>
          </div>

          <div className="exp">
            {experiences.map((exp, idx) => (
              <div className="exp__row" key={idx} data-reveal>
                <div>
                  <div className="exp__period">{exp.period}</div>
                  <div className="exp__loc">{exp.location}</div>
                </div>
                <div>
                  <div className="exp__role">{exp.role}</div>
                  <div className="exp__co">
                    {exp.companyUrl ? (
                      <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer">
                        {exp.company} <ArrowUpRight size={13} style={{ display: 'inline', verticalAlign: '-2px' }} />
                      </a>
                    ) : exp.company}
                  </div>
                  <ul className="exp__list">
                    {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                  {exp.certificateUrl && (
                    <div className="exp__cert">
                      <a href={exp.certificateUrl} download>
                        <Download size={12} /> Internship certificate
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 03 Selected Work ---------------- */}
      <section id="work" className="section">
        <div className="wrap">
          <div className="section__head" data-reveal>
            <span className="section__index">§ 03 / Selected Work</span>
            <h2 className="section__title">Project Index</h2>
            <p className="section__note">{numbered.length} builds across client work, AI, and security. Select a row for detail.</p>
          </div>

          {CLUSTER_ORDER.map((cluster) => {
            const meta = CLUSTER_META[cluster];
            const items = projects.filter((p) => PROJECT_CLUSTERS[p.id] === cluster);
            if (items.length === 0) return null;

            return (
              <div className="cluster" key={cluster}>
                <div className="cluster__head" data-reveal>
                  <h3 className="cluster__title">{meta.title}</h3>
                  <span className="cluster__cmd">$ ls {meta.cmd}</span>
                </div>

                {items.map((p) => (
                  <button key={p.id} className="proj" onClick={() => openProject(p)} data-reveal>
                    <span className="proj__no">№ {noOf(p.id)}</span>
                    <span className="proj__main">
                      <span className="proj__title">{p.title}</span>
                      <span className="proj__sub">{p.subtitle}</span>
                      <span className="proj__desc">{p.description}</span>
                      <span className="proj__tags">
                        {p.techStack.slice(0, 6).map((t) => <span className="chip" key={t}>{t}</span>)}
                      </span>
                    </span>
                    <span className="proj__right">
                      <span className="proj__cat">{CAT_LABEL[p.category] ?? p.category}</span>
                      {p.reviews && p.reviews.length > 0 && (
                        <span className="proj__star"><Star size={11} fill="currentColor" /> Client review</span>
                      )}
                      <span className="proj__go">Open <ArrowUpRight size={13} /></span>
                    </span>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------- 04 Credentials ---------------- */}
      <section id="credentials" className="section section--tint">
        <div className="wrap">
          <div className="section__head" data-reveal>
            <span className="section__index">§ 04 / Credentials</span>
            <h2 className="section__title">Certifications</h2>
            <p className="section__note">{certifications.length} credentials — from CEH to NPTEL electives and IBM tracks.</p>
          </div>

          <div className="cert-grid">
            {certifications.map((cert, idx) => (
              <div className="cert" key={idx} data-reveal>
                <div>
                  <div className="cert__top">
                    <span className="cert__no">№ {pad2(idx + 1)}</span>
                    {cert.score && <span className="cert__score">{cert.score}</span>}
                  </div>
                  <div className="cert__title">{cert.title}</div>
                  <div className="cert__meta">{cert.issuer} · {cert.period}</div>
                </div>
                {cert.certificateUrl && (
                  <div className="cert__foot">
                    <a href={cert.certificateUrl} target="_blank" rel="noopener noreferrer">View ↗</a>
                    <a href={cert.certificateUrl} download><Download size={11} /> DL</a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Achievements + hobbies */}
          <div className="aside-grid">
            <div className="mini" data-reveal>
              <div className="mini__k">Achievements</div>
              {achievements.map((ach, i) => (
                <div key={i} style={{ marginBottom: 8 }}>
                  <h4>{ach.title}</h4>
                  <p>{ach.detail}</p>
                </div>
              ))}
            </div>
            <div className="mini" data-reveal data-reveal-delay="120">
              <div className="mini__k">Off the clock</div>
              <ul>
                {profileInfo.hobbies.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 05 Capabilities ---------------- */}
      <section id="capabilities" className="section">
        <div className="wrap">
          <div className="section__head" data-reveal>
            <span className="section__index">§ 05 / Capabilities</span>
            <h2 className="section__title">Stack &amp; Skills</h2>
            <p className="section__note">A working toolkit across security, languages, web, and hardware/AI.</p>
          </div>

          <div className="skills-grid">
            {skillCategories.map((cat) => (
              <div className="skillcol" key={cat.title} data-reveal>
                <div className="skillcol__k">{cat.title} <span className="dot" /></div>
                <ul>
                  {cat.skills.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer id="connect" className="foot">
        <div className="wrap">
          <div data-reveal>
            <div className="eyebrow" style={{ marginBottom: 16 }}>§ 06 / Connect</div>
            <div className="foot__big">
              Let&apos;s build<br /><a href={`mailto:${profileInfo.email}`}>something.</a>
            </div>
          </div>
          <div className="foot__row">
            <div className="foot__links">
              <a href={`mailto:${profileInfo.email}`}><Mail size={13} /> {profileInfo.email}</a>
              <a href={profileInfo.github} target="_blank" rel="noopener noreferrer"><Github size={13} /> GitHub</a>
              <a href={profileInfo.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={13} /> LinkedIn</a>
              <a href={profileInfo.mainSite} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={13} /> BizFlows Studio</a>
            </div>
            <div className="foot__copy">© {new Date().getFullYear()} Sujeet Kansal</div>
          </div>
        </div>
      </footer>

      {/* ---------------- Project modal ---------------- */}
      {selectedProject && (
        <div className="modal" onClick={() => setSelectedProject(null)}>
          <div className="modal__sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal__head">
              <div>
                <span className="modal__no">№ {selectedNo} · {CAT_LABEL[selectedProject.category] ?? selectedProject.category}</span>
                <div className="modal__title">{selectedProject.title}</div>
                <div className="modal__sub">{selectedProject.subtitle}</div>
              </div>
              <button className="modal__close" onClick={() => setSelectedProject(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="modal__body">
              <div>
                <div className="mk">Overview</div>
                <p>{selectedProject.description}</p>
              </div>

              <div>
                <div className="mk">Technical Architecture</div>
                <ul className="modal__list">
                  {selectedProject.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              </div>

              <div>
                <div className="mk">Stack &amp; Integrations</div>
                <div className="proj__tags">
                  {selectedProject.techStack.map((t) => <span className="chip" key={t}>{t}</span>)}
                </div>
              </div>

              {selectedProject.reviews && selectedProject.reviews.length > 0 && (
                <div>
                  <div className="mk">Client Testimonial</div>
                  {selectedProject.reviews.map((rev, i) => (
                    <div className="review" key={i}>
                      <div className="review__stars">{'★'.repeat(rev.rating)}</div>
                      <p>&ldquo;{rev.comment}&rdquo;</p>
                      <b>{rev.clientName}</b>
                      <span>{rev.clientRole}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="modal__foot">
              <span className="id">ID · {selectedProject.id}</span>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {selectedProject.githubUrl && (
                  <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="btn">
                    <Github size={13} /> Repository
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--solid">
                    <ArrowUpRight size={13} /> Live Site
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
