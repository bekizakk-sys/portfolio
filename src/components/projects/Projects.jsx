
import {
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import projects from "../../data/projects";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

/* ========================================
   INTERACTIVE BROWSER MOCKUP
======================================== */

function ProjectBrowser({ project }) {
  const browserRef = useRef(null);

  useLayoutEffect(() => {
    const browser = browserRef.current;

    if (!browser) return;

    const media = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    if (!media.matches) return;

    const rotateX = gsap.quickTo(
      browser,
      "rotationX",
      {
        duration: 0.8,
        ease: "power3.out",
      }
    );

    const rotateY = gsap.quickTo(
      browser,
      "rotationY",
      {
        duration: 0.8,
        ease: "power3.out",
      }
    );

    const handleMove = (event) => {
      const rect =
        browser.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) /
        rect.width -
        0.5;

      const y =
        (event.clientY - rect.top) /
        rect.height -
        0.5;

      rotateX(y * -8);
      rotateY(x * 10);
    };

    const handleLeave = () => {
      rotateX(0);
      rotateY(0);
    };

    browser.addEventListener(
      "pointermove",
      handleMove
    );

    browser.addEventListener(
      "pointerleave",
      handleLeave
    );

    return () => {
      browser.removeEventListener(
        "pointermove",
        handleMove
      );

      browser.removeEventListener(
        "pointerleave",
        handleLeave
      );

      gsap.killTweensOf(browser);

      gsap.set(browser, {
        clearProps: "transform",
      });
    };
  }, []);

  return (
    <div className="project-browser-perspective">
      <div
        className="project-browser"
        ref={browserRef}
      >
        {/* Browser toolbar */}

        <div className="project-browser-toolbar">

          <div
            className="project-browser-dots"
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </div>

          <div className="project-browser-address">
            <span aria-hidden="true">◈</span>

            {project.domain}
          </div>

          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="project-browser-open"
            aria-label={`Open ${project.name} website`}
          >
            ↗
          </a>

        </div>

        {/* Real project screenshot */}

        <a
          href={project.website}
          target="_blank"
          rel="noopener noreferrer"
          className="project-browser-screen"
          aria-label={`Visit ${project.name}`}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            width="2048"
            height="1155"
            loading="lazy"
            decoding="async"
          />

          <span className="project-screen-overlay">
            <span className="project-screen-button">
              Explore website ↗
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}

/* ========================================
   PROJECT SHOWCASE
======================================== */

function ProjectShowcase({ project }) {
  const [expanded, setExpanded] =
    useState(false);

  return (
    <article
      id={`project-${project.id}`}
      className="project-showcase"
      style={{
        "--project-background":
          project.theme.background,

        "--project-foreground":
          project.theme.foreground,

        "--project-accent":
          project.theme.accent,

        "--project-glow":
          project.theme.glow,
      }}
    >
      {/* Cinematic visual presentation */}

      <div className="project-stage">

        <div className="project-stage-texture" />
        <div className="project-stage-glow" />

        <span
          className="project-large-number"
          aria-hidden="true"
        >
          {project.number}
        </span>

        <div className="project-stage-top">

          <div className="project-stage-label">
            <span className="project-status-dot" />

            {project.category}
          </div>

          <span>
            PROJECT / {project.number}
          </span>

        </div>

        <div className="project-image-reveal">
          <ProjectBrowser project={project} />
        </div>

        <div className="project-stage-bottom">

          <span>
            DESIGN & DEVELOPMENT
          </span>

          <span>
            WEB EXPERIENCE / 0{project.number === "01" ? 1 : project.number === "02" ? 2 : 3}
          </span>

        </div>
      </div>

      {/* Project information */}

      <div className="project-information">

        <div className="project-title-column">

          <span className="project-info-label">
            {project.number} / {project.category}
          </span>

          <h3 className="project-name">
            {project.name}
          </h3>

          <p className="project-headline">
            {project.headline}
          </p>

        </div>

        <div className="project-description-column">

          <p className="project-description">
            {project.description}
          </p>

          <div className="project-role">
            <span>MY ROLE</span>
            <strong>{project.role}</strong>
          </div>

          <div className="project-technologies">
            {project.technologies.map(
              (technology) => (
                <span key={technology}>
                  {technology}
                </span>
              )
            )}
          </div>

          <div className="project-actions">

            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="project-live-button"
            >
              Visit live website

              <span>↗</span>
            </a>

            <button
              type="button"
              className="project-details-button"
              aria-expanded={expanded}
              aria-controls={`details-${project.id}`}
              onClick={() =>
                setExpanded((previous) => !previous)
              }
            >
              {expanded
                ? "Hide details"
                : "Project details"}

              <span
                className={
                  expanded ? "details-icon-open" : ""
                }
              >
                +
              </span>
            </button>

          </div>
        </div>

        {/* Expandable technical breakdown */}

        <div
          className={`project-details-wrapper ${expanded ? "details-expanded" : ""
            }`}
          id={`details-${project.id}`}
          inert={!expanded}
          aria-hidden={!expanded}
        >
          <div className="project-details-inner">

            <div className="project-details-content">

              <span className="project-info-label">
                UNDER THE HOOD
              </span>

              <h4>Key features.</h4>

              <div className="project-feature-grid">

                {project.features.map(
                  (feature, index) => (
                    <div
                      className="project-feature"
                      key={feature}
                    >
                      <span>
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </span>

                      <p>{feature}</p>
                    </div>
                  )
                )}

              </div>
            </div>
          </div>
        </div>

      </div>
    </article>
  );
}

/* ========================================
   MAIN PROJECTS SECTION
======================================== */

function Projects() {
  const sectionRef = useRef(null);

  const [activeProject, setActiveProject] =
    useState("semhal");

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const context = gsap.context(() => {

          // Heading entrance

          gsap.from(".work-heading-inner", {
            yPercent: 120,
            rotate: 3,
            duration: 1.3,
            stagger: 0.13,
            ease: "power4.out",

            scrollTrigger: {
              trigger: ".work-heading",
              start: "top 85%",
              once: true,
            },
          });

          // Reveal each project individually

          gsap.utils
            .toArray(".project-showcase")
            .forEach((article) => {

              const image = article.querySelector(
                ".project-image-reveal"
              );

              const info = article.querySelector(
                ".project-information"
              );

              const stage = article.querySelector(
                ".project-stage"
              );

              const number = article.querySelector(
                ".project-large-number"
              );

              gsap.from(image, {
                clipPath:
                  "inset(12% 8% 100% 8% round 12px)",

                scale: 0.94,
                duration: 1.5,
                ease: "power4.inOut",

                scrollTrigger: {
                  trigger: stage,
                  start: "top 78%",
                  once: true,
                },
              });

              gsap.from(info, {
                y: 45,
                opacity: 0,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                  trigger: info,
                  start: "top 90%",
                  once: true,
                },
              });

              gsap.to(number, {
                yPercent: -25,

                scrollTrigger: {
                  trigger: stage,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.5,
                },
              });
            });

        }, sectionRef);

        return () => context.revert();
      }
    );

    return () => media.revert();
  }, []);

  /* Track currently visible project */

  useLayoutEffect(() => {
    const context = gsap.context(() => {

      projects.forEach((project) => {
        ScrollTrigger.create({
          trigger: `#project-${project.id}`,

          start: "top 55%",
          end: "bottom 55%",

          onEnter: () =>
            setActiveProject(project.id),

          onEnterBack: () =>
            setActiveProject(project.id),
        });
      });

    }, sectionRef);

    return () => context.revert();
  }, []);

  const navigateToProject = (event, id) => {
    event.preventDefault();

    const project = document.getElementById(
      `project-${id}`
    );

    if (!project) return;

    setActiveProject(id);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    project.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      className="projects"
      id="projects"
      ref={sectionRef}
    >
      <div className="work-texture" />

      <div className="work-container">

        {/* Chapter header */}

        <div className="work-chapter">

          <div className="work-chapter-title">
            <span>04</span>

            <div>
              <span>SELECTED WORK</span>
              <span>THE PROOF</span>
            </div>
          </div>

          <div className="work-chapter-line" />

          <span className="work-chapter-note">
            BUILT WITH INTENTION.
          </span>

        </div>

        {/* Editorial heading */}

        <div className="work-heading">

          <div className="work-heading-copy">

            <div className="work-heading-mask">
              <h2 className="work-heading-inner">
                Ideas made
              </h2>
            </div>

            <div className="work-heading-mask">
              <div className="work-heading-inner work-heading-accent">
                real.
                <span>↗</span>
              </div>
            </div>

          </div>

          <div className="work-heading-description">
            <span>FROM CONCEPT TO REALITY</span>

            <p>
              A selection of projects where
              creativity, design and engineering
              come together to solve real problems.
            </p>
          </div>

        </div>

        {/* Sticky project navigation */}

        <nav
          className="work-project-navigation"
          aria-label="Selected projects"
        >
          <span className="work-navigation-label">
            INDEX / 03 PROJECTS
          </span>

          <div className="work-navigation-links">

            {projects.map((project) => (
              <a
                key={project.id}
                href={`#project-${project.id}`}
                className={`work-navigation-link ${activeProject === project.id
                    ? "work-navigation-active"
                    : ""
                  }`}
                aria-current={
                  activeProject === project.id
                    ? "location"
                    : undefined
                }
                onClick={(event) =>
                  navigateToProject(
                    event,
                    project.id
                  )
                }
              >
                <span>{project.number}</span>

                {project.id === "ahaadu"
                  ? "Aha’Adu"
                  : project.name}
              </a>
            ))}

          </div>
        </nav>

        {/* Featured projects */}

        <div className="work-project-list">
          {projects.map((project) => (
            <ProjectShowcase
              key={project.id}
              project={project}
            />
          ))}
        </div>

        {/* Additional work */}

        <div className="work-ending">

          <div>
            <span className="project-info-label">
              THE JOURNEY CONTINUES
            </span>

            <h3>Always building.</h3>

            <p>
              More experiments, ideas and projects
              live on my GitHub.
            </p>
          </div>

          <a
            href="https://github.com/bekizakk-sys"
            target="_blank"
            rel="noopener noreferrer"
            className="work-github-button"
          >
            Explore GitHub
            <span>↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Projects;
