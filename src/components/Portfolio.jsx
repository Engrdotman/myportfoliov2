import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Chrome,
  Code2,
  Cpu,
  Database,
  Download,
  Github,
  Linkedin,
  Twitter,
  MessageCircle,
  Layers3,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  Server,
  Sun,
  X,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { Badge, ButtonLink, MagneticCard, Section } from "./ui";
import { gallery, profile, services as staticServices, stats, timeline } from "../data/portfolio";
import { loadCollection } from "../lib/storage";

const navItems = ["About", "Skills", "Projects", "Gallery", "Journey", "Contact"];
const profileInitials = profile.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

// Mapping technology names to suitable icons
const TechIcon = React.memo(({ name }) => {
  const n = name.toLowerCase();
  if (n.includes("react") || n.includes("javascript") || n.includes("frontend")) return <Chrome size={16} />;
  if (n.includes("python") || n.includes("django") || n.includes("node") || n.includes("backend")) return <Server size={16} />;
  if (n.includes("db") || n.includes("sql") || n.includes("postgres")) return <Database size={16} />;
  return <Cpu size={16} />;
});

function ImageWithFallback({ src, alt, className = "", fallbackClassName = "", placeholder = "Image placeholder", loading = "lazy" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <div className={`image-placeholder ${className} ${fallbackClassName}`} role="img" aria-label={alt || placeholder}>{placeholder}</div>;
  }
  return <img className={className} src={src} alt={alt} loading={loading} onError={() => setFailed(true)} />;
}

function Navbar({ darkMode, setDarkMode, activeSection }) {
  const [open, setOpen] = useState(false);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset";
  }, [open]);

  return (
    <header className={`site-nav ${open ? "menu-is-open" : ""}`}>
      <a className="brand-mark" href="#home">
        <strong>{profile.brand}</strong>
      </a>
      <nav id="primary-navigation" className={open ? "open" : ""} aria-label="Primary navigation">
        {navItems.map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            className={activeSection === item.toLowerCase() ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            {item}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="icon-button" type="button" onClick={() => setDarkMode((value) => !value)} aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`} aria-pressed={darkMode}>
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="icon-button mobile-menu" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="primary-navigation">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  );
}

function Hero({ projects }) {
  const featured = useMemo(() => projects.find((p) => p.featured) || projects[0], [projects]);

  return (
    <div className="hero-isolation-wrapper">
      <section className="hero-section" id="home">
        <div className="hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero-kicker">
              <Code2 size={16} />
              {profile.role} · {profile.location}
            </span>
            <h1>
              {profile.name}
            </h1>
            <p>{profile.summary}</p>
            <div className="hero-actions">
              <ButtonLink href="#projects">Explore projects</ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                Contact me
              </ButtonLink>
            </div>
            <div className="stats-row">
              {stats.map((item) => (
                <div key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="hero-console"
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <div className="console-top">
              <span />
              <span />
              <span />
              <b>current-build.tsx</b>
            </div>
            <div className="profile-orbit">
              <ImageWithFallback src={profile.avatar} alt={`Portrait of ${profile.name}`} placeholder={profileInitials} fallbackClassName="profile-avatar-fallback" loading="eager" />
              <div>
                <strong>{profile.name}</strong>
                <span>{profile.role}</span>
              </div>
            </div>
            <div className="current-project">
              <ImageWithFallback src={featured?.images?.[0] || featured?.image} alt={featured ? `${featured.title} project preview` : "Featured project preview"} placeholder="Project preview" loading="eager" />
              <div>
                <span>Current showcase</span>
                <strong>{featured?.title}</strong>
                <p>{featured?.description}</p>
              </div>
            </div>
            <div className="code-lines">
              <span>const stack = ["React", "Django", "PostgreSQL"];</span>
              <span>{'ship(product.with({ polish: "premium" }));'}</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  return (
    <MagneticCard className={`project-card${project.featured ? " featured" : ""}`}>
      <div className="project-image">
        <ImageWithFallback src={project.images?.[0] || project.image} alt={`${project.title} project screenshot`} placeholder="Project screenshot" />
        {project.featured && <span>Featured</span>}
      </div>
      <div className="project-body">
        <small>{project.category}</small>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="badge-row">
          {project.technologies.map((tech) => (
            <Badge key={tech}>
              <TechIcon name={tech} />
              {tech}
            </Badge>
          ))}
        </div>
        <div className="project-actions">
          <button type="button" className="project-details-toggle" aria-expanded={detailsOpen} onClick={() => setDetailsOpen((open) => !open)}>
            {detailsOpen ? "Hide details" : "Project details"}
          </button>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              <Github size={16} />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              <ArrowUpRight size={16} />
              Live demo
            </a>
          )}
        </div>
        {detailsOpen && <div className="project-details"><strong>Project overview</strong><p>{project.description}</p><p><strong>Category:</strong> {project.category}</p></div>}
      </div>
    </MagneticCard>
  );
}

export default function Portfolio({ openAdmin }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
  });
  const [projects, setProjects] = useState(() => loadCollection("projects"));
  const [skills, setSkills] = useState(() => loadCollection("skills"));
  const [services, setServices] = useState(() => {
    const saved = loadCollection("services");
    return saved && saved.length ? saved : staticServices;
  });
  const [activeSection, setActiveSection] = useState("");
  const [status, setStatus] = useState({ submitting: false, success: null });
  const [showFullBio, setShowFullBio] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const ids = ["about", "skills", "projects", "gallery", "journey", "contact"];
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: null });
    const data = Object.fromEntries(new FormData(e.target));
    const API_URL = import.meta.env.VITE_API_URL || "https://myportfolio-backendready.onrender.com";
    
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      setStatus({ submitting: false, success: res.ok && result.success === true, message: result.error });
      if (res.ok && result.success === true) e.target.reset();
    } catch {
      setStatus({ submitting: false, success: false, message: "Could not reach the contact service. Please try again later." });
    }
  };

  useEffect(() => {
    const sync = () => {
      setProjects(loadCollection("projects"));
      setSkills(loadCollection("skills"));
      const savedServices = loadCollection("services");
      setServices(savedServices && savedServices.length ? savedServices : staticServices);
    };
    window.addEventListener("storage", sync);
    window.addEventListener("portfolio-data", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("portfolio-data", sync);
    };
  }, []);

  const featured = useMemo(() => projects.filter((project) => project.featured), [projects]);

  return (
    <main className={darkMode ? "portfolio-app dark" : "portfolio-app light"}>
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        activeSection={activeSection} 
      />
      <Hero projects={projects} />

      <Section id="about" eyebrow="About" title="Software developer building full-stack applications.">
        <div className="about-grid">
          <MagneticCard>
            <ImageWithFallback className="about-image" src={profile.aboutImage} alt={`Portrait of ${profile.name}`} placeholder={profileInitials} fallbackClassName="profile-avatar-fallback" />
          </MagneticCard>
          <div className="about-copy">
          <div className="about-bio">
            <p>
              I’m <strong>{profile.name}</strong>, a software developer with practical experience across frontend and backend development, database modelling, authentication, API integration, and deployment.
            </p>
            <p className="education-line"><strong>Education</strong><br />{profile.education}</p>
            {showFullBio && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.4 }}
                style={{ overflow: "hidden" }}
              >
                <p>
                  My work includes building full-stack applications, working with relational databases, implementing authentication and integrating APIs.
                </p>
                <p>
                  I’m interested in practical software that supports real operational needs, including school, hotel and receipt management workflows.
                </p>
                <p>
                  I’m constantly learning, experimenting with new technologies, and improving my development workflow to build production-ready applications that solve real problems.
                </p>
              </motion.div>
            )}
            <button 
              className="btn-text" 
              onClick={() => setShowFullBio(!showFullBio)}
              style={{ color: "var(--accent)", fontSize: "0.9rem", fontWeight: 600, padding: 0, marginTop: "0.5rem", background: "none", border: "none", cursor: "pointer" }}
            >
              {showFullBio ? "Show less" : "Read more about my background..."}
            </button>
          </div>
            <div className="capability-grid">
              <span>
                <Code2 /> Frontend systems
              </span>
              <span>
                <Database /> Backend APIs
              </span>
              <span>
                <Layers3 /> Admin dashboards
              </span>
            </div>
          </div>
        </div>
      </Section>

      <Section id="projects" eyebrow="Selected projects" title="Software for education, hospitality and retail workflows.">
        <div className="project-grid">
          {[...featured, ...projects.filter((project) => !project.featured)].map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="Technical skills" title="Tools and areas I work with.">
        <div className="skills-grid">
          {skills.map((skill) => (
            <MagneticCard className="skill-card" key={skill.name}>
              <div className="skill-header">
                <TechIcon name={skill.name} />
                <div><strong>{skill.name}</strong><span>{skill.group}</span></div>
              </div>
            </MagneticCard>
          ))}
        </div>
      </Section>

      <Section id="journey" eyebrow="Experience" title="Education and selected project work.">
        <div className="timeline">
          {timeline.map((item) => (
            <MagneticCard className="timeline-item" key={item.title}>
              <span>{item.period}</span>
              <div className="experience-content">
                <h3>{item.title}</h3>
                {item.points ? (
                  <ul className="experience-list">
                    {item.points.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{item.body}</p>
                )}
              </div>
            </MagneticCard>
          ))}
        </div>
      </Section>

      <Section id="gallery" eyebrow="Gallery" title="People and moments that matter.">
        <div className="gallery-grid">
          {gallery.map((photo) => (
            <figure className="gallery-item" key={photo.src}>
              <ImageWithFallback className="gallery-placeholder" src={photo.src} alt={photo.alt} placeholder="Gallery photo" />
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </Section>

      <Section id="services" eyebrow="Services" title="Ways I can help teams and founders build better.">
        <div className="service-grid">
          {services.map((service) => (
            <MagneticCard key={service.title || service}>
              <div className="service-info">
                <h3>{service.title || service}</h3>
                {service.description && <p style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '0.5rem' }}>{service.description}</p>}
                {service.examples && (
                  <div style={{ marginTop: '1.25rem' }}>
                    <small style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.5 }}>Related Examples</small>
                    <div className="badge-row" style={{ marginTop: '0.5rem' }}>
                      {service.examples.map(ex => <Badge key={ex}>{ex}</Badge>)}
                    </div>
                  </div>
                )}
              </div>
            </MagneticCard>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Have a product idea or role in mind?">
        <div className="contact-panel">
          <div>
            <p>
              Reach out for collaborations, freelance builds, dashboard systems, portfolio platforms, or full-stack
              product work.
            </p>
            <div className="social-row">
              {profile.socials.map((social) => (
                <a href={social.href} target="_blank" rel="noreferrer" key={social.label} aria-label={social.label} title={social.label}>
                  {social.label.toLowerCase().includes("github") ? <Github size={20} /> : social.label.toLowerCase().includes("linkedin") ? <Linkedin size={20} /> : social.label.toLowerCase().includes("twitter") ? <Twitter size={20} /> : <MessageCircle size={20} />}
                </a>
              ))}
            </div>
          </div>
          <form onSubmit={handleContactSubmit}>
            <div className="contact-quick-links">
              <a href={`mailto:${profile.email}`} className="quick-link"><Mail size={16}/> {profile.email}</a>
              <a href="https://wa.me/2348165596993" target="_blank" rel="noreferrer" className="btn secondary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
                <MessageSquare size={18}/> 
                <span>Start WhatsApp Chat</span>
              </a>
            </div>
            <label className="contact-label">Name<input name="name" autoComplete="name" maxLength={100} required /></label>
            <label className="contact-label">Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
            <label className="contact-label">Subject<input name="subject" maxLength={160} required /></label>
            <label className="contact-label">Message<textarea name="message" maxLength={5000} required /></label>
            <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <button className="btn primary" type="submit" disabled={status.submitting}>
              <Mail size={16} />
              {status.submitting ? "Sending..." : "Send message"}
            </button>
            {status.success === true && <p role="status" className="form-success">Message sent successfully.</p>}
            {status.success === false && <p role="alert" className="form-error">{status.message || "Unable to send your message. Please try again."}</p>}
            {profile.resumeUrl && <a className="resume-link" href={profile.resumeUrl}>
              <Download size={16} /> Download resume
            </a>}
          </form>
        </div>
      </Section>
      <footer className="simple-footer">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        <a href="#admin" onClick={(e) => { e.preventDefault(); openAdmin(); }} className="admin-trigger">Admin Access</a>
      </footer>
    </main>
  );
}
