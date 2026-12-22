import React, { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, Download, ArrowRight, ExternalLink, Code2, GraduationCap, BriefcaseBusiness, Menu, X, Award, Layers, ArrowUp } from 'lucide-react';
import { profile, roles, skills, achievements, projects, experience, education, certifications } from './data.js';

const navigation = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'];

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const update = () => {
      let current = 'home';
      document.querySelectorAll('main section[id]').forEach(section => {
        if (section.getBoundingClientRect().top <= 130) current = section.id;
      });
      setActive(current);
      document.querySelector('header')?.classList.toggle('scrolled', window.scrollY > 12);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      document.documentElement.style.setProperty('--scroll-progress', `${progress}%`);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <header><div className="scroll-progress" aria-hidden="true" /><div className="wrap navbar">
      <a className="brand" href="#home"><span className="logo">OI/</span><span>{profile.name}<small>{profile.designation}</small></span></a>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'open' : ''}>
        {navigation.map(name => <a key={name} href={'#' + name.toLowerCase()} className={active === name.toLowerCase() ? 'active' : ''} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <div className="social"><a href={profile.github} aria-label="GitHub"><Github /></a><a href={profile.linkedin} aria-label="LinkedIn"><Linkedin /></a><a className="btn" href={profile.resume} download>Resume <Download size={16} /></a></div>
    </div></header>
  );
}

function AnimatedRole() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % roles.length), 2800);
    return () => clearInterval(timer);
  }, []);
  return <div className="hero-role"><span key={index}>{roles[index]}</span><span className="cursor" aria-hidden="true">|</span></div>;
}

function Hero() {
  const portraitRef = useRef(null);
  const movePortrait = event => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    portraitRef.current.style.setProperty('--portrait-x', `${x * 10}px`);
    portraitRef.current.style.setProperty('--portrait-y', `${y * 8}px`);
  };
  const resetPortrait = () => {
    portraitRef.current?.style.setProperty('--portrait-x', '0px');
    portraitRef.current?.style.setProperty('--portrait-y', '0px');
  };
  return <section id="home" className="hero"><div className="wrap hero-grid">
    <div className="intro">
      <span className="eyebrow"><Code2 size={18} /> Software Engineer · Full-Stack Development</span>
      <h1>{profile.name}</h1><AnimatedRole /><p>{profile.intro}</p>
      <div className="actions"><a className="btn" href="#projects">View Projects <ArrowRight size={18} /></a><a className="btn outline" href="#contact"><Mail size={18} /> Contact Me</a></div>
      <div className="highlights"><span><BriefcaseBusiness /> <b>Software Engineer – I<small>Dexpert Systems</small></b></span><span><Code2 /><b>350+ Problems<small>LeetCode</small></b></span><span><GraduationCap /><b>B.E. Computer Science<small>7.99 CGPA</small></b></span></div>
    </div>
    <div ref={portraitRef} className="portrait" onPointerMove={movePortrait} onPointerLeave={resetPortrait}><img src={profile.portrait} alt="Omkar Istalkar" /></div>
  </div></section>;
}

function Counter({ value, suffix = '', decimals = 0, label }) {
  const ref = useRef(null);
  const [number, setNumber] = useState(value);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / 1000, 1);
        setNumber(value * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <article ref={ref} className="stat"><strong>{number.toFixed(decimals)}{suffix}</strong><span>{label}</span></article>;
}

function Section({ id, title, children }) {
  return <section id={id} className="section reveal"><h2>{title}</h2>{children}</section>;
}

function Projects() {
  return <Section id="projects" title="Featured Projects"><div className="project-grid">
    {projects.map(project => <article className="project" key={project.name}>
      <Layers className="project-icon" /><h3>{project.name}</h3><small>{project.period}</small><p>{project.description}</p>
      <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <details><summary>Project details</summary><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></details>
      <div className="links">{project.code && <a href={project.code}><Github size={17} /> Code</a>}{project.url && <a href={project.url}><ExternalLink size={17} /> Live Demo</a>}</div>
    </article>)}
  </div></Section>;
}

export default function App() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.05 });
    document.querySelectorAll('.reveal').forEach(el => { el.classList.add('animate'); observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 600);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <><Header /><main><Hero /><div className="wrap">
    <div className="stats">{achievements.map(item => <Counter key={item.label} {...item} />)}</div>
    <Section id="about" title="About Me"><p className="about">{profile.about}</p></Section>
    <Section id="experience" title="Professional Experience"><div className="timeline">{experience.map(item => <article key={item.title}><small>{item.period}</small><h3>{item.title}</h3><b>{item.company}</b><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></article>)}</div></Section>
    <Projects />
    <Section id="skills" title="Technical Skills"><div className="skill-grid">{Object.entries(skills).map(([category, items]) => <article className="panel" key={category}><h3>{category}</h3><div className="tags">{items.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div></Section>
    <Section id="education" title="Education"><div className="education-grid">{education.map(item => <article className="panel" key={item.title}><GraduationCap className="project-icon" /><small>{item.period}</small><h3>{item.title}</h3><p>{item.school}</p><b>{item.detail}</b></article>)}</div></Section>
    <Section title="Certifications"><div className="cert-grid">{certifications.map(([name, issuer]) => <article className="panel cert" key={name}><Award /><div><h3>{name}</h3><small>{issuer}</small></div></article>)}</div></Section>
    <Section id="contact" title="Let's Build Something Together"><div className="contact"><p>Interested in software engineering opportunities, challenging projects and professional collaborations.</p><div className="actions"><a className="btn" href={'mailto:' + profile.email}><Mail size={18} /> Email Me</a><a className="btn outline" href={profile.linkedin}><Linkedin size={18} /> LinkedIn</a><a className="btn outline" href={profile.github}><Github size={18} /> GitHub</a></div><a href={profile.resume} download>Download Resume <Download size={16} /></a></div></Section>
  </div></main><footer>© {new Date().getFullYear()} {profile.name} · Built with React</footer>
  <button className={'back-to-top' + (showTop ? ' visible' : '')} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={20} /></button>
  </>;
}
