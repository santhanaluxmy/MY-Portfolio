import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers3,
  X,
} from "lucide-react";
import { Github } from "./SocialIcons";
import { profile, projects } from "../data";
import "./projects.css";

function ProjectPreview({ project }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="album-preview">
      <div className="album-browser" aria-hidden="true">
        <span />
        <span />
        <span />
        <div>{new URL(project.live).hostname}</div>
      </div>
      {failed ? (
        <div className="album-image-unavailable">
          <strong>{project.title}</strong>
          <span>Website preview unavailable. Visit the live site below.</span>
        </div>
      ) : (
        <img
          src={`./projects/${project.id}.webp`}
          alt={`${project.title} website screenshot`}
          width="1440"
          height="1000"
          loading="lazy"
          draggable="false"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const element = dialog.current;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, []);

  function trapFocus(event) {
    if (event.key !== "Tab") return;
    const buttons = dialog.current.querySelectorAll(
      "button:not(:disabled), a[href]",
    );
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <motion.dialog
      ref={dialog}
      className="album-dialog"
      aria-labelledby="project-dialog-title"
      onKeyDown={trapFocus}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      initial={{ opacity: 0, scale: 0.97, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: 10 }}
      transition={{ duration: 0.2 }}
    >
      <div className="album-dialog-inner">
        <div className="album-dialog-toolbar">
          <span className="kicker">PROJECT DETAILS</span>
          <button
            className="album-icon-button"
            aria-label="Close project details"
            onClick={onClose}
            autoFocus
          >
            <X size={20} />
          </button>
        </div>
        <ProjectPreview project={project} />
        <div className="album-dialog-body">
          <div className="kicker">{project.type}</div>
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="album-subtitle">{project.subtitle}</p>
          <p>{project.description}</p>
          <h3>Technologies</h3>
          <div className="tags">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <div className="actions">
            <a
              className="btn primary"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live website <ExternalLink size={16} />
            </a>
            {project.github && (
              <a
                className="btn secondary"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} /> GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.dialog>
  );
}

// Only project interactions live here; all other sections keep their original design.
export default function ProjectDeck() {
  const [active, setActive] = useState(0);
  const [departing, setDeparting] = useState(null);
  const [direction, setDirection] = useState(1);
  const [detail, setDetail] = useState(null);
  const [height, setHeight] = useState(null);
  const stage = useRef(null);
  const dragged = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const cards = [...stage.current.querySelectorAll(".album-card")];
    const measure = () =>
      setHeight(Math.max(...cards.map((card) => card.offsetHeight)) + 60);
    const observer = new ResizeObserver(measure);
    cards.forEach((card) => observer.observe(card));
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (departing === null) return;
    const timer = setTimeout(() => setDeparting(null), reduced ? 30 : 650);
    return () => clearTimeout(timer);
  }, [departing, reduced]);

  function select(next, movement = 1) {
    const normalized = (next + projects.length) % projects.length;
    if (departing !== null || normalized === active) return;
    setDirection(movement);
    setDeparting(active);
    setActive(normalized);
  }

  function rotateCard() {
    if (!dragged.current) select(active + 1);
  }
  function swipe(_event, info) {
    const horizontal = Math.abs(info.offset.x) > Math.abs(info.offset.y);
    if (
      horizontal &&
      (Math.abs(info.offset.x) > 45 || Math.abs(info.velocity.x) > 450)
    ) {
      const movement = info.offset.x < 0 ? 1 : -1;
      select(active + movement, movement);
    }
  }

  return (
    <section
      id="projects"
      className="section wrap album-section"
      aria-labelledby="projects-title"
    >
      <div className="kicker">02 / SELECTED WORK</div>
      <h2 id="projects-title">Ideas turned into code.</h2>
      <p className="muted">A selection of projects from my time at Uki.</p>
      <div
        className="album-stage"
        ref={stage}
        style={height ? { height } : undefined}
        aria-label="Project album"
      >
        {projects.map((project, index) => {
          const position = (index - active + projects.length) % projects.length;
          const front = position === 0;
          const outgoing = departing === index;
          const offset = [0, 58, -63, 90, -94][position];
          const tilt = [-1.5, 6, -7, 10, -11][position];
          return (
            <motion.article
              key={project.id}
              className={`album-card ${front ? "is-active" : ""}`}
              inert={!front ? true : undefined}
              aria-hidden={!front}
              style={{ zIndex: outgoing ? 8 : 7 - position }}
              initial={false}
              animate={{
                x: outgoing && !reduced ? [0, 220 * direction, offset] : offset,
                y: outgoing && !reduced ? [0, -35, 36] : position * 12,
                rotate:
                  outgoing && !reduced ? [-1.5, 15 * direction, tilt] : tilt,
                scale:
                  outgoing && !reduced
                    ? [1, 1.015, 0.86]
                    : 1 - position * 0.035,
                opacity: front || outgoing ? 1 : 0.96 - position * 0.08,
              }}
              transition={{
                duration: reduced ? 0 : 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              drag={front && departing === null ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onPointerDown={() => {
                dragged.current = false;
              }}
              onDragStart={() => {
                dragged.current = true;
              }}
              onDragEnd={swipe}
              onClick={(event) => {
                if (!event.target.closest("a, button")) rotateCard();
              }}
            >
              <button
                className="album-cover"
                disabled={departing !== null}
                onClick={(event) => {
                  // Keyboard activation should also work after a touch swipe.
                  if (event.detail === 0) dragged.current = false;
                  rotateCard();
                }}
                aria-label={`Send ${project.title} to the back and reveal next project`}
                tabIndex={front ? 0 : -1}
              >
                <ProjectPreview project={project} />
                <span className="album-flip-hint" aria-hidden="true">
                  <Layers3 size={17} /> Next project
                </span>
              </button>
              <div className="album-card-body">
                <div className="kicker">{project.type}</div>
                <h3>{project.title}</h3>
                <p className="album-subtitle">{project.subtitle}</p>
                <p className="album-description">{project.short}</p>
                <div className="tags">
                  {(project.cardTech || project.tech.slice(0, 5)).map(
                    (tech) => (
                      <span key={tech}>{tech}</span>
                    ),
                  )}
                  <button
                    className="album-more-tech"
                    tabIndex={front ? 0 : -1}
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={() => setDetail(project)}
                    aria-label={`View all technologies for ${project.title}`}
                  >
                    Full stack
                  </button>
                </div>
                <div
                  className="album-links"
                  onPointerDown={(event) => event.stopPropagation()}
                >
                  <a
                    className="btn primary"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={front ? 0 : -1}
                  >
                    Live website <ExternalLink size={15} />
                  </a>
                  {project.github && (
                    <a
                      className="album-source"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={front ? 0 : -1}
                    >
                      <Github size={16} /> GitHub
                    </a>
                  )}
                  <button
                    className="album-details"
                    onClick={() => setDetail(project)}
                    tabIndex={front ? 0 : -1}
                  >
                    Project details
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
      <div className="album-controls" aria-label="Project navigation">
        <button
          className="album-icon-button"
          aria-label="Previous project"
          disabled={departing !== null}
          onClick={() => select(active - 1, -1)}
        >
          <ChevronLeft size={22} />
        </button>
        <p className="album-counter" role="status" aria-atomic="true">
          <strong>{String(active + 1).padStart(2, "0")}</strong>
          <span> / {String(projects.length).padStart(2, "0")}</span>
          <span className="album-sr-only"> · {projects[active].title}</span>
        </p>
        <button
          className="album-icon-button"
          aria-label="Next project"
          disabled={departing !== null}
          onClick={() => select(active + 1)}
        >
          <ChevronRight size={22} />
        </button>
      </div>
      <p className="album-instructions">
        Click the front card or swipe to explore. Use the website buttons to
        visit a project.
      </p>
      <div className="album-index" aria-label="Choose a project">
        {projects.map((project, index) => (
          <button
            key={project.id}
            aria-label={`Show ${project.title}`}
            aria-pressed={index === active}
            className={index === active ? "selected" : ""}
            disabled={departing !== null}
            onClick={() => select(index, index > active ? 1 : -1)}
          >
            {project.title}
          </button>
        ))}
      </div>
      <a
        className="textlink"
        href={profile.github}
        target="_blank"
        rel="noreferrer"
      >
        Explore my GitHub profile ↗
      </a>
      <AnimatePresence>
        {detail && (
          <ProjectModal
            key={detail.id}
            project={detail}
            onClose={() => setDetail(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
