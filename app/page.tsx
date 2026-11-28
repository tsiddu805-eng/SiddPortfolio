'use client'
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,


  Mail,
  MapPin,
  Phone,
  Send,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

const skills = [
  { name: "React.js", group: "Frontend" },
  { name: "Next.js", group: "Frontend" },
  { name: "TypeScript", group: "Frontend" },
  { name: "JavaScript", group: "Frontend" },
  { name: "Redux", group: "Frontend" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "REST APIs", group: "Backend" },
  { name: "Next.js API Routes", group: "Backend" },
  { name: "MongoDB Atlas", group: "Database" },
  { name: "Cloudinary", group: "Database" },
  { name: "Server-Sent Events", group: "Performance" },
  { name: "Caching", group: "Performance" },
  { name: "Request Deduplication", group: "Performance" },
  { name: "Git & Vercel", group: "Tools" },
  { name: "Cursor", group: "AI Tools" },
  { name: "GitHub Copilot", group: "AI Tools" },
];

const services = [
  {
    icon: Code2,
    title: "Frontend Development",
    text: "Responsive, accessible interfaces built with React, Next.js and TypeScript.",
  },
  {
    icon: Server,
    title: "API Integration",
    text: "Connecting user experiences to REST APIs, Next.js routes and backend services.",
  },
  {
    icon: Database,
    title: "Database-driven Apps",
    text: "Practical MongoDB integrations, data workflows and query optimization.",
  },
  {
    icon: Zap,
    title: "Performance & Sync",
    text: "Caching, request deduplication and real-time updates with SSE.",
  },
];

const experience = [
  {
    role: "Frontend-Focused Full Stack Developer",
    company: "Curate Healthcare Services",
    period: "June 2025 – Present",
    project: "Curate — Healthcare Workforce Management System",
    points: [
      "Build and maintain administrative dashboards for HCA registration, client management and workforce deployment.",
      "Deliver attendance, payroll, invoicing, payment tracking and revenue analytics workflows.",
      "Implement Redux state flows, in-memory caching and promise-based request deduplication.",
      "Integrate Server-Sent Events with centralized synchronization to refresh dashboard data when records change.",
      "Improve MongoDB query performance with field projections and smaller API response payloads.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Agilewits Solutions",
    period: "May 2024 – June 2025",
    project: "Wisepayout — US Fund Transfer Application",
    points: [
      "Developed responsive application interfaces and reusable frontend components with React and Next.js.",
      "Integrated frontend features with Node.js backend services and API-driven data.",
      "Worked with design and backend teams to deliver requirements and resolve UI issues.",
      "Contributed through Agile sprints and code reviews.",
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "Curate",
    category: "Healthcare Workforce Management",
    description:
      "A production healthcare platform with administrative workflows for workforce registration, deployment, attendance, payroll, invoicing, payment tracking and revenue analytics.",
    highlights: [
      "Real-time dashboard synchronization using SSE",
      "Custom caching and request deduplication",
      "Payroll, attendance and invoice workflows",
      "MongoDB query and API performance optimization",
    ],
    stack: ["Next.js", "React", "TypeScript", "Redux", "Node.js", "MongoDB Atlas"],
  },
  {
    number: "02",
    name: "Wisepayout",
    category: "Fintech · US Fund Transfer",
    description:
      "A US-focused fund transfer application. Contributed responsive frontend features and integrated user-facing workflows with Node.js backend services.",
    highlights: [
      "Responsive application interfaces",
      "API-driven frontend integration",
      "Fund transfer workflow screens",
      "Agile collaboration and code reviews",
    ],
    stack: ["Next.js", "React", "JavaScript", "Node.js"],
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-orange-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-zinc-400">{description}</p>
      )}
    </div>
  );
}

export default function Portfolio() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b10] text-white selection:bg-orange-400 selection:text-black">
      <nav className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080b10]/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="flex items-center gap-2 text-lg font-black tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-500 text-sm text-black">S</span>
            SIDDU<span className="text-orange-400">.</span>
          </a>
          <p>New Feature</p>
          <p>Second Feature</p>
            <p>Thirst Feature Feature</p>
          <div className="hidden items-center gap-7 text-xs font-medium uppercase tracking-wider text-zinc-400 md:flex">
            <a className="nav-link transition hover:text-orange-400" href="#about">About</a>
            <a className="nav-link transition hover:text-orange-400" href="#services">Services</a>
            <a className="nav-link transition hover:text-orange-400" href="#skills">Skills</a>
            <a className="nav-link transition hover:text-orange-400" href="#experience">Experience</a>
            <a className="nav-link transition hover:text-orange-400" href="#projects">Projects</a>
            <a className="nav-link transition hover:text-orange-400" href="#contact">Contact</a>
          </div>
          <div className="flex items-center gap-3">
          <details className="relative md:hidden">
            <summary aria-label="Open navigation menu" className="list-none cursor-pointer rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-zinc-200">Menu</summary>
            <div className="absolute right-0 top-12 grid min-w-44 gap-1 rounded-xl border border-white/10 bg-[#111720]/95 p-2 shadow-2xl backdrop-blur-xl">
              {[["About", "about"], ["Services", "services"], ["Skills", "skills"], ["Experience", "experience"], ["Projects", "projects"], ["Contact", "contact"]].map(([label, id]) => <a key={id} href={`#${id}`} className="rounded-lg px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-orange-300">{label}</a>)}
            </div>
          </details>
          <a href="mailto:tsiddu805@gmail.com" className="rounded-full border border-orange-400/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-orange-300 transition hover:bg-orange-400 hover:text-black">
            Let&apos;s Talk <ArrowUpRight className="ml-1 inline" size={14} />
          </a>
          </div>
        </div>
      </nav>

      <section id="home" className="relative isolate mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <div className="absolute left-1/3 top-20 -z-10 h-72 w-72 rounded-full bg-orange-500/10 blur-[120px] animate-glow" />
        <div className="absolute right-1/4 top-1/4 -z-10 h-64 w-64 rounded-full bg-sky-500/[0.06] blur-[110px]" />
        <div className="relative z-10 reveal-up">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
            <span className="h-px w-9 bg-orange-400" /> Hello, I&apos;m
          </p>
          <h1 className="text-5xl font-black leading-[1.04] tracking-tight sm:text-7xl">
            Siddu 
          </h1>
          <h2 className="mt-5 text-xl font-medium text-zinc-200 sm:text-2xl">
            Frontend-Focused <span className="text-orange-400">Full Stack Developer</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            I build production-ready web applications with React, Next.js and TypeScript.
            I enjoy turning complex workflows into clear interfaces, improving application
            performance and connecting frontend experiences to reliable backend services.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-orange-400">
              Explore My Work <ArrowUpRight className="ml-2 inline" size={16} />
            </a>
            <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-orange-400 hover:text-orange-300">
              Contact Me
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-zinc-400">
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Based in Hyderabad, India</span>

            <a className="transition hover:text-orange-400" href="mailto:tsiddu805@gmail.com"><Mail className="mr-1 inline" size={15} /> Email</a>
          </div>
        </div>

        <div className="hero-art relative mx-auto w-full max-w-[470px]" style={{ perspective: "1200px" }}>
          <div className="absolute inset-8 rounded-full border border-orange-400/20 animate-orbit" />
          <div className="absolute inset-0 rounded-full bg-orange-500/10 blur-[80px]" />
          <div className="profile-frame relative mx-auto aspect-[4/5] max-h-[560px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#141820] shadow-2xl shadow-black/50">
            <img
              src="/images/siddu-profile.png"
              alt="Portrait of Siddu"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080b10] via-[#080b10]/55 to-transparent p-7 pt-24">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">Developer · Problem Solver</p>
              <p className="mt-2 text-2xl font-bold">Building useful things.</p>
            </div>
          </div>
          <div className="tech-float absolute -left-5 top-16 rounded-xl border border-white/10 bg-[#141820]/95 px-4 py-3 shadow-xl">
            <p className="text-[10px] uppercase tracking-widest text-zinc-500">Core stack</p>
            <p className="mt-1 text-sm font-semibold text-white">React · Next.js · TS</p>
          </div>
          <div className="tech-float-delay absolute -right-3 bottom-28 rounded-xl border border-orange-400/20 bg-[#141820]/95 px-4 py-3 shadow-xl">
            <p className="text-[10px] uppercase tracking-widest text-zinc-500">Experience</p>
            <p className="mt-1 text-lg font-black text-orange-400">2.5+ years</p>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-white/[0.08] bg-[#10151d] px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="About Me" title="Building digital solutions that solve real problems." />
            <p className="max-w-3xl text-sm leading-8 text-zinc-400 sm:text-base">
              I&apos;m a frontend-focused developer with 2.5+ years of professional experience
              across healthcare workforce management and fintech products. My work includes
              reusable React interfaces, Redux state management, REST API integration,
              MongoDB-backed workflows and performance improvements. I&apos;m comfortable
              collaborating across teams and using tools like Cursor and GitHub Copilot
              as part of my development workflow.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["2.5+", "Years of experience"],
              ["2", "Product domains"],
              ["React", "Frontend focus"],
              ["SSE", "Real-time updates"],
            ].map(([value, label]) => (
              <div key={label} className="glass-card rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-2xl font-black text-orange-400">{value}</p>
                <p className="mt-2 text-xs text-zinc-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="What I Do" title="Services & Strengths" description="The areas I work in across frontend engineering, integrations and application performance." />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map(({ icon: Icon, title, text }) => (
            <article key={title} className="group rounded-2xl border border-white/10 bg-[#111720] p-6 transition hover:-translate-y-1 hover:border-orange-400/50">
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-orange-500/10 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-black">
                <Icon size={23} />
              </div>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="border-y border-white/[0.08] bg-[#10151d] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="My Expertise" title="Skills & Technologies" />
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div className="glass-card rounded-2xl border border-white/10 bg-[#0b1017] p-6">
              <div className="mb-5 flex items-center gap-3"><Terminal className="text-orange-400" /><h3 className="font-bold">How I build</h3></div>
              {[
                ["Frontend engineering", "React, Next.js, TypeScript"],
                ["Application state", "Redux, React Hooks"],
                ["Backend integration", "Node.js, REST APIs"],
                ["Data & performance", "MongoDB, caching, SSE"],
              ].map(([label, detail]) => (
                <div key={label} className="border-b border-white/[0.07] py-4 last:border-0">
                  <p className="text-sm font-semibold">{label}</p>
                  <p className="mt-1 text-xs text-zinc-500">{detail}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap content-start gap-3">
              {skills.map((skill) => (
                <span key={skill.name} className="skill-chip rounded-xl border border-white/10 bg-[#171e28] px-4 py-3 text-sm text-zinc-300 transition hover:border-orange-400/60 hover:text-orange-300">
                  {skill.name}
                  <span className="ml-2 text-[10px] text-zinc-600">{skill.group}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="Career Journey" title="Professional Experience" />
        <div className="timeline space-y-5">
          {experience.map((item) => (
            <article key={item.company} className="timeline-card rounded-2xl border border-white/10 bg-[#111720] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">{item.company}</p>
                  <h3 className="mt-2 text-xl font-bold sm:text-2xl">{item.role}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{item.project}</p>
                </div>
                <span className="h-fit rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400">{item.period}</span>
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-zinc-400">
                    <Check className="mt-1 shrink-0 text-orange-400" size={16} /> {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="border-y border-white/[0.08] bg-[#10151d] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Featured Projects" title="Selected Work" description="A closer look at the products and workflows I have contributed to." />
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.number} className="project-card rounded-2xl border border-white/10 bg-[#0b1017] p-7 transition hover:border-orange-400/40 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-5xl font-black text-white/10">{project.number}</span>
                  <BriefcaseBusiness className="text-orange-400" size={22} />
                </div>
                <p className="mt-7 text-xs font-semibold uppercase tracking-widest text-orange-400">{project.category}</p>
                <h3 className="mt-2 text-3xl font-bold">{project.name}</h3>
                <p className="mt-4 text-sm leading-7 text-zinc-400">{project.description}</p>
                <ul className="mt-6 space-y-3">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm text-zinc-400"><ArrowUpRight className="shrink-0 text-orange-400" size={16} /> {highlight}</li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.stack.map((tech) => <span key={tech} className="rounded-md bg-white/[0.06] px-3 py-2 text-[11px] text-zinc-300">{tech}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative px-5 py-24 sm:px-8">
        <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[110px]" />
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-orange-400">Get In Touch</p>
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">Let&apos;s build something <span className="text-orange-400">meaningful.</span></h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            Have a role, project or idea in mind? I&apos;d be glad to connect and talk about how I can contribute.
          </p>
     
  <a
    href="mailto:tsiddu805@gmail.com"
    className="inline-flex items-center rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-black transition hover:bg-orange-400"
  >
    <Send className="mr-2" size={17} />
    Send Me an Email
    <ArrowUpRight className="ml-2" size={17} />
  </a>

  <a
    href="https://www.linkedin.com/in/siddhu-t-b73b82243/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center ml-2 justify-center rounded-full border border-white/20 p-2 transition hover:border-orange-500 hover:bg-white/10"
  >
    <img
      src="/images/Linkedin.png"
      alt="LinkedIn"
      className="h-10 w-10 object-contain"
    />
  </a>

          <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-zinc-400">
            <span><MapPin className="mr-2 inline text-orange-400" size={16} />Hyderabad, India</span>
            <a className="hover:text-orange-400" href="tel:+919347877159"><Phone className="mr-2 inline text-orange-400" size={16} />+91 93478 77159</a>
            <a className="hover:text-orange-400" href="mailto:tsiddu805@gmail.com"><Mail className="mr-2 inline text-orange-400" size={16} />tsiddu805@gmail.com</a>
          </div>
        
        </div>
      </section>

      <footer className="border-t border-white/[0.08] px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Siddu  All rights reserved.</p>
          <p>Designed & built with Next.js, React and Tailwind CSS.</p>
          <a href="#home" className="flex items-center gap-1 transition hover:text-orange-400">Back to top <ArrowDownRight size={14} /></a>
        </div>
      </footer>
      <style jsx global>{`
        html { scroll-behavior: smooth; scroll-padding-top: 5rem; }
        .nav-link { position: relative; }
        .nav-link::after { position: absolute; right: 0; bottom: -8px; left: 0; height: 1px; content: ''; background: #f97316; transform: scaleX(0); transform-origin: left; transition: transform 220ms ease; }
        .nav-link:hover::after, .nav-link:focus-visible::after { transform: scaleX(1); }
        .reveal-up { animation: reveal-up 800ms cubic-bezier(.2,.7,.2,1) both; }
        .profile-frame { transform: rotateY(-5deg) rotateX(2deg); transform-style: preserve-3d; transition: transform 500ms ease, border-color 500ms ease; }
        .hero-art:hover .profile-frame { transform: rotateY(0) rotateX(0) translateY(-5px); border-color: rgb(249 115 22 / .4); }
        .tech-float, .tech-float-delay { animation: float 5s ease-in-out infinite; }
        .tech-float-delay { animation-delay: -2.5s; }
        .animate-orbit { animation: orbit 28s linear infinite; }
        .animate-glow { animation: glow 7s ease-in-out infinite alternate; }
        .glass-card { background-image: linear-gradient(135deg, rgb(255 255 255 / .045), transparent 55%); box-shadow: inset 0 1px 0 rgb(255 255 255 / .04); }
        .skill-chip { transform: translateZ(0); }
        .skill-chip:hover { transform: translateY(-3px) rotateX(4deg); box-shadow: 0 12px 30px rgb(0 0 0 / .2); }
        .timeline { position: relative; }
        .timeline::before { position: absolute; top: 1rem; bottom: 1rem; left: 0; width: 1px; content: ''; background: linear-gradient(#f97316, rgb(249 115 22 / .08)); }
        .timeline-card { position: relative; margin-left: 1.25rem; transition: transform 250ms ease, border-color 250ms ease, box-shadow 250ms ease; }
        .timeline-card::before { position: absolute; top: 2rem; left: -1.65rem; width: .75rem; height: .75rem; border: 2px solid #f97316; border-radius: 9999px; content: ''; background: #080b10; box-shadow: 0 0 18px rgb(249 115 22 / .5); }
        .timeline-card:hover { transform: translateX(4px); border-color: rgb(249 115 22 / .35); box-shadow: 0 18px 45px rgb(0 0 0 / .2); }
        .project-card { position: relative; isolation: isolate; overflow: hidden; transform-style: preserve-3d; transition: transform 300ms ease, border-color 300ms ease, box-shadow 300ms ease; }
        .project-card::before { position: absolute; z-index: -1; inset: -1px; content: ''; opacity: 0; background: radial-gradient(500px circle at var(--pointer-x, 50%) var(--pointer-y, 0%), rgb(249 115 22 / .13), transparent 42%); transition: opacity 300ms ease; }
        .project-card:hover { transform: perspective(1000px) rotateX(1deg) rotateY(-1deg) translateY(-4px); box-shadow: 0 24px 60px rgb(0 0 0 / .28); }
        .project-card:hover::before { opacity: 1; }
        @keyframes reveal-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-9px) rotate(1deg); } }
        @keyframes orbit { to { transform: rotate(360deg); } }
        @keyframes glow { from { opacity: .55; transform: scale(.94); } to { opacity: 1; transform: scale(1.06); } }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; } }
      `}</style>
    </main>
  );
}
