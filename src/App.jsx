import { useEffect, useState } from "react";
import { profile, stats, skills, experience, projects, education } from "./data.js";

const NAV = [
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="logo">
          {profile.photo ? (
            <img className="nav-avatar" src={profile.photo} alt={profile.name} />
          ) : null}
          <span className="logo-name">
                        {profile.name}
          </span>
        </a>
        <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={open ? "open" : ""}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="btn btn-small" href={profile.resume} download>
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}

function CodeCard() {
  return (
    <div className="code-card" aria-hidden="true">
      <div className="code-bar">
        <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        <span className="code-file">Developer.cs</span>
      </div>
      <pre>
<span className="k">public class</span> <span className="t">Developer</span>{"\n"}
{"{"}{"\n"}
{"  "}<span className="k">public string</span> Name =&gt; <span className="s">"Ataur Rehman"</span>;{"\n"}
{"  "}<span className="k">public string</span> Role =&gt; <span className="s">"Full Stack .NET"</span>;{"\n"}
{"  "}<span className="k">public int</span> Experience =&gt; <span className="n">3</span>;{"\n"}
{"\n"}
{"  "}<span className="k">public string</span>[] Stack =&gt; {"{"}{"\n"}
{"    "}<span className="s">"C#"</span>, <span className="s">"ASP.NET Core"</span>,{"\n"}
{"    "}<span className="s">"SQL Server"</span>, <span className="s">"Angular"</span>,{"\n"}
{"    "}<span className="s">"React.js"</span>, <span className="s">"IIS"</span>{"\n"}
{"  "}{"}"};{"\n"}
{"\n"}
{"  "}<span className="k">public bool</span> OpenToWork =&gt; <span className="k">true</span>;{"\n"}
{"}"}
      </pre>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="badge"><span className="pulse" /> Open to work · Notice period 15 days or less</span>
          <h1>
            <span className="hi">Hi, I'm</span>
            <span className="gradient-text">{profile.name}</span>
          </h1>
          <h2 className="role">{profile.role}</h2>
          <p className="tagline">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="btn" href="#projects">View Projects →</a>
            <a className="btn btn-ghost" href={profile.resume} download>Download Resume</a>
          </div>
          <p className="meta">📍 {profile.location}</p>
        </div>
        <CodeCard />
      </div>
      <div className="container">
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong className="gradient-text">{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Section({ id, title, kicker, children }) {
  return (
    <section id={id} className="section">
      <div className="container reveal">
        {kicker && <p className="kicker">{kicker}</p>}
        <h3 className="section-title">{title}</h3>
        {children}
      </div>
    </section>
  );
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section id="about" kicker="01 · Who I am" title="About Me">
          <div className="about">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="skills" kicker="02 · What I use" title="Skills">
          <div className="skills-grid">
            {skills.map((g) => (
              <div className="card" key={g.group}>
                <h4><span className="skill-dot" />{g.group}</h4>
                <div className="chips">
                  {g.items.map((s) => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" kicker="03 · Where I worked" title="Experience">
          <div className="timeline">
            {experience.map((e) => (
              <div className="timeline-item" key={e.title}>
                <div className="timeline-head">
                  <div>
                    <h4>{e.title}</h4>
                    <p className="company">{e.company}</p>
                  </div>
                  <span className="period">{e.period}</span>
                </div>
                <ul>
                  {e.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" kicker="04 · What I built" title="Projects">
          <div className="projects">
            {projects.map((p, idx) => (
              <article className="card project" key={p.name}>
                <span className="project-num">0{idx + 1}</span>
                <div className="project-head">
                  <div>
                    <h4>{p.name}</h4>
                    <p className="subtitle">{p.subtitle}</p>
                  </div>
                  <span className="period">{p.period}</span>
                </div>
                <ul>
                  {p.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
                <div className="chips">
                  {p.stack.map((s) => (
                    <span className="chip chip-accent" key={s}>{s}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" kicker="05 · Learning" title="Education & Certification">
          <div className="edu">
            {education.map((e) => (
              <div className="card edu-item" key={e.title}>
                <span className="edu-year">{e.year}</span>
                <div>
                  <h4>{e.title}</h4>
                  <p>{e.place}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" kicker="06 · Say hello" title="Get In Touch">
          <div className="contact card">
            <p>
              I'm open to Full Stack .NET roles. The fastest way to reach me is email or phone.
            </p>
            <div className="contact-links">
              <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="btn btn-ghost" href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}>{profile.phone}</a>
              {profile.linkedin && (
                <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              )}
              {profile.github && (
                <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              )}
            </div>
          </div>
        </Section>
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} {profile.name} · Built with React</div>
      </footer>
    </>
  );
}
