import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ExternalLink,
  Layers3,
  Server,
  Sparkles,
  Award,
  CheckCircle2
} from "lucide-react";
import "./styles.css";

const skills = {
  Frontend: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Responsive Web Design", "UI/UX Implementation"],
  Backend: ["Node.js", "Express.js", "REST APIs", "API Development", "Authentication", "Server Architecture"],
  Database: ["MySQL", "Database Design", "Schema Optimization", "Data Modeling", "CRUD Operations"],
  Programming: ["Java", "Python", "C++", "Problem Solving", "Algorithms"],
  Tools: ["Git", "GitHub", "VS Code", "Postman", "MySQL Workbench"],
  Concepts: ["Data Structures", "Full-Stack Development", "Constraint Satisfaction", "System Design"]
};

const achievements = [
  { title: "Bachelor of Science", desc: "Computer Science from University of Central Punjab, CGPA: 3.05/4.00" },
  { title: "Final Year Project", desc: "AI-Based University Timetable Generation System with Full-Stack Implementation" },
  { title: "Full-Stack Proficiency", desc: "Experienced in building complete web applications from frontend to backend and database" }
];

const languages = [
  { language: "English", proficiency: "Professional" },
  { language: "Urdu", proficiency: "Native" }
];

const project = {
  title: "AI-Based University Timetable Generation System",
  period: "2025 — 2026",
  description:
    "A comprehensive full-stack university timetable management system developed as the Final Year Project. This system combines intelligent timetable automation, secure authentication, robust REST APIs, optimized database design, and advanced constraint-based scheduling algorithms to generate conflict-free, efficient schedules.",
  technologies: ["React.js", "Node.js", "Express.js", "MySQL", "REST APIs"],
  bullets: [
    "Developed a fully responsive and intuitive frontend using React.js with modern UI/UX practices",
    "Built scalable REST APIs with Node.js and Express.js for comprehensive timetable management operations",
    "Designed normalized MySQL database schema with optimal relationships for users, teachers, courses, classrooms, and schedules",
    "Implemented complete CRUD operations with proper validation and integrated frontend services with backend APIs",
    "Applied constraint satisfaction algorithms to generate conflict-free and optimized timetables",
    "Implemented secure authentication and authorization mechanisms for role-based access control",
    "Managed entire project lifecycle using Git and GitHub with proper version control practices"
  ]
};

function App() {
  const [open, setOpen] = React.useState(false);
  const [scrollY, setScrollY] = React.useState(0);

  const closeMenu = () => setOpen(false);

  React.useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">N</span>
          <span>Nayab Shehzadi</span>
        </a>

        <button
          className="menu-btn"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {["home", "about", "skills", "projects", "contact"].map((item) => (
            <a key={item} href={`#${item}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a
            className="nav-cta"
            href="mailto:nayyabshehzadi2020@gmail.com?subject=Software%20Development%20Opportunity"
            onClick={closeMenu}
          >
            Let's Talk
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              Welcome to my portfolio
            </div>
            <p className="kicker">Full Stack Developer</p>
            <h1>
              Nayab Shehzadi
            </h1>
            <p className="hero-text">
              I craft scalable and elegant web applications using modern technologies. 
              Specializing in React.js, Node.js, and MySQL to turn ideas into innovative solutions.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a className="button secondary" href="#contact">
                Get In Touch <Mail size={18} />
              </a>
              <a className="button secondary" href="/nayab shehzadi.pdf" download>
                Download CV
              </a>
            </div>
            <div className="socials">
              <a href="https://github.com/nayabhu" target="_blank" rel="noreferrer">
                <Github size={19} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/nayyab-shehzadi" target="_blank" rel="noreferrer">
                <Linkedin size={19} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-image-container">
            <div className="profile-circle">
              <img src="/profile.png.png" alt="Nayab Shehzadi" className="profile-image" />
              <div className="code-icon top-right">
                <Code2 size={32} />
                <span>TURNING IDEAS</span>
                <span>INTO SOLUTIONS</span>
              </div>
              <div className="code-icon bottom-left">
                <Code2 size={32} />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section reveal">
          <div className="section-heading">
            <span>01</span>
            <div>
              <p className="section-label">About</p>
              <h2>Full-stack developer with a complete product mindset.</h2>
            </div>
          </div>
          <div className="about-grid">
            <div className="about-card highlight stagger-item">
              <Sparkles size={25} />
              <h3>End-to-end expertise</h3>
              <p>
                I specialize in developing complete web solutions across the entire stack. From responsive user interfaces 
                to secure backend systems and optimized databases, I understand how all pieces work together to create exceptional applications.
              </p>
            </div>
            <div className="about-content stagger-item" style={{animationDelay: '0.2s'}}>
              <p>
                I'm a Computer Science graduate from the University of Central Punjab, where I maintained a CGPA of 3.05/4.00 
                while building real-world projects and mastering modern web development technologies.
              </p>
              <p>
                My Final Year Project—an AI-Based University Timetable Generation System—showcases my ability to architect 
                and implement complete full-stack solutions. I developed the responsive React frontend, built scalable Node.js/Express APIs, 
                designed the MySQL database schema, and implemented constraint-based algorithms for intelligent scheduling.
              </p>
              <div className="quick-facts">
                <div><strong>2022–2026</strong><span>BS Computer Science</span></div>
                <div><strong>3.05/4.00</strong><span>CGPA</span></div>
                <div><strong>Full Stack</strong><span>Timetable System</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section tinted reveal" style={{paddingTop: '80px', paddingBottom: '80px'}}>
          <div className="section-heading">
            <span style={{color: '#526078'}}></span>
            <div>
              <p className="section-label">Accomplishments</p>
              <h2>Key achievements and milestones.</h2>
            </div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px'}}>
            {achievements.map((achievement, idx) => (
              <div key={idx} className="achievement-card stagger-item" style={{
                border: '1px solid var(--line)',
                background: 'var(--panel)',
                borderRadius: '16px',
                padding: '28px',
                transition: 'all .3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(99,230,190,.3)';
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(99,230,190,.03), rgba(110,168,254,.02))';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--line)';
                e.currentTarget.style.background = 'var(--panel)';
              }}>
                <CheckCircle2 size={24} style={{color: 'var(--accent)', marginBottom: '16px'}} />
                <h3 style={{marginTop: '12px', marginBottom: '8px', fontSize: '18px', color: 'var(--text)'}}>{achievement.title}</h3>
                <p style={{color: 'var(--muted)', lineHeight: '1.6', margin: 0}}>{achievement.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="section tinted reveal">
          <div className="section-heading">
            <span>02</span>
            <div>
              <p className="section-label">Skills & Technologies</p>
              <h2>My technical toolkit and expertise.</h2>
            </div>
          </div>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div className="skill-card stagger-item" key={category}>
                <div className="skill-icon">
                  {category === "Frontend" && <Code2 size={20} />}
                  {category === "Backend" && <Server size={20} />}
                  {category === "Database" && <Database size={20} />}
                  {category === "Programming" && <Layers3 size={20} />}
                  {category === "Tools" && <Github size={20} />}
                  {category === "Concepts" && <Sparkles size={20} />}
                </div>
                <h3>{category}</h3>
                <div className="tags">
                  {items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section reveal">
          <div className="section-heading">
            <span>03</span>
            <div>
              <p className="section-label">Featured Project</p>
              <h2>My flagship full-stack project.</h2>
            </div>
          </div>

          <article className="project-card">
            <div className="project-number">01</div>
            <div className="project-main">
              <div className="project-top">
                <div>
                  <p className="project-period">{project.period} • Final Year Project</p>
                  <h3>{project.title}</h3>
                </div>
                <a
                  href="https://github.com/nayabhu"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-link"
                  title="GitHub"
                >
                  <Github size={21} />
                </a>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
              <ul>
                {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
          </article>
        </section>

        <section className="section reveal">
          <div className="section-heading">
            <span>04</span>
            <div>
              <p className="section-label">Languages</p>
              <h2>Languages I speak.</h2>
            </div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px'}}>
            {languages.map((lang, idx) => (
              <div key={idx} className="language-card" style={{
                border: '1px solid var(--line)',
                background: 'var(--panel)',
                borderRadius: '16px',
                padding: '28px',
                transition: 'all .3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(99,230,190,.3)';
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(99,230,190,.03), rgba(110,168,254,.02))';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--line)';
                e.currentTarget.style.background = 'var(--panel)';
              }}>
                <h3 style={{marginTop: '12px', marginBottom: '12px', fontSize: '20px', color: 'var(--text)', fontFamily: '"Space Grotesk", sans-serif'}}>{lang.language}</h3>
                <p style={{color: 'var(--accent)', fontSize: '14px', margin: 0, fontWeight: '600'}}>{lang.proficiency}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section reveal">
          <div className="contact-card">
            <p className="section-label">05 • Get In Touch</p>
            <h2>Let's build something extraordinary together.</h2>
            <p>
              I'm always excited to discuss new projects, opportunities, and ideas. Whether you're looking to build a new web application, 
              need a full-stack developer, or just want to chat about web development—I'd love to hear from you.
            </p>
            <div className="contact-actions">
              <a className="button primary" href="mailto:nayyabshehzadi2020@gmail.com?subject=Let%27s%20Work%20Together%20-%20Web%20Development%20Opportunity">
                <Mail size={18} /> Email Me
              </a>
              <a
                className="button secondary light"
                href="https://www.linkedin.com/in/nayyab-shehzadi"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} /> Connect on LinkedIn <ExternalLink size={15} />
              </a>
            </div>
            <p className="email-text">nayyabshehzadi2020@gmail.com</p>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Nayab Shehzadi</span>
        <span>Built with React</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);