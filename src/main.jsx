import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  Award,
  BadgeCheck,
  Beaker,
  Brain,
  CloudSun,
  Code2,
  CodeXml,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  Folder,
  Github,
  GitBranch,
  GraduationCap,
  Infinity as InfinityIcon,
  Layers,
  LayoutGrid,
  Linkedin,
  ListTodo,
  Mail,
  Menu,
  Monitor,
  Moon,
  Network,
  Palette,
  Plus,
  Rocket,
  Server,
  Shield,
  Star,
  Sun,
  Terminal,
  UserSquare,
  X
} from "lucide-react";
import "./styles.css";

const NAV_ITEMS = ["Home", "About", "Skills", "Projects", "Education", "Certificate", "Contact"];

const CONTACT = {
  email: "nayyabshehzadi2020@gmail.com",
  github: "https://github.com/nayabhu",
  linkedin: "https://www.linkedin.com/in/nayyab-shehzadi"
};

const FYP_URL = "https://aitg.litgreytechnologies.com/portal";

const STATS = [
  { icon: Rocket, value: "01+", label: "Major Project Completed" },
  { icon: Folder, value: "08+", label: "Frontend Projects Completed" },
  { icon: CodeXml, value: "10+", label: "Technologies Learned" },
  { icon: InfinityIcon, value: "∞", label: "Passion for Learning" }
];

const AI_CONCEPTS = [
  { title: "Backtracking", desc: "Solving problems by exploring all possible solutions." },
  { title: "Constraint Propagation", desc: "Narrowing domains before the search expands." },
  { title: "Forward Checking", desc: "Pruning invalid options early during assignment." },
  { title: "CSP", desc: "Constraint Satisfaction Problems and techniques." },
  { title: "Heuristic", desc: "Approximations and rules of thumb for optimization." }
];

const TECH_STACK = [
  {
    title: "Frontend",
    items: [
      { icon: CodeXml, label: "HTML5", tone: "orange" },
      { icon: Palette, label: "CSS3", tone: "blue" },
      { icon: Code2, label: "JavaScript", tone: "yellow" },
      { icon: Cpu, label: "React.js", tone: "cyan" },
      { icon: Monitor, label: "Responsive Design", tone: "violet" }
    ]
  },
  {
    title: "Backend",
    items: [
      { icon: Server, label: "Node.js", tone: "green" },
      { icon: Network, label: "Express.js", tone: "slate" },
      { icon: Layers, label: "REST APIs", tone: "violet" },
      { icon: Database, label: "Database Integration", tone: "blue" },
      { icon: Shield, label: "API Authentication", tone: "cyan" }
    ]
  },
  {
    title: "Database",
    items: [
      { icon: Database, label: "MySQL", tone: "blue" },
      { icon: Layers, label: "Schema Design", tone: "green" },
      { icon: Network, label: "Data Modeling", tone: "violet" }
    ]
  },
  {
    title: "Tools",
    items: [
      { icon: GitBranch, label: "Git", tone: "orange" },
      { icon: Github, label: "GitHub", tone: "slate" },
      { icon: Code2, label: "VS Code", tone: "blue" },
      { icon: Terminal, label: "Postman", tone: "orange" },
      { icon: Database, label: "MySQL Workbench", tone: "cyan" }
    ]
  },
  {
    title: "Concepts",
    items: [
      { icon: Layers, label: "OOP", tone: "violet" },
      { icon: Network, label: "Data Structures", tone: "cyan" },
      { icon: Server, label: "REST Architecture", tone: "green" },
      { icon: Shield, label: "Authentication", tone: "blue" },
      { icon: LayoutGrid, label: "MVC", tone: "yellow" },
      { icon: Database, label: "Database Design", tone: "orange" }
    ]
  }
];

const FEATURED_PROJECT = {
  number: "01",
  title: "AI Based University Timetable System",
  tech: ["React.js", "Node.js", "Express.js", "MySQL"],
  description:
    "An intelligent timetable generation system that uses constraint satisfaction algorithms to automatically create conflict-free schedules for courses, faculty and rooms."
};

const LAB_PROJECTS = [
  { icon: UserSquare, title: "Profile Card", tech: "HTML - CSS", tone: "violet" },
  { icon: LayoutGrid, title: "Flexbox vs Grid", tech: "CSS", tone: "blue" },
  { icon: ListTodo, title: "Todo Application", tech: "JavaScript", tone: "green" },
  { icon: CloudSun, title: "Weather Dashboard", tech: "JS - API", tone: "cyan" },
  { icon: Beaker, title: "Animated Landing Page", tech: "CSS - JS", tone: "orange" },
  { icon: Layers, title: "UI Component Kit", tech: "JavaScript", tone: "yellow" },
  { icon: Monitor, title: "Portfolio Website", tech: "HTML - CSS - JS", tone: "violet" },
  { icon: Folder, title: "E-Commerce Storefront", tech: "JS - LocalStorage", tone: "green" }
];

const FYP_ROWS = [
  { label: "Role", value: "Full-Stack Developer", accent: false },
  { label: "Frontend", value: "React.js", accent: true },
  { label: "Backend", value: "Node.js, Express.js", accent: true },
  { label: "Database", value: "MySQL", accent: true },
  { label: "Core Features", value: "AI Scheduling, REST APIs, Authentication", accent: true }
];

/* ---------- Illustrations (inline SVG, no external assets) ---------- */

function WorkspaceScene() {
  const codeLines = [
    { y: 124, w: 74, c: "#c084fc" },
    { y: 140, w: 118, c: "#38bdf8" },
    { y: 156, w: 96, c: "#4ade80" },
    { y: 172, w: 138, c: "#f472b6" },
    { y: 188, w: 84, c: "#fbbf24" },
    { y: 204, w: 112, c: "#a78bfa" }
  ];

  return (
    <svg
      className="scene"
      viewBox="0 0 620 420"
      role="img"
      aria-label="Illustration of a developer workspace with a laptop, monitor and desk lamp"
    >
      <defs>
        <linearGradient id="deskGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241a3d" />
          <stop offset="100%" stopColor="#150f27" />
        </linearGradient>
        <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1c1533" />
          <stop offset="100%" stopColor="#120d24" />
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c084fc" stopOpacity=".5" />
          <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lampBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9d5ff" stopOpacity=".35" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="470" cy="150" rx="185" ry="150" fill="url(#lampGlow)" />

      <g stroke="#5b4a86" strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M535 300 L535 176" />
        <path d="M535 176 L487 130" />
      </g>
      <path d="M455 100 L520 100 L505 142 L470 142 Z" fill="#7c3aed" />
      <ellipse cx="535" cy="300" rx="34" ry="9" fill="#3b2f63" />
      <path d="M462 140 L513 140 L560 300 L415 300 Z" fill="url(#lampBeam)" />

      <rect x="40" y="298" width="545" height="16" rx="6" fill="url(#deskGrad)" />
      <rect x="40" y="314" width="545" height="8" rx="4" fill="#100b1e" />

      <g className="float-a">
        <rect x="18" y="86" width="86" height="58" rx="12" fill="url(#screenGrad)" stroke="#3b2f63" />
        <path
          d="M45 108 l-9 7 9 7 M77 108 l9 7 -9 7"
          stroke="#c084fc"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="float-b">
        <rect x="10" y="168" width="98" height="66" rx="12" fill="url(#screenGrad)" stroke="#3b2f63" />
        <rect x="26" y="206" width="12" height="16" rx="3" fill="#38bdf8" />
        <rect x="45" y="192" width="12" height="30" rx="3" fill="#a855f7" />
        <rect x="64" y="200" width="12" height="22" rx="3" fill="#4ade80" />
        <rect x="83" y="186" width="12" height="36" rx="3" fill="#f472b6" />
      </g>

      <g className="float-b">
        <rect x="520" y="86" width="88" height="60" rx="12" fill="url(#screenGrad)" stroke="#3b2f63" />
        <rect x="536" y="118" width="11" height="14" rx="3" fill="#38bdf8" />
        <rect x="553" y="106" width="11" height="26" rx="3" fill="#a855f7" />
        <rect x="570" y="112" width="11" height="20" rx="3" fill="#4ade80" />
        <rect x="587" y="100" width="11" height="32" rx="3" fill="#fbbf24" />
      </g>

      <rect x="196" y="96" width="232" height="150" rx="12" fill="#0f0a1e" stroke="#4c3b7d" strokeWidth="2" />
      <rect x="206" y="106" width="212" height="130" rx="7" fill="url(#screenGrad)" />
      {codeLines.map((line) => (
        <g key={line.y}>
          <rect x="220" y={line.y} width="10" height="7" rx="3" fill="#5b4a86" />
          <rect x="238" y={line.y} width={line.w} height="7" rx="3.5" fill={line.c} opacity=".85" />
        </g>
      ))}
      <rect x="292" y="246" width="40" height="14" fill="#2a1f4a" />
      <rect x="262" y="258" width="100" height="9" rx="4.5" fill="#3b2f63" />

      <path d="M258 268 L366 268 L392 298 L232 298 Z" fill="#1b1333" stroke="#4c3b7d" strokeWidth="2" />
      <rect x="286" y="278" width="52" height="8" rx="4" fill="#3b2f63" />

      <rect x="452" y="258" width="40" height="40" rx="9" fill="#1b1333" stroke="#4c3b7d" strokeWidth="2" />
      <path d="M492 268 q16 10 0 20" stroke="#4c3b7d" strokeWidth="4" fill="none" />
      <path
        d="M462 250 q6 -10 0 -18 M478 250 q6 -10 0 -18"
        stroke="#8b7ab8"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity=".6"
      />

      <path d="M126 298 L136 262 L172 262 L182 298 Z" fill="#2a1f4a" stroke="#4c3b7d" strokeWidth="2" />
      <g stroke="#4ade80" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M154 262 L154 222" />
        <path d="M154 240 q-22 -6 -26 -28" />
        <path d="M154 232 q22 -6 26 -30" />
      </g>
    </svg>
  );
}

function DashboardThumb() {
  return (
    <svg className="thumb" viewBox="0 0 300 200" role="img" aria-label="Timetable dashboard preview">
      <rect width="300" height="200" rx="10" fill="#f4f4f7" />
      <rect width="86" height="200" rx="10" fill="#ffffff" />
      <rect x="14" y="18" width="42" height="7" rx="3.5" fill="#7c3aed" />
      {[42, 60, 78, 96, 114, 132].map((y) => (
        <rect key={y} x="14" y={y} width="56" height="6" rx="3" fill="#dcdce6" />
      ))}
      <rect x="98" y="16" width="70" height="8" rx="4" fill="#2a2340" />
      <rect x="98" y="34" width="188" height="52" rx="8" fill="#ffffff" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={110 + i * 44} y="48" width="30" height="24" rx="5" fill="#f0edfb" />
      ))}
      <rect x="98" y="96" width="90" height="86" rx="8" fill="#ffffff" />
      <rect x="196" y="96" width="90" height="86" rx="8" fill="#ffffff" />
      <circle cx="143" cy="139" r="26" fill="none" stroke="#e6e6ee" strokeWidth="8" />
      <circle
        cx="143"
        cy="139"
        r="26"
        fill="none"
        stroke="#22c55e"
        strokeWidth="8"
        strokeDasharray="110 164"
        strokeLinecap="round"
        transform="rotate(-90 143 139)"
      />
      <circle cx="241" cy="139" r="26" fill="none" stroke="#e6e6ee" strokeWidth="8" />
      <circle
        cx="241"
        cy="139"
        r="26"
        fill="none"
        stroke="#22c55e"
        strokeWidth="8"
        strokeDasharray="80 164"
        strokeLinecap="round"
        transform="rotate(-90 241 139)"
      />
    </svg>
  );
}

/* ---------- Building blocks ---------- */

function SectionTitle({ icon: Icon, children, action }) {
  return (
    <div className="section-title">
      <span className="section-title-icon">
        <Icon size={19} />
      </span>
      <h2>{children}</h2>
      {action}
    </div>
  );
}

function AddCard({ label, className = "", onClick }) {
  return (
    <button type="button" className={`add-card ${className}`} onClick={onClick}>
      <Plus size={34} strokeWidth={1.6} />
      <span>{label}</span>
    </button>
  );
}

function RemoveButton({ onClick, label }) {
  return (
    <button type="button" className="remove-btn" onClick={onClick} aria-label={label}>
      <X size={14} />
    </button>
  );
}

/* ---------- Items you add yourself (saved in this browser) ---------- */

const PROJECT_FIELDS = [
  { name: "title", label: "Project title", required: true, placeholder: "Recipe Finder App" },
  { name: "tech", label: "Tech used (separate with commas)", placeholder: "React.js, Node.js, MySQL" },
  { name: "description", label: "Short description", type: "textarea", placeholder: "What does it do?" },
  { name: "demo", label: "Live demo link (optional)", type: "url", placeholder: "https://..." },
  { name: "repo", label: "GitHub link (optional)", type: "url", placeholder: "https://github.com/..." }
];

const LAB_FIELDS = [
  { name: "title", label: "Project title", required: true, placeholder: "Image Slider" },
  { name: "tech", label: "Tech used", placeholder: "HTML - CSS - JS" },
  { name: "repo", label: "GitHub link (optional)", type: "url", placeholder: "https://github.com/..." }
];

const CERT_FIELDS = [
  { name: "title", label: "Certificate title", required: true, placeholder: "React Developer Course" },
  { name: "issuer", label: "Issued by", placeholder: "Coursera" },
  { name: "detail", label: "Description (optional)", placeholder: "60 hours, hands-on projects" },
  { name: "year", label: "Year", placeholder: "2026" },
  { name: "link", label: "Certificate link (optional)", type: "url", placeholder: "https://..." }
];

// Items are kept in localStorage, so they survive a refresh on this browser.
function useStoredList(key) {
  const [items, setItems] = React.useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      /* storage unavailable (private mode) — the list still works for this session */
    }
  }, [key, items]);

  const add = (item) => setItems((list) => [...list, item]);
  const remove = (index) => setItems((list) => list.filter((_, i) => i !== index));
  return [items, add, remove];
}

function AddDialog({ heading, fields, onClose, onSave }) {
  const [values, setValues] = React.useState({});
  const firstField = React.useRef(null);

  React.useEffect(() => {
    firstField.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = (e) => {
    e.preventDefault();
    const cleaned = {};
    fields.forEach(({ name }) => {
      cleaned[name] = (values[name] || "").trim();
    });
    onSave(cleaned);
    onClose();
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <form
        className="modal"
        onMouseDown={(e) => e.stopPropagation()}
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        aria-label={heading}
      >
        <div className="modal-head">
          <h3>{heading}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={17} />
          </button>
        </div>

        {fields.map((field, i) => (
          <label key={field.name} className="modal-field">
            <span>{field.label}</span>
            {field.type === "textarea" ? (
              <textarea
                ref={i === 0 ? firstField : null}
                rows={3}
                required={field.required}
                placeholder={field.placeholder}
                value={values[field.name] || ""}
                onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
              />
            ) : (
              <input
                ref={i === 0 ? firstField : null}
                type={field.type === "url" ? "url" : "text"}
                required={field.required}
                placeholder={field.placeholder}
                value={values[field.name] || ""}
                onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
              />
            )}
          </label>
        ))}

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

const toChips = (value) =>
  (value || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

/* ---------- App ---------- */

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [theme, setTheme] = React.useState(() => localStorage.getItem("theme") || "dark");
  const [active, setActive] = React.useState("home");
  const [showTop, setShowTop] = React.useState(false);
  const [dialog, setDialog] = React.useState(null);

  const [myProjects, addProject, removeProject] = useStoredList("my-projects");
  const [myLabProjects, addLabProject, removeLabProject] = useStoredList("my-lab-projects");
  const [myCerts, addCert, removeCert] = useStoredList("my-certificates");

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  React.useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    const onScroll = () => {
      setShowTop(window.scrollY > 520);
      // The active link is the last section whose top has passed under the navbar.
      const line = window.scrollY + 110;
      const current = sections.filter((el) => el.offsetTop <= line).pop() || sections[0];
      if (current) setActive(current.id);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <CodeXml size={22} className="brand-icon" />
          <span>NAYAB SHEHZADI</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {NAV_ITEMS.map((item) => {
            const id = item.toLowerCase();
            return (
              <a
                key={item}
                href={`#${id}`}
                className={active === id ? "nav-link current" : "nav-link"}
                onClick={closeMenu}
              >
                {item}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <a className="icon-btn" href={CONTACT.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a className="icon-btn" href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <main>
        {/* ---------------- HERO ---------------- */}
        <section id="home" className="hero">
          <div className="hero-rail" aria-hidden="true">
            <span className="rail-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="rail-line" />
            <span className="rail-text">OPEN TO INTERNSHIP OPPORTUNITIES</span>
            <span className="rail-dot-end" />
          </div>

          <div className="hero-copy">
            <p className="hero-greeting">Hi, I&apos;m</p>
            <h1>Nayab Shehzadi</h1>
            <p className="hero-role">
              Software Engineer &amp;
              <br />
              <span className="gradient-text">Full-Stack Developer</span>
            </p>
            <p className="hero-text">
              I build modern, scalable and responsive web applications that solve real-world problems using modern
              technologies.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                View My Work <ArrowRight size={17} />
              </a>
              <a className="btn btn-ghost" href="/nayab-shehzadi-cv.pdf" download>
                Download CV <Download size={16} />
              </a>
            </div>

            <div className="hero-socials">
              <a className="icon-btn lg" href={CONTACT.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a className="icon-btn lg" href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a className="icon-btn lg" href={`mailto:${CONTACT.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
              <a className="icon-btn lg" href="#projects" aria-label="Projects">
                <CodeXml size={18} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="tech-badges">
              {["HTML", "CSS", "JS", "REACT", "NODE"].map((tag, i) => (
                <span key={tag} className={`tech-badge tone-${i}`}>
                  {tag}
                </span>
              ))}
            </div>
            <WorkspaceScene />
            <div className="terminal-quote">
              <p>
                <span className="prompt">&gt;</span> Building ideas into real products.
              </p>
              <p>
                <span className="prompt">&gt;</span> Always learning. Always building.
                <span className="caret" />
              </p>
            </div>
          </div>
        </section>

        {/* ---------------- ABOUT ---------------- */}
        <section id="about" className="band reveal">
          <div className="about-layout">
            <div className="about-intro">
              <SectionTitle icon={UserSquare}>About Me</SectionTitle>
              <p>
                I&apos;m a Computer Science student passionate about building efficient, user-friendly web applications
                and solving complex problems through code. I enjoy learning new technologies and turning ideas into
                real-world solutions.
              </p>
            </div>

            <div className="stat-grid">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div className="stat-card" key={label}>
                  <Icon size={26} />
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- AI ---------------- */}
        <section className="band reveal">
          <SectionTitle icon={Brain}>Artificial Intelligence</SectionTitle>
          <div className="ai-grid">
            {AI_CONCEPTS.map(({ title, desc }) => (
              <article className="ai-card" key={title}>
                <span className="ai-icon">
                  <Network size={18} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- TECH STACK ---------------- */}
        <section id="skills" className="band reveal">
          <SectionTitle icon={Layers}>Tech Stack</SectionTitle>
          <div className="stack-grid">
            {TECH_STACK.map((column) => (
              <div className="stack-col" key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.items.map(({ icon: Icon, label, tone }) => (
                    <li key={label}>
                      <span className={`stack-icon tone-${tone}`}>
                        <Icon size={15} />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- FEATURED PROJECT ---------------- */}
        <section id="projects" className="band reveal">
          <SectionTitle icon={Star}>Featured Project</SectionTitle>
          <div className="featured-grid">
            <article className="featured-card">
              <div className="featured-thumb">
                <DashboardThumb />
              </div>
              <div className="featured-body">
                <div className="featured-head">
                  <h3>{FEATURED_PROJECT.title}</h3>
                  <span className="featured-number">{FEATURED_PROJECT.number}</span>
                </div>
                <div className="chips">
                  {FEATURED_PROJECT.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <p>{FEATURED_PROJECT.description}</p>
                <div className="featured-links">
                  <a href={FYP_URL} target="_blank" rel="noreferrer" className="link-accent">
                    Live Demo <ArrowUpRight size={15} />
                  </a>
                  <a href={CONTACT.github} target="_blank" rel="noreferrer" className="link-muted">
                    GitHub <Github size={15} />
                  </a>
                </div>
              </div>
            </article>

            {myProjects.map((item, i) => (
              <article className="featured-card" key={`${item.title}-${i}`}>
                <RemoveButton onClick={() => removeProject(i)} label={`Remove ${item.title}`} />
                <div className="featured-thumb">
                  <DashboardThumb />
                </div>
                <div className="featured-body">
                  <div className="featured-head">
                    <h3>{item.title}</h3>
                    <span className="featured-number">{String(i + 2).padStart(2, "0")}</span>
                  </div>
                  {toChips(item.tech).length > 0 && (
                    <div className="chips">
                      {toChips(item.tech).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                  {item.description && <p>{item.description}</p>}
                  <div className="featured-links">
                    {item.demo && (
                      <a href={item.demo} target="_blank" rel="noreferrer" className="link-accent">
                        Live Demo <ArrowUpRight size={15} />
                      </a>
                    )}
                    {item.repo && (
                      <a href={item.repo} target="_blank" rel="noreferrer" className="link-muted">
                        GitHub <Github size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}

            <AddCard
              label="Add New Project"
              onClick={() => setDialog({ heading: "Add a project", fields: PROJECT_FIELDS, save: addProject })}
            />
          </div>
        </section>

        {/* ---------------- FRONTEND LAB ---------------- */}
        <section className="band reveal">
          <SectionTitle
            icon={Beaker}
            action={
              <a className="section-action" href={CONTACT.github} target="_blank" rel="noreferrer">
                View all projects on GitHub <ArrowRight size={14} />
              </a>
            }
          >
            Frontend Lab
          </SectionTitle>
          <div className="lab-grid">
            {LAB_PROJECTS.map(({ icon: Icon, title, tech, tone }) => (
              <article className="lab-card" key={title}>
                <span className={`lab-icon tone-${tone}`}>
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <span className="lab-tech">{tech}</span>
              </article>
            ))}
            {myLabProjects.map((item, i) => {
              const Wrapper = item.repo ? "a" : "article";
              return (
                <Wrapper
                  className="lab-card"
                  key={`${item.title}-${i}`}
                  {...(item.repo ? { href: item.repo, target: "_blank", rel: "noreferrer" } : {})}
                >
                  <RemoveButton
                    onClick={(e) => {
                      e.preventDefault();
                      removeLabProject(i);
                    }}
                    label={`Remove ${item.title}`}
                  />
                  <span className="lab-icon tone-violet">
                    <Folder size={22} />
                  </span>
                  <h3>{item.title}</h3>
                  {item.tech && <span className="lab-tech">{item.tech}</span>}
                </Wrapper>
              );
            })}

            <AddCard
              label="Add New Project"
              className="small"
              onClick={() => setDialog({ heading: "Add a lab project", fields: LAB_FIELDS, save: addLabProject })}
            />
          </div>
        </section>

        {/* ---------------- EDUCATION + FYP ---------------- */}
        <section id="education" className="band reveal">
          <div className="edu-grid">
            <div>
              <SectionTitle icon={GraduationCap}>Education</SectionTitle>
              <article className="edu-card">
                <h3>BS COMPUTER SCIENCE</h3>
                <p className="edu-school">University of Central Punjab</p>
                <p className="edu-date">
                  <FileText size={14} /> 2022 - 2026
                </p>
                <p className="edu-desc">
                  Studying core computer science subjects including Data Structures, Algorithms, OOP, Databases, Web
                  Development, Software Engineering and System Design.
                </p>
              </article>
            </div>

            <div>
              <SectionTitle icon={Monitor}>Final Year Project</SectionTitle>
              <article className="fyp-card">
                <div className="fyp-info">
                  <a className="fyp-title" href={FYP_URL} target="_blank" rel="noreferrer">
                    AI BASED UNIVERSITY TIMETABLE SYSTEM <ArrowUpRight size={15} />
                  </a>
                  <dl className="fyp-table">
                    {FYP_ROWS.map(({ label, value, accent }) => (
                      <div key={label}>
                        <dt className={accent ? "accent" : ""}>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="fyp-device">
                  <DashboardThumb />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ---------------- CERTIFICATE ---------------- */}
        <section id="certificate" className="band reveal">
          <SectionTitle icon={BadgeCheck}>Certificate</SectionTitle>
          <div className="cert-grid">
            <article className="cert-card">
              <span className="cert-badge">
                <Award size={34} />
              </span>
              <div>
                <h3>
                  Final Year
                  <br />
                  Project Completion
                </h3>
                <p>AI Based University Timetable System</p>
                <p>University of Central Punjab</p>
                <p>2026</p>
                <a className="link-accent" href="#certificate">
                  View Certificate <ArrowRight size={14} />
                </a>
              </div>
            </article>
            {myCerts.map((item, i) => (
              <article className="cert-card" key={`${item.title}-${i}`}>
                <RemoveButton onClick={() => removeCert(i)} label={`Remove ${item.title}`} />
                <span className="cert-badge">
                  <Award size={34} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  {item.detail && <p>{item.detail}</p>}
                  {item.issuer && <p>{item.issuer}</p>}
                  {item.year && <p>{item.year}</p>}
                  {item.link && (
                    <a className="link-accent" href={item.link} target="_blank" rel="noreferrer">
                      View Certificate <ArrowRight size={14} />
                    </a>
                  )}
                </div>
              </article>
            ))}

            <AddCard
              label="Add New Certificate"
              onClick={() => setDialog({ heading: "Add a certificate", fields: CERT_FIELDS, save: addCert })}
            />
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section id="contact" className="band contact-band reveal">
          <div className="contact-grid">
            <div className="contact-intro">
              <h2 className="gradient-text">LET&apos;S BUILD SOMETHING GREAT TOGETHER!</h2>
              <p>
                I&apos;m currently open to internship opportunities. Feel free to reach out if you have any
                opportunities or interesting projects.
              </p>
            </div>

            <a className="contact-card" href={`mailto:${CONTACT.email}`}>
              <span className="contact-icon violet">
                <Mail size={20} />
              </span>
              <div>
                <strong>EMAIL</strong>
                <span>{CONTACT.email}</span>
              </div>
            </a>

            <div className="contact-card">
              <div className="contact-social">
                <strong>
                  <ExternalLink size={13} /> SOCIAL
                </strong>
                <div>
                  <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <Linkedin size={17} />
                  </a>
                  <a href={CONTACT.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <Github size={17} />
                  </a>
                  <a href={`mailto:${CONTACT.email}`} aria-label="Email">
                    <Mail size={17} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">
          <CodeXml size={19} className="brand-icon" />
          <span>NAYAB SHEHZADI</span>
        </a>
        <span className="footer-copy">&copy; {new Date().getFullYear()} Nayab Shehzadi. All rights reserved.</span>
        <span className="footer-built">
          Built with <span className="heart">&#10084;</span> and lots of <span>&#9749;</span>
        </span>
      </footer>

      <a href="#home" className={showTop ? "to-top show" : "to-top"} aria-label="Back to top">
        <ArrowUp size={19} />
      </a>

      {dialog && (
        <AddDialog
          heading={dialog.heading}
          fields={dialog.fields}
          onSave={dialog.save}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
