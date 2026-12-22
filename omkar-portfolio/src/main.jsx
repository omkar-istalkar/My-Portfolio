
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  ExternalLink,
  Code2,
  GraduationCap,
  Layers,
  Users,
  Menu,
  X,
  Database,
} from "lucide-react";

import "./style.css";

// ======================================================
// PROFILE CONFIGURATION
// ======================================================

const profile = {
  name: "Omkar Istalkar",
  designation: "Software Developer",
  github: "https://github.com/omkar-istalkar",
  linkedin: "",
  email: "",
  resume: "",
};

// ======================================================
// NAVIGATION CONFIGURATION
// ======================================================

const navigation = [
  "Home",
  "About",
  "Projects",
  "Experience",
  "Skills",
  "Contact",
];

// ======================================================
// TECHNICAL SKILLS
// ======================================================

const skills = [
  { name: "React", slug: "react" },
  { name: "Spring Boot", slug: "spring" },
  { name: "Java", slug: "openjdk" },
  { name: "JavaScript", slug: "javascript" },
  { name: "Python", slug: "python" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "MySQL", slug: "mysql" },
  { name: "Docker", slug: "docker" },
  { name: "Git", slug: "git" },
  { name: "Cloudflare", slug: "cloudflare" },
];

// ======================================================
// PROJECTS
// ======================================================

const projects = [
  {
    name: "Solom Services – Auth Platform",
    icon: Layers,

    description:
      "Centralized authentication and authorization platform with JWT-based authentication, role management and Single Sign-On (SSO).",

    tags: [
      "React",
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "JWT",
    ],

    url: "https://solom.dpdns.org/",

    code:
      "https://github.com/omkar-istalkar/SolomServices_Backend",
  },

  {
    name: "HRMS – Employee Management",
    icon: Users,

    description:
      "Enterprise Human Resource Management System supporting employee management, bulk data operations and retirement workflows.",

    tags: [
      "React",
      "Python",
      "MySQL",
      "REST API",
    ],

    detail:
      "Contributed to employee management workflows, bulk data processing, data validation, retirement calculations and application performance optimization.",
  },
];

// ======================================================
// PROFESSIONAL EXPERIENCE
// ======================================================

const experiences = [
  {
    title: "Software Development",
    company: "Dexpert Systems",

    description:
      "Working on enterprise HRMS applications, employee management workflows, bulk data processing, application optimization and client coordination.",
  },

  {
    title: "Engineering Projects & Initiatives",

    description:
      "Developed full-stack applications, explored software architecture, database management and secure authentication systems, and contributed to college entrepreneurship initiatives.",
  },
];

// ======================================================
// HERO HIGHLIGHTS
// ======================================================

const highlights = [
  {
    icon: GraduationCap,
    title: "Computer Engineering",
    subtitle: "TAE, Pune",
  },
  {
    icon: Code2,
    title: "Full-Stack",
    subtitle: "Development",
  },
  {
    icon: Database,
    title: "Backend & Database",
    subtitle: "Development",
  },
];

// ======================================================
// HEADER COMPONENT
// ======================================================

function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="wrap navbar">

        {/* Brand */}

        <a className="brand" href="#home">
          <span className="logo">
            OI<span>/</span>
          </span>

          <span>
            <b>{profile.name}</b>
            <small>{profile.designation}</small>
          </span>
        </a>

        {/* Mobile Navigation Button */}

        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {/* Navigation Links */}

        <nav className={menuOpen ? "open" : ""}>
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={
                activeSection === item.toLowerCase()
                  ? "active"
                  : ""
              }
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Social Links */}

        <div className="social">

          <a
            href={profile.github}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github />
          </a>

          {profile.linkedin && (
            <a
              href={profile.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin />
            </a>
          )}

          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
            >
              <Mail />
            </a>
          )}

          {profile.resume ? (
            <a
              className="btn"
              href={profile.resume}
              download
            >
              Download Resume
              <Download size={16} />
            </a>
          ) : (
            <a className="btn" href="#contact">
              Contact Me
              <ArrowRight size={16} />
            </a>
          )}

        </div>
      </div>
    </header>
  );
}

// ======================================================
// HERO SECTION
// ======================================================

function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">

        {/* Introduction */}

        <div className="intro">

          <span className="eyebrow">
            <Code2 size={17} />
            Software Engineer · Full-Stack Developer
          </span>

          <h1>{profile.name}</h1>

          <div className="hero-role">
            {profile.designation}
            <span aria-hidden="true">|</span>
          </div>

          <p>
            A passionate Software Developer focused on
            building scalable, reliable and user-friendly
            applications. I enjoy solving real-world
            problems through clean code, modern
            technologies and efficient software solutions.
          </p>

          {/* Action Buttons */}

          <div className="actions">

            <a className="btn" href="#projects">
              View Projects
              <ArrowRight size={18} />
            </a>

            <a className="btn outline" href="#contact">
              <Mail size={18} />
              Contact Me
            </a>

          </div>

          {/* Professional Highlights */}

          <div className="highlights">

            {highlights.map(
              ({ icon: Icon, title, subtitle }) => (
                <div key={title}>
                  <Icon />

                  <span>
                    <b>{title}</b>
                    <small>{subtitle}</small>
                  </span>
                </div>
              )
            )}

          </div>
        </div>

        {/* Portfolio Portrait */}

        <div className="portrait">
          <img
            src={`${import.meta.env.BASE_URL}portrait.webp`}
            alt="Omkar Istalkar — Software Developer"
            fetchPriority="high"
          />
        </div>

      </div>
    </section>
  );
}

// ======================================================
// TECHNICAL SKILLS SECTION
// ======================================================

function SkillsSection() {
  return (
    <section id="skills" className="reveal">

      <h2>Technical Skills</h2>

      <div className="skills">

        {skills.map(({ name, slug }) => (
          <div className="skill" key={name}>

            <img
              src={`https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/${slug}.svg`}
              alt=""
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.visibility =
                  "hidden";
              }}
            />

            <b>{name}</b>

          </div>
        ))}

      </div>
    </section>
  );
}

// ======================================================
// REUSABLE PROJECT CARD
// ======================================================

function ProjectCard({
  project,
  isExpanded,
  onToggle,
}) {
  const {
    name,
    icon: Icon,
    description,
    tags,
    url,
    code,
    detail,
  } = project;

  return (
    <article className="project">

      {/* Project Information */}

      <div className="project-top">

        <span className="project-icon">
          <Icon />
        </span>

        <div>
          <h3>{name}</h3>
          <p>{description}</p>
        </div>

      </div>

      {/* Technology Tags */}

      <div className="tags">
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      {/* Project Links */}

      <div className="links">

        {code && (
          <a
            href={code}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={17} />
            Code
          </a>
        )}

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={17} />
            Live Demo
          </a>
        )}

        {detail && (
          <button
            aria-expanded={isExpanded}
            onClick={onToggle}
          >
            {isExpanded ? "Close" : "Case Study"}
            <ArrowRight size={16} />
          </button>
        )}

      </div>

      {/* Expandable Case Study */}

      {isExpanded && detail && (
        <p className="detail">{detail}</p>
      )}

    </article>
  );
}

// ======================================================
// FEATURED PROJECTS SECTION
// ======================================================

function ProjectsSection() {
  const [expandedProject, setExpandedProject] =
    useState(null);

  function toggleProject(projectName) {
    setExpandedProject((previousProject) =>
      previousProject === projectName
        ? null
        : projectName
    );
  }

  return (
    <section id="projects" className="reveal">

      <h2>Featured Projects</h2>

      <div className="projects">

        {projects.map((project) => (
          <ProjectCard
            key={project.name}
            project={project}
            isExpanded={
              expandedProject === project.name
            }
            onToggle={() =>
              toggleProject(project.name)
            }
          />
        ))}

      </div>
    </section>
  );
}

// ======================================================
// EXPERIENCE SECTION
// ======================================================

function ExperienceSection() {
  return (
    <section id="experience" className="reveal">

      <h2>Experience</h2>

      <div className="timeline">

        {experiences.map((experience) => (
          <article key={experience.title}>

            <h3>{experience.title}</h3>

            {experience.company && (
              <b>{experience.company}</b>
            )}

            <p>{experience.description}</p>

          </article>
        ))}

      </div>
    </section>
  );
}

// ======================================================
// ABOUT SECTION
// ======================================================

function AboutSection() {
  return (
    <section id="about" className="reveal about">

      <h2>About Me</h2>

      <p>
        I am a Computer Engineering graduate with a
        passion for software development, full-stack
        engineering and problem-solving.
      </p>

      <p>
        My interests include developing scalable web
        applications, designing secure backend systems,
        building REST APIs and working with relational
        databases. I continuously explore new
        technologies to improve my technical skills
        and deliver efficient software solutions.
      </p>

      <div className="tags">
        <span>Software Development</span>
        <span>Full-Stack Development</span>
        <span>Backend Engineering</span>
        <span>System Design</span>
        <span>Database Management</span>
      </div>

    </section>
  );
}

// ======================================================
// CONTACT SECTION
// ======================================================

function ContactSection() {
  return (
    <section id="contact" className="reveal contact">

      <h2>Let's Connect</h2>

      <p>
        Interested in software engineering opportunities,
        exciting projects and technical collaborations.
        Feel free to connect with me.
      </p>

      <a
        className="btn"
        href={
          profile.email
            ? `mailto:${profile.email}`
            : profile.github
        }
      >
        {profile.email
          ? "Send an Email"
          : "Connect on GitHub"}

        <ArrowRight size={18} />
      </a>

    </section>
  );
}

// ======================================================
// FOOTER COMPONENT
// ======================================================

function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} {profile.name}
      {" · Built with React"}
    </footer>
  );
}

// ======================================================
// CUSTOM HOOK: SCROLL REVEAL ANIMATIONS
// ======================================================

function useScrollReveal() {
  useEffect(() => {
    const elements =
      document.querySelectorAll(".reveal");

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      elements.forEach((element) => {
        element.classList.add("visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);
}

// ======================================================
// CUSTOM HOOK: ACTIVE NAVIGATION SECTION
// ======================================================

function useActiveSection() {
  const [activeSection, setActiveSection] =
    useState("home");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main section[id]")
    );

    function handleScroll() {
      let currentSection = "home";

      const sortedSections = [...sections].sort(
        (first, second) =>
          first.getBoundingClientRect().top -
          second.getBoundingClientRect().top
      );

      for (const section of sortedSections) {
        if (
          section.getBoundingClientRect().top <= 120
        ) {
          currentSection = section.id;
        }
      }

      setActiveSection(currentSection);
    }

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    handleScroll();

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  return activeSection;
}

// ======================================================
// MAIN APPLICATION
// ======================================================

function App() {
  useScrollReveal();

  const activeSection = useActiveSection();

  return (
    <>
      <Header activeSection={activeSection} />

      <main>

        <HeroSection />

        <div className="wrap">

          <SkillsSection />

          <div className="columns">
            <ProjectsSection />
            <ExperienceSection />
          </div>

          <AboutSection />

          <ContactSection />

        </div>

      </main>

      <Footer />
    </>
  );
}

// ======================================================
// APPLICATION ENTRY POINT
// ======================================================

const root = createRoot(
  document.getElementById("root")
);

root.render(<App />);
