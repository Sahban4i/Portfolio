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
  { label: "MERN Stack", items: ["MongoDB", "Express", "React", "Node.js"] },
  { label: "Frontend", items: ["React Router", "Tailwind CSS", "Responsive layouts"] },
  { label: "Backend", items: ["REST APIs", "JWT auth", "Error handling"] },
  { label: "Tools", items: ["Git & GitHub", "Postman", "VS Code", "Render"] },
];

const experience = [
  {
    role: "Computer Science Student",
    company: "FAST NUCES Peshawar",
    period: "2023 - Present",
    summary: "Building a strong base in data structures, DBMS, and software engineering while contributing to class study groups.",
  },
  {
    role: "MERN Stack Learner",
    company: "Self-led projects",
    period: "2025 - Present",
    summary: "Prototyping end-to-end JavaScript apps with Express APIs, MongoDB models, and React frontends to prepare for my first role.",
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
              MERN stack developer focused on dependable web apps with
              thoughtful engineering and clean flows.
            </h1>
            <p className="hero-subtitle">
              I am a FAST NUCES third-year CS student in Peshawar, building
              personal MERN projects and sharpening full-stack JavaScript skills
              as I work toward my first professional opportunity.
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
                <span className="stat-value">MERN</span>
                <span className="stat-label">Stack focus</span>
              </div>
              <div>
                <span className="stat-value">JavaScript</span>
                <span className="stat-label">End-to-end comfort</span>
              </div>
              <div>
                <span className="stat-value">First role</span>
                <span className="stat-label">Goal for 2026</span>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-photo">
              <img src={heroPortrait} alt="Muhammad Sahban" loading="lazy" />
            </div>
            <p className="card-title">Currently</p>
            <h3>Open to junior roles</h3>
            <p className="card-body">
              Exploring React frontends, Node APIs, and MongoDB schemas while
              preparing for internships, fellowships, or junior positions.
            </p>
            <div className="card-footer">
              <span className="chip">Remote</span>
              <span className="chip">Q2 2026</span>
              <span className="chip">Ready to learn</span>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-header">
            <h2>About</h2>
            <p>
              I build JavaScript products that connect polished React frontends
              with reliable Express backends. As a FAST NUCES student in my
              third year, I explore MongoDB, SQL, and systems design while
              sharing learning experiments on GitHub as Sahban4i.
            </p>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <h3>Ship with JavaScript</h3>
              <p>
                I translate ideas into full-stack codebases, pairing React
                components with REST APIs and MongoDB models that scale with
                student projects.
              </p>
            </div>
            <div className="about-card">
              <h3>Learning mindset</h3>
              <p>
                I iterate quickly, document lessons, and collaborate with
                peers to strengthen problem-solving across the MERN stack.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-header">
            <h2>Selected projects</h2>
            <p>Recent builds showcasing JavaScript problem-solving and full-stack practice.</p>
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
            <p>Balanced across frontend interfaces, backend APIs, and the tools that connect them.</p>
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
            <p>Highlights from my learning path into professional development.</p>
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
            <a className="button ghost" href="tel:+923255896951">
              Call +92 325 5896951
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
