import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Check, Download, Menu, Moon, RotateCcw, Sparkles, X } from 'lucide-react';
import { DawnIntro } from './components/DawnIntro';
import './styles.css';

const links = {
  github: 'https://github.com/Meliza1009',
  linkedin: 'https://linkedin.com/in/merin-elizabeth-edgar',
  email: 'mailto:elizamerin10@gmail.com',
  resume: '/Merin_Elizabeth_Edgar_Resume.pdf',
};

const featuredProjects = [
  {
    number: '01',
    name: 'PRISM',
    subtitle: 'Paper Recognition and Intelligent Scoring Matrix',
    award: '2nd Prize · Adi Shankara AI Innovation Hackathon',
    description:
      'AI-assisted assessment platform for handwritten exams using multimodal AI and teacher-defined rubrics, with human-in-the-loop scoring, evidence, confidence levels, and learning-gap analysis.',
    tags: ['Multimodal AI', 'Teacher-defined rubrics', 'Human-in-the-loop'],
    accent: 'coral',
    url: 'https://github.com/Meliza1009/prism',
  },
  {
    number: '02',
    name: 'FreshTrack',
    subtitle: 'Food Expiry Dashboard',
    award: '3rd Prize · TinkerHack 3.0',
    description:
      'Food-expiry tracking solution with QR-based scanning for monitoring product expiry and reducing food waste.',
    tags: ['QR tracking', 'Dashboard', 'Food-waste reduction'],
    accent: 'lime',
    url: 'https://github.com/Meliza1009/Hackfinity',
  },
  {
    number: '03',
    name: 'AB Talks',
    subtitle: 'Website Redesign',
    award: 'Top 8 · Vicodathon Vibecoding Challenge',
    description:
      'Redesigned the AB Talks website as part of a two-member team, focusing on an improved, modern web experience.',
    tags: ['Web redesign', 'UX thinking', 'Team project'],
    accent: 'violet',
    url: 'https://github.com/Meliza1009/AB-TALKS-HACKATHON',
  },
  {
    number: '04',
    name: 'PagePulse',
    subtitle: 'Web Page & SEO Performance Analyzer',
    award: 'Full-stack application',
    description:
      'Full-stack analyzer that accepts a URL and evaluates SEO, metadata, accessibility, and performance across meta tags, headings, links, images, and Open Graph data.',
    tags: ['Full-stack', 'SEO & metadata', 'Accessibility'],
    accent: 'blue',
    url: 'https://github.com/Meliza1009/page-pulse',
  },
];

const moreProjects = [
  ['TIAMO', 'AI relationship companion app with an AI chatbot and personalized interactions for long-distance couples.', 'Flutter · AI · Dart', 'https://github.com/Meliza1009/teamo'],
  ['ACCESSORA', 'Accessibility-focused adaptive gaming platform for users with dyslexia, dyspraxia, ADHD, and autism.', 'React · JavaScript · UX', 'https://github.com/Meliza1009/AccessAura'],
  ['Blood Bridge', 'Real-time blood donation platform connecting hospitals and voluntary donors with matching and urgent requests.', 'MERN · Real-time data', 'https://github.com/Meliza1009/blood-mevin'],
  ['Equipment Sharing Platform', 'Rental management platform with role-based access, QR verification, geolocation, and UPI payments.', 'MERN · QR · APIs'],
  ['Trash2Treasure', 'Python waste analytics solution covering classification, recycling trends, and profitability analysis.', 'Python · Data analytics', 'https://github.com/Meliza1009/cashtrash'],
  ['Zen Installer', 'Modular Python CLI/TUI for automating security-tool installation, updates, and management in WSL2.', 'Python · CLI · Linux/WSL2', 'https://github.com/Meliza1009/zen-installer'],
  ['Rental Equipment Platform', 'Accessible rural-community rental platform designed for non-technical users.', 'MERN · Accessibility'],
];

const skills = {
  Languages: ['C', 'Python', 'Java', 'JavaScript', 'TypeScript', 'Dart'],
  'Web & Development': ['HTML', 'CSS', 'React', 'MERN Stack', 'Next.js', 'Flutter'],
  'AI / ML': ['Machine Learning', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Generative AI', 'Agentic AI'],
  'Data & Analytics': ['SQL', 'Microsoft Excel', 'Power BI', 'Data Visualization', 'Dashboard Development'],
  'Backend & Databases': ['Node.js', 'Express.js', 'Spring Boot', 'MongoDB', 'PostgreSQL', 'Supabase'],
  Tools: ['Git', 'GitHub', 'APIs', 'CLI Tools', 'Linux/WSL2', 'Google Workspace'],
};

function SectionLabel({ children, number }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function ButtonLink({ href, children, secondary = false, download = false }) {
  return (
    <a className={`button ${secondary ? 'button-secondary' : ''}`} href={href} download={download}>
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dusk, setDusk] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    document.body.dataset.theme = dusk ? 'dusk' : 'dawn';
  }, [dusk]);

  // Lock body scroll while DAWN intro is active
  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [showIntro]);

  const closeMenu = () => setMenuOpen(false);

  const handleReplayIntro = () => {
    setIntroKey((prev) => prev + 1);
    setShowIntro(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name');
    const email = form.get('email');
    const message = form.get('message');
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `${links.email}?subject=${subject}&body=${body}`;
    setContactSent(true);
  };

  return (
    <div className="site-shell">
      {/* "DAWN" ABSTRACT CINEMATIC SUNRISE INTRO PRELUDE */}
      {showIntro && (
        <DawnIntro
          key={introKey}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* MAIN PROFESSIONAL RECRUITER PORTFOLIO */}
      <div className="portfolio-shell">
        <header className="topbar">
          <a className="wordmark" href="#top" onClick={closeMenu}>
            <span className="wordmark-mark">ME</span>
            <span>Merin Elizabeth Edgar</span>
          </a>
          <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
            {['About', 'Projects', 'Experience', 'Achievements', 'Skills', 'Roadmap', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            ))}
            <a className="nav-resume" href={links.resume} download>
              Resume <Download size={14} />
            </a>
          </nav>

          <div className="top-actions">
            <button
              className="replay-intro-btn"
              onClick={handleReplayIntro}
              title="Replay DAWN Cinematic Intro"
              aria-label="Replay DAWN Cinematic Intro"
            >
              <RotateCcw size={13} /> Replay DAWN ✦
            </button>
            <button className="icon-button theme-toggle" onClick={() => setDusk((value) => !value)} aria-label={`Switch to ${dusk ? 'Dawn' : 'Dusk'} theme`} title={`Switch to ${dusk ? 'Dawn' : 'Dusk'} theme`}>
              {dusk ? <Sparkles size={17} /> : <Moon size={17} />}<span>{dusk ? 'Dawn' : 'Dusk'}</span>
            </button>
            <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>

        <main id="top">
          <section className="hero container">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="status-dot" /> Open to internship opportunities
              </p>
              <h1>
                Building useful things<br />
                <em>with curiosity.</em>
              </h1>
              <p className="hero-text">
                Third-year Computer Science & Engineering undergraduate interested in AI/ML, software engineering, full-stack development, and data analytics.
              </p>
              <div className="hero-actions">
                <ButtonLink href={links.resume} download>
                  Download resume
                </ButtonLink>
                <a className="text-link" href="#contact">
                  Let’s connect <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="hero-proof">
                <span className="proof-number">04</span>
                <span>
                  <strong>award-winning projects</strong>
                  <br />built with purpose
                </span>
              </div>
            </div>
            <div className="hero-profile">
              <div className="portrait">
                <img src="/images/profile.jpg" alt="Merin Elizabeth Edgar" className="portrait-img" />
                <div className="portrait-badge">
                  <span>Merin Elizabeth Edgar</span>
                  <small>CSE Undergraduate</small>
                </div>
              </div>
              <div className="profile-meta">
                <span>Based in</span>
                <strong>Thrissur, Kerala</strong>
                <span>CSE · 2024—2028</span>
              </div>
            </div>
            <div className="hero-bottom">
              <span>Scroll to explore</span>
              <span className="scroll-line" />
            </div>
          </section>

          <section className="about section container" id="about">
            <SectionLabel number="01">A little about me</SectionLabel>
            <div className="about-grid">
              <div>
                <h2>
                  Curious by default.<br />
                  <em>Useful by design.</em>
                </h2>
              </div>
              <div className="about-body">
                <p>
                  I am a third-year Computer Science & Engineering undergraduate with hands-on experience in AI/ML, software development, full-stack development, and data analytics. I enjoy turning messy problems into practical, data-driven solutions.
                </p>
                <p>
                  Through hackathons, ideathons, and technical projects, I build solutions that balance intelligent systems, thoughtful interfaces, and real-world usefulness. I am currently open to internship opportunities in AI/ML, software engineering, full-stack development, and data analytics.
                </p>
                <div className="education-card">
                  <span className="card-kicker">Education</span>
                  <strong>Sahrdaya College of Engineering & Technology</strong>
                  <span>B.Tech — Computer Science & Engineering</span>
                  <span>2024—2028 · Third Year, 2026 · Thrissur, Kerala</span>
                </div>
              </div>
            </div>
          </section>

          <section className="projects section container" id="projects">
            <SectionLabel number="02">Selected work</SectionLabel>
            <div className="section-heading">
              <h2>
                Projects that made<br />
                <em>an impact.</em>
              </h2>
              <p>A selection of ideas turned into working prototypes, competition entries, and tools with a purpose.</p>
            </div>
            <div className="project-grid">
              {featuredProjects.map((project) => (
                <a
                  className={`project-card ${project.accent}`}
                  href={project.url || undefined}
                  key={project.name}
                  target={project.url ? '_blank' : undefined}
                  rel={project.url ? 'noreferrer' : undefined}
                >
                  <div className="project-top">
                    <span>{project.number}</span>
                    <ArrowUpRight size={20} />
                  </div>
                  <div className="project-content">
                    <span className="award">{project.award}</span>
                    <h3>{project.name}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p>{project.description}</p>
                    <div className="tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <div className="more-projects">
              <div className="more-heading">
                <span>More projects</span>
                <span>Explorations, experiments, and side quests</span>
              </div>
              <div className="more-list">
                {moreProjects.map(([name, desc, tech, url]) => (
                  <a
                    href={url || undefined}
                    className="more-item"
                    key={name}
                    target={url ? '_blank' : undefined}
                    rel={url ? 'noreferrer' : undefined}
                  >
                    <div>
                      <h3>{name}</h3>
                      <p>{desc}</p>
                    </div>
                    <div className="more-meta">
                      <span>{tech}</span>
                      <ArrowUpRight size={17} />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="experience section container" id="experience">
            <SectionLabel number="03">Experience</SectionLabel>
            <div className="experience-entry">
              <div className="experience-title">
                <p className="eyebrow">2026 · Analytics Career Connect (ACC)</p>
                <h2>
                  Data Analytics<br />
                  <em>OJT</em>
                </h2>
              </div>
              <div className="experience-detail">
                  <p>Gained hands-on experience turning structured data into clear, decision-ready stories across spreadsheets and dashboards.</p>
                <div className="experience-skills">
                  {[
                    'Microsoft Excel',
                    'Power BI',
                    'Google Sheets',
                    'Data cleaning',
                    'Data visualization',
                    'Pivot tables',
                    'Charts',
                    'Slicers & filters',
                    'Structured data analysis',
                  ].map((item) => (
                    <span key={item}>
                      <Check size={14} />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="volunteer-card">
              <span className="card-kicker">Volunteer & extracurricular</span>
              <strong>ADSSC International IEEE Conference</strong>
              <p>Supported conference activities, coordination, and event operations.</p>
              <strong>IEEE Student Activities</strong>
              <p>Actively involved in IEEE college organization activities and technical initiatives.</p>
            </div>
          </section>

          <section className="achievements section container" id="achievements">
            <SectionLabel number="04">Recognition</SectionLabel>
            <div className="achievement-heading">
              <h2>
                A few moments<br />
                <em>worth celebrating.</em>
              </h2>
              <p>Competitions and communities that have pushed me to think bigger, build faster, and collaborate better.</p>
            </div>
            <div className="achievement-list">
              {[
                ['01', '1st Prize', 'Synth and Steel · Riti 11.0 Ideathon', 'AI for Safer Workplaces'],
                ['02', '2nd Prize', 'Adi Shankara AI Innovation Hackathon', 'Project: PRISM'],
                ['03', '3rd Prize', 'TinkerHack 3.0', 'Project: FreshTrack'],
                ['04', 'Top 8', 'Vicodathon: Vibecoding Challenge', 'Among 2,000 participants · Project: AB Talks Website Redesign'],
              ].map(([num, prize, event, detail]) => (
                <div className="achievement-row" key={num}>
                  <span className="achievement-num">{num}</span>
                  <strong>{prize}</strong>
                  <span>{event}</span>
                  <span>{detail}</span>
                </div>
              ))}
            </div>
            <div className="scholarship">
              <span>Also grateful for</span>
              <strong>QWEEN Scholarship</strong>
              <span>Quantiphi / Smile Foundation</span>
            </div>
          </section>

          <section className="certifications section container">
            <SectionLabel number="05">Learning in public</SectionLabel>
            <div className="cert-grid">
              <div>
                <h2>
                  Always<br />
                  <em>in progress.</em>
                </h2>
                <p>Certifications are checkpoints, not finish lines. Each one adds another lens to the way I approach a problem.</p>
              </div>
              <div className="cert-list">
                {[
                  'IBM SkillsBuild — Agentic AI',
                  'Intel — AI Certification',
                  'ICT Academy Kerala — MERN Full Stack',
                  'NASSCOM Digital 101 — Silver',
                  'IEEE Technical Workshops',
                ].map((cert, i) => (
                  <a href="#contact" className="cert-item" key={cert}>
                    <span>0{i + 1}</span>
                    <strong>{cert}</strong>
                    <ArrowUpRight size={17} />
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="skills section container" id="skills">
            <SectionLabel number="06">Toolkit</SectionLabel>
            <div className="skills-heading">
              <h2>
                Tools for turning<br />
                <em>ideas into reality.</em>
              </h2>
            </div>
            <div className="skills-grid">
              {Object.entries(skills).map(([category, list]) => (
                <div className="skill-group" key={category}>
                  <h3>{category}</h3>
                  <div>
                    {list.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="roadmap section container" id="roadmap">
            <div className="roadmap-card">
              <div>
                <SectionLabel number="07">Current focus</SectionLabel>
                <h2>
                  Learning, building,<br />
                  <em>staying curious.</em>
                </h2>
              </div>
              <div className="roadmap-copy">
                <p>Right now, I am focused on the space where intelligent systems meet practical products. The goal is simple: keep building things that teach me something and help someone along the way.</p>
                <div className="focus-list">
                  {['AI / ML', 'Full-stack development', 'Data analytics', 'Generative AI', 'Practical projects', 'Hackathons & competitions'].map((item) => (
                    <span key={item}>
                      <span className="focus-dot" />
                      {item}
                    </span>
                  ))}
                </div>
                <div className="internship-note">
                  <span className="status-dot" />
                  <strong>Currently open to internships</strong>
                  <span>AI/ML · Software · Full-stack · Data</span>
                </div>
              </div>
            </div>
          </section>

          <section className="contact section container" id="contact">
            <div className="contact-card">
              <p className="eyebrow">Have a problem worth solving?</p>
              <h2>
                Let’s build something<br />
                <em>useful.</em>
              </h2>
              <div className="contact-layout">
                <div className="contact-intro">
                  <p>Have an idea, opportunity, or question? Send a message and it will open in your email client, ready to send.</p>
                  <a className="contact-email" href={links.email}>
                    elizamerin10@gmail.com <ArrowUpRight size={21} />
                  </a>
                  <a className="contact-phone" href="tel:+916282081746">+91 6282081746</a>
                </div>
                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <label>
                    Name
                    <input name="name" type="text" placeholder="Your name" required />
                  </label>
                  <label>
                    Email
                    <input name="email" type="email" placeholder="you@example.com" required />
                  </label>
                  <label>
                    Message
                    <textarea name="message" rows="4" placeholder="Tell me a little about your idea..." required />
                  </label>
                  <button className="button" type="submit">
                    {contactSent ? 'Email prepared' : 'Prepare email'}
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              </div>
              <div className="contact-links">
                <a href={links.linkedin}>
                  LinkedIn <ArrowUpRight size={15} />
                </a>
                <a href={links.github}>
                  GitHub <ArrowUpRight size={15} />
                </a>
                <span>
                  <span className="status-dot" />
                  Thrissur, Kerala
                </span>
                <a href={links.resume} download>
                  <Download size={17} />
                  Resume
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer container">
          <span>© 2026 Merin Elizabeth Edgar</span>
          <span>Designed & built with intention.</span>
          <button className="replay-intro-btn" onClick={handleReplayIntro}>
            <RotateCcw size={12} /> Replay DAWN ✦
          </button>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
