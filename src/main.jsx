import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Check, Download, Menu, Moon, Sparkles, X } from 'lucide-react';
import './styles.css';

const links = {
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
  email: 'mailto:merin@example.com',
  resume: '/resume.pdf',
};

const featuredProjects = [
  { number: '01', name: 'PRISM', subtitle: 'Paper Recognition and Intelligent Scoring Matrix', award: '2nd Prize · Adi Shankara AI Innovation Hackathon', description: 'AI-assisted handwritten exam assessment that keeps teachers in the loop while making rubric-based scoring more consistent.', tags: ['Multimodal AI', 'Human-in-the-loop', 'Learning-gap analysis'], accent: 'coral' },
  { number: '02', name: 'FreshTrack', subtitle: 'Food Expiry Dashboard', award: '3rd Prize · TinkerHack 3.0', description: 'A QR-powered food expiry tracking dashboard designed to reduce avoidable waste and make kitchen inventory easier to act on.', tags: ['QR tracking', 'Dashboard', 'Food-waste reduction'], accent: 'lime' },
  { number: '03', name: 'AB Talks', subtitle: 'Website Redesign', award: 'Top 8 · Vicodathon Vibecoding Challenge', description: 'A sharper, more welcoming web experience for AB Talks, designed and built as part of a two-member team.', tags: ['Web redesign', 'UX thinking', 'Team project'], accent: 'violet' },
  { number: '04', name: 'PagePulse', subtitle: 'Web Page & SEO Performance Analyzer', award: 'Full-stack application', description: 'URL analysis with a clear read on metadata, accessibility, performance, and Open Graph health.', tags: ['Full-stack', 'SEO analysis', 'Performance insights'], accent: 'blue' },
];

const moreProjects = [
  ['TIAMO', 'A thoughtful digital experience for discovering and connecting around shared interests.', 'React · CSS'],
  ['ACCESSORA', 'An accessible-first concept built to make everyday services easier to find and use.', 'JavaScript · UX'],
  ['Blood Bridge', 'A simple bridge between blood donors, urgent requests, and local communities.', 'MERN Stack'],
  ['Equipment Sharing Platform', 'A peer-to-peer platform for borrowing, listing, and managing useful equipment.', 'React · Node.js'],
  ['Trash2Treasure', 'A sustainability concept that reframes waste as a source of creativity and value.', 'HTML · CSS · JavaScript'],
  ['Zen Installer', 'A calmer, clearer installation flow that keeps setup focused and understandable.', 'Java · UI design'],
  ['Rental Equipment Platform', 'A practical rental workflow for equipment discovery, availability, and requests.', 'MERN Stack'],
];

const skills = {
  Languages: ['C', 'Python', 'Java', 'JavaScript', 'TypeScript', 'Dart'],
  'Web & Development': ['HTML', 'CSS', 'React', 'MERN Stack', 'Next.js', 'Flutter'],
  'AI / ML': ['Machine Learning', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Generative AI', 'Agentic AI'],
  'Data & Analytics': ['SQL', 'Microsoft Excel', 'Power BI', 'Data Visualization', 'Dashboard Development'],
  'Backend & Databases': ['Node.js', 'Express.js', 'Spring Boot', 'MongoDB'],
};

function SectionLabel({ children, number }) { return <div className="section-label"><span>{number}</span><span>{children}</span></div>; }
function ButtonLink({ href, children, secondary = false, download = false }) { return <a className={`button ${secondary ? 'button-secondary' : ''}`} href={href} download={download}>{children}<ArrowUpRight size={16} /></a>; }

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  useEffect(() => { document.body.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <header className="topbar">
      <a className="wordmark" href="#top" onClick={closeMenu}><span className="wordmark-mark">ME</span><span>Merin Elizabeth Edgar</span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        {['About', 'Projects', 'Experience', 'Achievements', 'Skills', 'Roadmap', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-resume" href={links.resume} download>Resume <Download size={14} /></a>
      </nav>
      <div className="top-actions"><button className="icon-button" onClick={() => setDark(value => !value)} aria-label="Toggle color theme">{dark ? <Moon size={17} /> : <Sparkles size={17} />}</button><button className="menu-toggle" onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button></div>
    </header>

    <main id="top">
      <section className="hero container">
        <div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> Available for meaningful opportunities</p><h1>Building useful things<br /><em>with curiosity.</em></h1><p className="hero-text">Third-year Computer Science & Engineering undergraduate interested in AI/ML, software engineering, full-stack development, and data analytics.</p><div className="hero-actions"><ButtonLink href={links.resume} download>Download resume</ButtonLink><a className="text-link" href="#projects">Explore my work <ArrowUpRight size={16} /></a></div></div>
        <div className="hero-profile"><div className="portrait"><div className="portrait-initials">ME</div><span className="portrait-note">Profile photo<br />coming soon</span></div><div className="profile-meta"><span>Based in</span><strong>Thrissur, Kerala</strong><span>CSE · 2024—2028</span></div></div>
        <div className="hero-bottom"><span>Scroll to explore</span><span className="scroll-line" /></div>
      </section>

      <section className="about section container" id="about"><SectionLabel number="01">A little about me</SectionLabel><div className="about-grid"><div><h2>Curious by default.<br /><em>Useful by design.</em></h2></div><div className="about-body"><p>I am a Computer Science & Engineering student who enjoys taking a messy problem and finding the clearest way through it. My work sits at the intersection of intelligent systems, thoughtful interfaces, and data that can actually support a decision.</p><p>Whether I am building an AI assessment tool, analyzing a web page, or competing at a hackathon, I care about the details that make technology feel more human and more useful.</p><div className="education-card"><span className="card-kicker">Education</span><strong>Sahrdaya College of Engineering & Technology</strong><span>B.Tech Computer Science & Engineering</span><span>2024—2028 · Thrissur, Kerala</span></div></div></div></section>

      <section className="projects section container" id="projects"><SectionLabel number="02">Selected work</SectionLabel><div className="section-heading"><h2>Projects that made<br /><em>an impact.</em></h2><p>A selection of ideas turned into working prototypes, competition entries, and tools with a purpose.</p></div><div className="project-grid">{featuredProjects.map(project => <article className={`project-card ${project.accent}`} key={project.name}><div className="project-top"><span>{project.number}</span><ArrowUpRight size={20} /></div><div className="project-content"><span className="award">{project.award}</span><h3>{project.name}</h3><p className="project-subtitle">{project.subtitle}</p><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div><div className="more-projects"><div className="more-heading"><span>More projects</span><span>Explorations, experiments, and side quests</span></div><div className="more-list">{moreProjects.map(([name, desc, tech]) => <a href={links.github} className="more-item" key={name}><div><h3>{name}</h3><p>{desc}</p></div><div className="more-meta"><span>{tech}</span><ArrowUpRight size={17} /></div></a>)}</div></div></section>

      <section className="experience section container" id="experience"><SectionLabel number="03">Experience</SectionLabel><div className="experience-entry"><div className="experience-title"><p className="eyebrow">2026 · Analytics Career Connect (ACC)</p><h2>Data Analytics<br /><em>OJT</em></h2></div><div className="experience-detail"><p>A hands-on introduction to turning structured data into clear, decision-ready stories across spreadsheets and dashboards.</p><div className="experience-skills">{['Microsoft Excel', 'Power BI', 'Google Sheets', 'Data cleaning', 'Data visualization', 'Pivot tables', 'Charts', 'Slicers & filters'].map(item => <span key={item}><Check size={14} />{item}</span>)}</div></div></div></section>

      <section className="achievements section container" id="achievements"><SectionLabel number="04">Recognition</SectionLabel><div className="achievement-heading"><h2>A few moments<br /><em>worth celebrating.</em></h2><p>Competitions and communities that have pushed me to think bigger, build faster, and collaborate better.</p></div><div className="achievement-list">{[['01', '1st Prize', 'Synth and Steel · Riti 11.0 Ideathon', 'AI for Safer Workplaces'], ['02', '2nd Prize', 'Adi Shankara AI Innovation Hackathon', 'Project: PRISM'], ['03', '3rd Prize', 'TinkerHack 3.0', 'Project: FreshTrack'], ['04', 'Top 8', 'Vicodathon: Vibecoding Challenge', 'Among 2,000 participants · Project: AB Talks Website Redesign']].map(([num, prize, event, detail]) => <div className="achievement-row" key={num}><span className="achievement-num">{num}</span><strong>{prize}</strong><span>{event}</span><span>{detail}</span></div>)}</div><div className="scholarship"><span>Also grateful for</span><strong>QWEEN Scholarship</strong><span>Quantiphi / Smile Foundation</span></div></section>

      <section className="certifications section container"><SectionLabel number="05">Learning in public</SectionLabel><div className="cert-grid"><div><h2>Always<br /><em>in progress.</em></h2><p>Certifications are checkpoints, not finish lines. Each one adds another lens to the way I approach a problem.</p></div><div className="cert-list">{['IBM SkillsBuild — Agentic AI', 'Intel — AI Certification', 'ICT Academy Kerala — MERN Full Stack', 'NASSCOM Digital 101 — Silver', 'IEEE Technical Workshops'].map((cert, i) => <a href="#contact" className="cert-item" key={cert}><span>0{i + 1}</span><strong>{cert}</strong><ArrowUpRight size={17} /></a>)}</div></div></section>

      <section className="skills section container" id="skills"><SectionLabel number="06">Toolkit</SectionLabel><div className="skills-heading"><h2>Tools for turning<br /><em>ideas into reality.</em></h2></div><div className="skills-grid">{Object.entries(skills).map(([category, list]) => <div className="skill-group" key={category}><h3>{category}</h3><div>{list.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div></section>

      <section className="roadmap section container" id="roadmap"><div className="roadmap-card"><div><SectionLabel number="07">Current focus</SectionLabel><h2>Learning, building,<br /><em>staying curious.</em></h2></div><div className="roadmap-copy"><p>Right now, I am focused on the space where intelligent systems meet practical products. The goal is simple: keep building things that teach me something and help someone along the way.</p><div className="focus-list">{['AI / ML', 'Full-stack development', 'Data analytics', 'Generative AI', 'Practical projects', 'Hackathons & competitions'].map(item => <span key={item}><span className="focus-dot" />{item}</span>)}</div></div></div></section>

      <section className="contact section container" id="contact"><div className="contact-card"><p className="eyebrow">Have a problem worth solving?</p><h2>Let’s build something<br /><em>useful.</em></h2><a className="contact-email" href={links.email}>merin@example.com <ArrowUpRight size={21} /></a><div className="contact-links"><a href={links.linkedin}>LinkedIn <ArrowUpRight size={15} /></a><a href={links.github}>GitHub <ArrowUpRight size={15} /></a><span><span className="status-dot" />Thrissur, Kerala</span><a href={links.resume} download><Download size={17} />Resume</a></div></div></section>
    </main>
    <footer className="footer container"><span>© 2026 Merin Elizabeth Edgar</span><span>Designed & built with intention.</span><a href="#top">Back to top ↑</a></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
