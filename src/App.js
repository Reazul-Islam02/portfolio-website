import React, { useEffect, useState } from 'react';
import './App.css';

const typedStrings = ['Software Engineer', 'Full Stack Web Developer'];

function useTypedText(strings) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[index % strings.length];

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setDeleting(true);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDeleting(false);
          setIndex((prev) => (prev + 1) % strings.length);
        }
      }
    }, deleting ? 80 : text === current ? 1500 : text === '' ? 400 : 150);

    return () => clearTimeout(timeout);
  }, [text, deleting, index, strings]);

  return text;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' }
];

function BackgroundBlobs() {
  const bubbles = [
    { size: 'w-2 h-2', left: '10%', delay: '0s', duration: '20s' },
    { size: 'w-3 h-3', left: '20%', delay: '5s', duration: '15s' },
    { size: 'w-1.5 h-1.5', left: '30%', delay: '2s', duration: '25s' },
    { size: 'w-4 h-4', left: '40%', delay: '8s', duration: '18s' },
    { size: 'w-2 h-2', left: '50%', delay: '12s', duration: '22s' },
    { size: 'w-3 h-3', left: '60%', delay: '1s', duration: '17s' },
    { size: 'w-2.5 h-2.5', left: '70%', delay: '7s', duration: '24s' },
    { size: 'w-2 h-2', left: '80%', delay: '3s', duration: '19s' },
    { size: 'w-1 w-1', left: '90%', delay: '10s', duration: '26s' },
    { size: 'w-3.5 h-3.5', left: '15%', delay: '15s', duration: '21s' },
    { size: 'w-2 h-2', left: '35%', delay: '6s', duration: '23s' },
    { size: 'w-2.5 h-2.5', left: '55%', delay: '4s', duration: '20s' },
    { size: 'w-1.5 h-1.5', left: '75%', delay: '11s', duration: '27s' },
    { size: 'w-4 h-4', left: '95%', delay: '2s', duration: '16s' },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Existing Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-secondary/15 rounded-full blur-[100px] animate-bounce-slow" />
      <div className="absolute top-[40%] right-[15%] w-[25%] h-[25%] bg-primary/10 rounded-full blur-[80px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-[-5%] left-[10%] w-[30%] h-[30%] bg-secondary/10 rounded-full blur-[110px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* New Bubbles */}
      {bubbles.map((b, i) => (
        <div
          key={i}
          className={`absolute rounded-full bg-white/20 shadow-[0_0_10px_rgba(255,255,255,0.3)] ${b.size} animate-drift`}
          style={{
            left: b.left,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        />
      ))}
    </div>
  );
}

function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [showTop, setShowTop] = useState(false);
  const typedText = useTypedText(typedStrings);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);

      const sections = navItems.map(item => document.getElementById(item.id));
      let currentId = 'home';
      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100) {
            currentId = section.id;
          }
        }
      }
      setActiveId(currentId);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToId = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="font-sans min-h-screen bg-bgDark text-slate-300 selection:bg-primary/30 selection:text-primary-light bg-grid-pattern relative">
      <BackgroundBlobs />
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-bgDark/60 backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary cursor-pointer" onClick={() => scrollToId('home')}>
            ANM Reazul Islam<span className="text-slate-100"></span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className={`text-sm font-medium transition-colors ${activeId === item.id
                  ? 'text-primary-light'
                  : 'text-slate-300 hover:text-white'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex md:hidden">
            <button
              onClick={() => setNavOpen(!navOpen)}
              className="text-slate-300 hover:text-white focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {navOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {navOpen && (
          <div className="md:hidden border-t border-slate-800 bg-bgDark">
            <div className="space-y-1 px-4 pb-4 pt-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToId(item.id);
                    setNavOpen(false);
                  }}
                  className={
                    'block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ' +
                    (activeId === item.id
                      ? 'bg-primary/25 text-slate-50'
                      : 'text-slate-300 hover:bg-slate-800')
                  }
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative section-padding bg-gradient-hero flex items-center pt-24 min-h-[calc(100vh-4rem)]"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 md:flex-row md:items-center">
          <div className="flex-1 space-y-6">
            <p className="text-sm sm:text-base font-medium uppercase tracking-[0.25em] text-primary-light">
              Hello, I'm
            </p>
            <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-slate-50 to-secondary">
              ANM Reazul Islam
            </h1>
            <p className="min-h-[2rem] text-lg font-semibold text-secondary sm:text-2xl">
              <span>{typedText}</span>
              <span className="cursor-blink ml-1 text-secondary">|</span>
            </p>
            <p className="max-w-xl text-base text-slate-200 sm:text-lg">
              Passionate developer with expertise in building scalable web applications.
              Always eager to solve complex problems and learn new technologies.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollToId('projects')}
                className="inline-flex items-center rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:shadow-lg hover:brightness-110"
              >
                Explore My Work
              </button>
              <a
                href="/CV_of_Reaz.pdf"
                className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-semibold text-slate-100 shadow-softSm hover:border-primary hover:bg-slate-900"
                download
              >
                <span className="mr-2 text-xs">⬇</span>
                <span>Download CV</span>
              </a>
            </div>
            <div className="flex gap-3 text-lg text-slate-300">
              <a
                href="https://github.com/Reazul-Islam02"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 hover:border-primary hover:bg-slate-900 group"
                aria-label="GitHub"
              >
                <svg className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/reazul-islam-b20a21265/"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 hover:border-primary hover:bg-slate-900 group"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="mailto:reaz4524@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 hover:border-primary hover:bg-slate-900 group"
                aria-label="Email"
              >
                <svg className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </a>
            </div>
          </div>

          <div className="flex-1 lg:flex lg:justify-end">
            <div className="relative mx-auto h-72 w-72 md:h-80 md:w-80 lg:mr-0 animate-float">
              {/* Spinning gradient glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-secondary to-primary opacity-40 blur-2xl animate-spin-slow" />

              {/* Circular Motion Border Effect */}
              <div className="absolute inset-[-4px] rounded-full bg-[conic-gradient(from_0deg,transparent_0%,#4f46e5_30%,#14b8a6_60%,transparent_100%)] animate-spin-slow opacity-80" />
              <div className="absolute inset-[-8px] rounded-full border border-dashed border-white/20 animate-spinSlow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
              <div className="absolute inset-0 rounded-full bg-bgDark" />

              <div className="absolute inset-0 rounded-full border border-white/10" />

              {/* Inner image container */}
              <div className="absolute inset-[8px] flex items-center justify-center rounded-full bg-slate-900 overflow-hidden shadow-2xl border border-white/20">
                <img
                  src="https://i.ibb.co/DFqzXDQ/Gemini-Generated-Image-4143m94143m94143.png"
                  alt="ANM Reazul Islam"
                  className="h-full w-full object-cover scale-105"
                />
              </div>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <button
          type="button"
          onClick={() => scrollToId('about')}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 text-slate-300 text-xs hover:border-primary hover:text-primary-light"
          aria-label="Scroll to about section"
        >
          ↓
        </button>
      </section>

      {/* About */}
      <section id="about" className="section-padding bg-bgSection/60">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Get to know more about my background, education, and what drives my passion for technology.
          </p>
          <div className="grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="glass-card p-6 sm:p-7">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 14l9-5-9-5-9 5 9 5z"></path>
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path>
                </svg>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-light">
                Education
              </p>
              <h3 className="mt-2 text-lg font-bold">B.Sc. in Computer Science &amp; Engineering</h3>
              <p className="text-sm text-slate-300">Daffodil International University</p>
              <p className="text-xs text-slate-400 mt-1">2022 - 2026</p>
            </div>

            <div className="glass-card p-6 sm:p-7 space-y-4">
              <p className="text-sm text-slate-200">
                I'm a passionate Computer Science graduate with a strong foundation in software development and
                competitive programming. My journey in technology started with a curiosity about how things work,
                which led me to explore various programming languages and frameworks.
              </p>
              <p className="text-sm text-slate-200">
                With experience in building full-stack applications and solving complex algorithmic challenges,
                I combine theoretical knowledge with practical implementation skills. I believe in writing clean,
                efficient code and continuously learning new technologies.
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-primary-light">
                  Problem Solver
                </span>
                <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-primary-light">
                  Full-Stack Developer
                </span>
                <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-primary-light">
                  Research Enthusiast
                </span>
                <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-primary-light">
                  Team Player
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section-padding">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            A comprehensive overview of my technical skills and the technologies I work with.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            <SkillCard
              title="Programming Languages"
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>}
              items={['C/C++', 'JavaScript', 'Python', 'HTML', 'CSS']}
            />
            <SkillCard
              title="Frameworks & Libraries"
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"></path></svg>}
              items={['React', 'Bootstrap', 'Tailwind CSS']}
            />
            <SkillCard
              title="Databases"
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>}
              items={['MySQL', 'MongoDB']}
            />
            <SkillCard
              title="Development Tools"
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>}
              items={['Visual Studio', 'VS Code', 'Git & GitHub']}
            />
            <SkillCard
              title="Concepts"
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9l-.707.707M16.243 4.243l-.707.707M12 21a9 9 0 110-18 9 9 0 010 18zm0 0v-8"></path></svg>}
              items={['CRUD Operations', 'Data Structures & Algorithms', 'OOP']}
            />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section-padding bg-bgSection/60">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Explore some of my recent projects that showcase my development skills and problem-solving abilities.
          </p>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <ProjectCard
              title="Travel Ease"
              status="Completed"
              date="August 2025"
              image="/projects/travelease.jpg"
              description="Travel Ease is a full-stack web application for travelers with CRUD operations and authentication system."
              stack={['React', 'Node.js', 'MongoDB']}
              demo="https://travel-easy-anm.netlify.app/"
              github="https://github.com/Reazul-Islam02/assignment10.0/tree/main"
            />
            <ProjectCard
              title="Digital Life Lessons"
              status="Completed"
              date="September 2025"
              image="/projects/digitallife.png"
              description="Digital Life Lessons is a full-stack web application for education with CRUD operations and authentication system."
              stack={['React', 'Node.js', 'MongoDB']}
              demo="https://client11-three.vercel.app/"
              github="https://github.com/Reazul-Islam02/Assignment11.1"
            />
            <ProjectCard
              title="Care.IO"
              status="Completed"
              date="January 2026"
              image="/projects/careio.png"
              description="Care.IO is a full-stack healthcare platform for microtasking with CRUD operations and authentication system."
              stack={['React', 'Node.js', 'Next.js', 'MongoDB']}
              demo="https://6989fc85e495740b38ec9673--unique-kringle-85e0be.netlify.app/"
              github="https://github.com/Reazul-Islam02/A12.0"
            />
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="section-padding">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="section-title">Achievements &amp; Recognition</h2>
          <p className="section-subtitle">
            Highlights of my accomplishments in competitive programming and academics.
          </p>
          <div className="relative ml-4 border-l border-slate-700/70">
            <TimelineItem
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 14l9-5-9-5-9 5 9 5z"></path><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>}
              year="2024"
              title="Study"
              description="Maintained study throughout B.Sc. in CSE at Daffodil International University."
            />
            <TimelineItem
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>}
              year="Ongoing"
              title="Competitive Programming"
              description="Actively solving problems and participating in contests across multiple platforms."
            />
            <TimelineItem
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96.808l-.447.595a2 2 0 01-1.78.898h-.46a2 2 0 01-1.78-.898l-.447-.595a2 2 0 00-1.96-.808l-2.387.477a2 2 0 00-1.022.547l-.382.382a2 2 0 00-.586 1.414V21a2 2 0 002 2h14a2 2 0 002-2v-3.789a2 2 0 00-.586-1.414l-.382-.382z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>}
              year="2024"
              title="Full-Stack Projects"
              description="Built multiple full-stack web applications using modern frameworks and technologies."
            />
            <TimelineItem
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9l-.707.707M16.243 4.243l-.707.707M12 21a9 9 0 110-18 9 9 0 010 18zm0 0v-8"></path></svg>}
              year="Ongoing"
              title="Problem Solver"
              description="300+ problems solved across multiple competitive programming platforms."
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-padding bg-bgSection/60">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-bgDark py-5 text-center text-xs text-slate-400">
        <p>
          &copy; {new Date().getFullYear()} ANM Reazul Islam. Built with React &amp; Tailwind CSS.
        </p>
      </footer>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-sm font-semibold text-white shadow-soft hover:shadow-lg"
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

function SkillCard({ title, icon, items }) {
  return (
    <div className="glass-card p-5 sm:p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:border-primary/50 group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="mb-4 flex items-center gap-3 relative z-10">
        <div className="p-2 rounded-lg bg-slate-800/50 text-primary-light group-hover:bg-primary/20 group-hover:scale-110 transition-all">
          {icon}
        </div>
        <span className="text-sm font-bold text-slate-100">{title}</span>
      </div>
      <div className="flex flex-wrap gap-2 relative z-10">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-md border border-slate-700/50 bg-slate-900/40 px-3 py-1.5 text-xs text-slate-300 group-hover:border-primary/30 group-hover:text-slate-100 transition-all"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ title, status, date, description, stack, github, demo, image }) {
  const isCompleted = status === 'Completed';
  return (
    <div className="glass-card flex h-full flex-col overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50 relative">
      {/* Dynamic Glow Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Project Image Container */}
      {image && (
        <div className="relative h-56 w-full overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bgCard via-transparent to-transparent opacity-90" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 relative z-10">
        <div className="mb-4 flex items-center justify-between">
          <span className={`rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest ${isCompleted
            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]'
            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.1)]'
            }`}>
            {status}
          </span>
          <span className="text-[0.7rem] font-semibold text-slate-500 tracking-wide uppercase">{date}</span>
        </div>

        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-50 group-hover:text-primary-light transition-colors duration-300 tracking-tight">
            {title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 font-medium group-hover:text-slate-300 transition-colors duration-300 line-clamp-3">
            {description}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-lg bg-slate-800/40 px-2.5 py-1.5 text-[0.65rem] font-bold text-slate-400 border border-white/5 group-hover:border-primary/20 group-hover:text-slate-200 transition-all uppercase tracking-wider"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-xs font-black text-white shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all active:scale-95 text-center"
            >
              LIVE DEMO
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex px-4 py-2.5 items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900/40 text-xs font-black text-slate-100 hover:bg-slate-800 hover:border-primary/50 transition-all active:scale-95 ${!demo ? 'flex-1' : ''}`}
            >
              GITHUB
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ icon, year, title, description }) {
  return (
    <div className="relative mb-6 pl-6 last:mb-0">
      <div className="absolute -left-4 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-bgCard text-sm">
        {icon}
      </div>
      <div className="glass-card p-4">
        <span className="text-[0.7rem] font-semibold uppercase tracking-wide text-secondary">
          {year}
        </span>
        <h3 className="mt-1 text-sm font-semibold text-slate-50">{title}</h3>
        <p className="mt-1 text-xs text-slate-300">{description}</p>
      </div>
    </div>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="glass-card p-6 sm:p-7">
      <h3 className="mb-2 text-base font-semibold">Send a Message</h3>
      <p className="mb-4 text-xs text-slate-300">
        Fill out the form below and I'll get back to you as soon as possible.
      </p>
      <form onSubmit={handleSubmit} className="space-y-3 text-sm">
        <div>
          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            className="w-full rounded-md border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            required
            placeholder="Your Email"
            className="w-full rounded-md border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full rounded-md border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Your Message"
            className="w-full rounded-md border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <button
          type="submit"
          className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all active:scale-95"
        >
          Send Message
        </button>
      </form>
      {submitted && (
        <p className="mt-3 rounded-md border border-secondary/60 bg-secondary/10 px-3 py-2 text-center text-xs text-secondary">
          Thank you! Your message has been sent.
        </p>
      )}
    </div>
  );
}

function ContactInfo() {
  return (
    <div className="space-y-4">
      <div className="glass-card p-5 text-sm">
        <h3 className="mb-3 text-base font-semibold">Contact Information</h3>
        <div className="space-y-2 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary/20 text-primary">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </span>
            <a href="mailto:reaz4524@gmail.com" className="hover:text-primary-light">
              reaz4524@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary/20 text-primary">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
            </span>
            <a
              href="https://github.com/Reazul-Islam02"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary-light"
            >
              github.com/Reazul-Islam02
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary/20 text-primary">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </span>
            <a
              href="https://www.linkedin.com/in/reazul-islam-b20a21265/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary-light"
            >
              linkedin.com/in/reazul-islam
            </a>
          </div>
        </div>
      </div>
      <div className="glass-card p-5 text-xs">
        <h3 className="mb-3 text-sm font-semibold">Quick Stats</h3>
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Problems Solved" value="300+" />
          <Stat label="Contests" value="200+" />
          <Stat label="Years Experience" value="2+" />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-900/70 px-3 py-3 text-center">
      <div className="text-sm font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
        {value}
      </div>
      <div className="mt-0.5 text-[0.65rem] font-medium text-slate-400">{label}</div>
    </div>
  );
}

export default App;
