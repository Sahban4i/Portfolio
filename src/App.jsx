import "./App.css";
import heroPortrait from "./assets/IMG_20250904_002842_013.webp";

const projects = [
  {
    title: "Neon Atlas",
    description:
      "An immersive travel planner that blends city data, AI suggestions, and live weather maps.",
    tags: ["Product Design", "React", "API"],
  },
  {
    title: "Pulse Pay",
    description:
      "A fintech onboarding flow optimized for conversion with thoughtful micro-interactions.",
    tags: ["UX", "UI", "A/B"],
  },
  {
    title: "Orbit Studio",
    description:
      "Creative agency landing page with dynamic case studies and cinematic scroll scenes.",
    tags: ["Brand", "Web", "Motion"],
  },
  {
    title: "Lumen Ops",
    description:
      "Operational dashboard for supply teams with predictive alerts and smart filters.",
    tags: ["Data", "Dashboard", "B2B"],
  },
];

const skills = [
  { label: "Design", items: ["Product strategy", "UI systems", "Prototyping", "User testing"] },
  { label: "Frontend", items: ["React", "Vite", "CSS architecture", "Animation"] },
  { label: "Data & Research", items: ["MongoDB", "SQL", "Digital image processing"] },
  { label: "Tools", items: ["Figma", "Notion", "Framer", "Miro"] },
];

const experience = [
  {
    role: "Lead Product Designer",
    company: "Nova Labs",
    period: "2023 - Present",
    summary: "Guided cross-functional teams to ship AI-powered workflows for global logistics.",
  },
  {
    role: "Senior UI Engineer",
    company: "Arcstone",
    period: "2020 - 2023",
    summary: "Built design systems and frontends for fintech and healthtech clients.",
  },
  {
    role: "Visual Designer",
    company: "Signal&Co",
    period: "2018 - 2020",
    summary: "Crafted brand identities and marketing sites for emerging startups.",
  },
];

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="brand">Muhammad Sahban</div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="nav-cta">
            Let us talk
          </a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="badge">Portfolio 2026</p>
            <h1>
              Full-stack developer crafting futuristic digital products with
              reliable engineering and bold interfaces.
            </h1>
            <p className="hero-subtitle">
              I am a FAST NUCES third-year CS student helping teams launch
              polished experiences that feel fast, look bold, and convert.
              Based in Lahore, working globally.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                View projects
              </a>
              <a className="button ghost" href="#contact">
                Book a call
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <span className="stat-value">8+</span>
                <span className="stat-label">Years creating</span>
              </div>
              <div>
                <span className="stat-value">40+</span>
                <span className="stat-label">Products shipped</span>
              </div>
              <div>
                <span className="stat-value">2002</span>
                <span className="stat-label">Born Feb 11</span>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-photo">
              <img src={heroPortrait} alt="Muhammad Sahban" loading="lazy" />
            </div>
            <p className="card-title">Currently</p>
            <h3>Open for select freelance</h3>
            <p className="card-body">
              Focused on product design, UI engineering, and motion-rich
              interfaces.
            </p>
            <div className="card-footer">
              <span className="chip">Remote</span>
              <span className="chip">Q2 2026</span>
              <span className="chip">3 spots</span>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-header">
            <h2>About</h2>
            <p>
              I design and build digital products that blend cinematic visuals
              with clear business outcomes. From early strategy to polished
              frontends, I thrive in the details. As a FAST NUCES student in my
              third year, I explore MongoDB, SQL, and digital image processing
              while sharing work on GitHub as Sahban4i.
            </p>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <h3>Design with intent</h3>
              <p>
                I lead with user research, sharp visual systems, and a ruthless
                focus on clarity. Every decision is backed by purpose.
              </p>
            </div>
            <div className="about-card">
              <h3>Engineering ready</h3>
              <p>
                I translate vision into production-ready components, bridging
                the gap between design and code.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-header">
            <h2>Selected projects</h2>
            <p>Recent work across product design, UX, and front-end delivery.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-top">
                  <h3>{project.title}</h3>
                  <span className="project-icon">↗</span>
                </div>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-header">
            <h2>Skills</h2>
            <p>Balanced between strategy, storytelling, and hands-on delivery.</p>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <div className="skill-card" key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-header">
            <h2>Experience</h2>
            <p>Teams I have partnered with to shape ambitious products.</p>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <div className="timeline-item" key={item.role}>
                <div className="timeline-marker" />
                <div>
                  <div className="timeline-header">
                    <h3>{item.role}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="timeline-company">{item.company}</p>
                  <p>{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <div>
            <h2>Let us build something bold</h2>
            <p>
              Tell me about your product vision, timeline, and goals. I will
              reply within 48 hours.
            </p>
          </div>
          <div className="contact-actions">
            <a
              className="button primary"
              href="https://www.linkedin.com/in/muhammad-sahban-0a8945294?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn
            </a>
            <a
              className="button ghost"
              href="https://github.com/Sahban4i"
              target="_blank"
              rel="noreferrer"
            >
              Explore GitHub
            </a>
            <a
              className="button ghost"
              href="https://www.instagram.com/s4hban_?utm_source=qr&igsh=Y3dkaXU5NnVjeGxm"
              target="_blank"
              rel="noreferrer"
            >
              Follow on Instagram
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Muhammad Sahban Portfolio 2026</p>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
