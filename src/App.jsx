import { useEffect, useState } from "react";
import { profile } from "./data";
import ProjectDeck from "./components/ProjectDeck";

const links = ["About", "Projects", "Experience", "Skills", "Contact"];
const groups = [
  ["Front-end", ["HTML", "CSS", "Bootstrap", "JavaScript", "React"]],
  ["Back-end & data", ["Node.js", "Python", "MySQL"]],
  [
    "Creative tools",
    [
      "Photoshop",
      "Illustrator",
      "Premiere Pro",
      "Canva",
      "CapCut",
      "Filmora",
      "Affinity Designer",
    ],
  ],
  [
    "People & communication",
    [
      "Leadership",
      "Content creation",
      "Public speaking",
      "Volunteering",
      "Tamil",
      "English",
    ],
  ],
];
const journey = [
  [
    "2024 · 6 months",
    "FiXartboard Studio",
    "Graphic Design & Video Editing Intern",
    "Social media post design, graphic design, AI video creation, video editing and print design.",
  ],
  [
    "2026",
    "Uki Coding Accelerator School",
    "Full stack development training",
    "Programming, UI/UX, graphic design, basic business, English and personal coaching.",
  ],
  [
    "2025",
    "J/Valvai Mahalir Maha Vidyalayam",
    "G.C.E. Advanced Level · Commerce",
    "Accountancy, Business Studies and Economics.",
  ],
  [
    "2022 (2023)",
    "J/Valvai Mahalir Maha Vidyalayam",
    "G.C.E. Ordinary Level",
    "Secondary education.",
  ],
];

// Restored from the source captured before the previous redesign.
// The logo is removed; the empty space retains the original navigation alignment.
export default function App() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <>
      <header>
        <nav className="wrap" aria-label="Main navigation">
          <span className="brand-space" aria-hidden="true" />
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            aria-controls="nav-links"
            onClick={() => setMenu(!menu)}
          >
            ☰
          </button>
          <div id="nav-links" className={"navlinks " + (menu ? "open" : "")}>
            {links.map((link) => (
              <a
                key={link}
                onClick={() => setMenu(false)}
                href={"#" + link.toLowerCase()}
              >
                {link}
              </a>
            ))}
            <a className="navcta" href="./resume.pdf" download>
              Résumé ↓
            </a>
          </div>
        </nav>
      </header>
      <main id="home">
        <section className="hero wrap">
          <div>
            <div className="eyebrow">
              <i /> DEVELOPER · DESIGNER
            </div>
            <h1>
              Hi, I’m
              <br />
              <span>Santhana Luxmy.</span>
            </h1>
            <p className="lead">
              I bring code and creativity together to build thoughtful,
              user-friendly digital experiences.
            </p>
            <p className="muted">
              Aspiring full stack web developer based in Jaffna, Sri Lanka.
            </p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                Explore my work ↗
              </a>
              <a className="btn secondary" href="#contact">
                Get in touch
              </a>
            </div>
            <div className="social">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
          <div className="portrait">
            <div className="orbit" />
            <img src="./portrait.png" alt="Santhana Luxmy Yogenthiraraja" />
            <div className="float">
              <span className="codeicon">&lt;/&gt;</span>
              <div>
                <strong>Code meets creativity.</strong>
                <small>Always learning, always building.</small>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="section soft">
          <div className="wrap">
            <div className="kicker">01 / ABOUT</div>
            <h2>
              A curious mind.
              <br />A creative approach.
            </h2>
            <div className="aboutgrid">
              <p className="lead">
                I’m Santhana Luxmy Yogenthiraraja, an aspiring full stack
                developer with a Commerce background and training at Uki Coding
                Accelerator School. I enjoy creating responsive web applications
                and combining technical problem-solving with visual design. I’m
                eager to gain industry experience and contribute to
                collaborative software projects.
              </p>
              <div className="stats">
                <div>
                  <strong>6 months</strong>
                  <small>Creative internship</small>
                </div>
                <div>
                  <strong>2</strong>
                  <small>Academic projects</small>
                </div>
                <div>
                  <strong>2026</strong>
                  <small>Uki training</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        <ProjectDeck />
        <section id="experience" className="section soft">
          <div className="wrap">
            <div className="kicker">03 / MY JOURNEY</div>
            <h2>Experience & education.</h2>
            <div className="timeline">
              {journey.map(([date, name, role, description]) => (
                <article key={date}>
                  <div className="date">{date}</div>
                  <div>
                    <h3>{name}</h3>
                    <strong>{role}</strong>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="skills" className="section wrap">
          <div className="kicker">04 / TOOLKIT</div>
          <h2>What I work with.</h2>
          <div className="skillgrid">
            {groups.map(([name, items], index) => (
              <article className="skill" key={name}>
                <div className="skillicon">{["⌘", "{ }", "✦", "◎"][index]}</div>
                <h3>{name}</h3>
                <div className="tags">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="certificate">
            <div className="skillicon">✓</div>
            <div>
              <div className="kicker">CERTIFICATION</div>
              <h3>JavaScript Algorithms and Data Structures</h3>
              <p>freeCodeCamp</p>
            </div>
          </div>
        </section>
        <section id="contact" className="section wrap">
          <div className="contact">
            <div className="kicker">05 / SAY HELLO</div>
            <h2>
              Let’s build something
              <br />
              meaningful together.
            </h2>
            <p>
              I’m interested in opportunities to learn, collaborate and grow as
              a developer.
            </p>
            <a className="btn primary" href={`mailto:${profile.email}`}>
              Email me ↗
            </a>
            <div className="social">
              <a href={profile.github}>GitHub ↗</a>
              <a href={profile.linkedin}>LinkedIn ↗</a>
            </div>
            <small>Jaffna, Sri Lanka</small>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Santhana Luxmy Yogenthiraraja</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
