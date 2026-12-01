
import { useLayoutEffect, useRef } from "react";

import {
    ArrowDown,
    ArrowUpRight,
    Code,
    Command,
    Layers,
    Sparkles,
} from "lucide-react";

import gsap from "gsap";

import "./Hero.css";

function Hero({ ready = true }) {
    const heroRef = useRef(null);
    const sceneRef = useRef(null);
    const glowRef = useRef(null);

    /* ========================================
       CINEMATIC ENTRANCE
    ======================================== */

    useLayoutEffect(() => {
        if (!ready) return;

        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const context = gsap.context(() => {
                    const timeline = gsap.timeline();

                    timeline

                        .fromTo(
                            ".hero-eyebrow",
                            {
                                opacity: 0,
                                y: 20,
                            },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.8,
                                ease: "power3.out",
                            }
                        )

                        .fromTo(
                            ".hero-title-inner",
                            {
                                yPercent: 120,
                                rotate: 3,
                            },
                            {
                                yPercent: 0,
                                rotate: 0,
                                duration: 1.3,
                                stagger: 0.13,
                                ease: "power4.out",
                            },
                            "-=0.5"
                        )

                        .fromTo(
                            ".hero-description",
                            {
                                opacity: 0,
                                y: 25,
                            },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.9,
                                ease: "power3.out",
                            },
                            "-=0.9"
                        )

                        .fromTo(
                            ".hero-button",
                            {
                                opacity: 0,
                                y: 20,
                            },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.8,
                                stagger: 0.12,
                                ease: "power3.out",
                                clearProps: "transform,opacity",
                            },
                            "-=0.7"
                        )

                        /* Portrait cinematic reveal */

                        .fromTo(
                            ".hero-portrait-frame",
                            {
                                clipPath:
                                    "inset(100% 0% 0% 0% round 180px 180px 24px 24px)",
                                opacity: 0,
                            },
                            {
                                clipPath:
                                    "inset(0% 0% 0% 0% round 180px 180px 24px 24px)",
                                opacity: 1,
                                duration: 1.6,
                                ease: "power4.inOut",
                            },
                            0.3
                        )

                        .fromTo(
                            ".hero-portrait-image",
                            {
                                scale: 1.22,
                            },
                            {
                                scale: 1,
                                duration: 2,
                                ease: "power3.out",
                            },
                            0.3
                        )

                        .fromTo(
                            ".hero-orbit",
                            {
                                opacity: 0,
                                scale: 0.7,
                            },
                            {
                                opacity: 1,
                                scale: 1,
                                duration: 1.5,
                                stagger: 0.1,
                                ease: "power3.out",
                            },
                            0.7
                        )

                        .fromTo(
                            ".hero-card",
                            {
                                opacity: 0,
                                y: 45,
                            },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 1.1,
                                stagger: 0.15,
                                ease: "power4.out",
                            },
                            1.1
                        )

                        .fromTo(
                            ".hero-portrait-label",
                            {
                                opacity: 0,
                                y: 15,
                            },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.8,
                                ease: "power3.out",
                            },
                            1.7
                        )

                        .fromTo(
                            ".hero-bottom",
                            {
                                opacity: 0,
                                y: 15,
                            },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.9,
                                ease: "power3.out",
                            },
                            "-=0.5"
                        );

                }, heroRef);

                return () => context.revert();
            }
        );

        return () => media.revert();
    }, [ready]);

    /* ========================================
       INTERACTIVE 3D PORTRAIT
    ======================================== */

    useLayoutEffect(() => {
        if (!ready) return;

        const hero = heroRef.current;
        const scene = sceneRef.current;
        const glow = glowRef.current;

        if (!hero || !scene || !glow) return;

        const media = gsap.matchMedia();

        media.add(
            "(pointer: fine) and (prefers-reduced-motion: no-preference)",
            () => {
                const moveX = gsap.quickTo(scene, "x", {
                    duration: 1.2,
                    ease: "power3.out",
                });

                const moveY = gsap.quickTo(scene, "y", {
                    duration: 1.2,
                    ease: "power3.out",
                });

                const rotateX = gsap.quickTo(
                    scene,
                    "rotationX",
                    {
                        duration: 1.2,
                        ease: "power3.out",
                    }
                );

                const rotateY = gsap.quickTo(
                    scene,
                    "rotationY",
                    {
                        duration: 1.2,
                        ease: "power3.out",
                    }
                );

                const glowX = gsap.quickTo(glow, "x", {
                    duration: 1.5,
                    ease: "power3.out",
                });

                const glowY = gsap.quickTo(glow, "y", {
                    duration: 1.5,
                    ease: "power3.out",
                });

                const handleMove = (event) => {
                    const rect = hero.getBoundingClientRect();

                    const x =
                        (event.clientX - rect.left) /
                        rect.width -
                        0.5;

                    const y =
                        (event.clientY - rect.top) /
                        rect.height -
                        0.5;

                    moveX(x * 45);
                    moveY(y * 30);

                    rotateX(y * -8);
                    rotateY(x * 10);

                    glowX(x * 160);
                    glowY(y * 100);
                };

                const handleLeave = () => {
                    moveX(0);
                    moveY(0);

                    rotateX(0);
                    rotateY(0);

                    glowX(0);
                    glowY(0);
                };

                hero.addEventListener(
                    "pointermove",
                    handleMove
                );

                hero.addEventListener(
                    "pointerleave",
                    handleLeave
                );

                return () => {
                    hero.removeEventListener(
                        "pointermove",
                        handleMove
                    );

                    hero.removeEventListener(
                        "pointerleave",
                        handleLeave
                    );

                    gsap.killTweensOf([scene, glow]);

                    gsap.set([scene, glow], {
                        clearProps: "transform",
                    });
                };
            }
        );

        return () => media.revert();
    }, [ready]);

    /* ========================================
       LENIS-COMPATIBLE NAVIGATION
    ======================================== */

    const scrollToSection = (event, id) => {
        if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        const section = document.getElementById(id);

        if (!section) return;

        if (
            document.documentElement.classList.contains(
                "lenis"
            )
        ) {
            return;
        }

        event.preventDefault();

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        section.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
        });
    };

    /* ========================================
       JSX
    ======================================== */

    return (
        <section
            id="home"
            className="hero"
            ref={heroRef}
        >
            {/* Background environment */}

            <div
                className="hero-background"
                aria-hidden="true"
            />

            <div
                className="hero-grid"
                aria-hidden="true"
            />

            <div
                className="hero-noise"
                aria-hidden="true"
            />

            <div
                ref={glowRef}
                className="hero-ambient-glow"
                aria-hidden="true"
            />

            {/* Main hero composition */}

            <div className="hero-container">

                <div className="hero-content">

                    {/* Availability */}

                    <div className="hero-eyebrow">

                        <span className="hero-status-dot" />

                        <span>
                            Available for collaboration
                        </span>

                        <span className="hero-eyebrow-line" />

                    </div>

                    {/* Main headline */}

                    <h1 className="hero-title">

                        <span className="hero-title-mask">

                            <span className="hero-title-inner">
                                Beyond code.
                            </span>

                        </span>

                        <span className="hero-title-mask">

                            <span className="hero-title-inner hero-title-outline">
                                Into

                                <Sparkles
                                    className="hero-title-spark"
                                    aria-hidden="true"
                                />

                            </span>

                        </span>

                        <span className="hero-title-mask">

                            <span className="hero-title-inner hero-title-accent">
                                experience.
                            </span>

                        </span>

                    </h1>

                    {/* Introduction */}

                    <div className="hero-description">

                        <div className="hero-description-line" />

                        <p>
                            I'm <strong>Bereket Nigatu</strong>,
                            an independent full-stack developer
                            exploring the intersection of design,
                            technology and creativity.
                        </p>

                    </div>

                    {/* Call-to-action buttons */}

                    <div className="hero-actions">

                        <a
                            href="#projects"
                            className="hero-button hero-button-primary"
                            onClick={(event) =>
                                scrollToSection(event, "projects")
                            }
                        >
                            <span>Explore my work</span>

                            <span className="hero-button-icon">
                                <ArrowUpRight size={19} />
                            </span>

                        </a>

                        <a
                            href="#contact"
                            className="hero-button hero-button-secondary"
                            onClick={(event) =>
                                scrollToSection(event, "contact")
                            }
                        >
                            Let's collaborate

                            <ArrowUpRight size={17} />

                        </a>

                    </div>

                </div>

                {/* ========================================
            INTERACTIVE PORTRAIT EXPERIENCE
        ======================================== */}

                <div className="hero-visual">

                    <div
                        className="hero-scene"
                        ref={sceneRef}
                    >
                        <div className="hero-scene-inner">

                            {/* Atmospheric purple lighting */}

                            <div
                                className="hero-orbit-glow"
                                aria-hidden="true"
                            />

                            <div
                                className="hero-portrait-halo"
                                aria-hidden="true"
                            />

                            {/* Orbital rings */}

                            <div
                                className="hero-orbit hero-orbit-one"
                                aria-hidden="true"
                            />

                            <div
                                className="hero-orbit hero-orbit-two"
                                aria-hidden="true"
                            />

                            <div
                                className="hero-orbit hero-orbit-three"
                                aria-hidden="true"
                            />

                            <div
                                className="hero-orbit hero-orbit-four"
                                aria-hidden="true"
                            />

                            {/* Floating orbital particles */}

                            <div
                                className="hero-orbit-point point-one"
                                aria-hidden="true"
                            />

                            <div
                                className="hero-orbit-point point-two"
                                aria-hidden="true"
                            />

                            <div
                                className="hero-orbit-point point-three"
                                aria-hidden="true"
                            />

                            {/* ========================================
                  PERSONAL PORTRAIT
              ======================================== */}

                            <div className="hero-portrait-wrapper">

                                <div className="hero-portrait-border" />

                                <div className="hero-portrait-frame">

                                    <img
                                        src="/public/images/High-Contrast Portrait in a Quarter-Zip Sweater.png"
                                        alt="Portrait of Bereket Nigatu"
                                        className="hero-portrait-image"
                                        loading="eager"
                                        fetchPriority="high"
                                        decoding="async"
                                    />

                                    <div
                                        className="hero-portrait-overlay"
                                        aria-hidden="true"
                                    />

                                    <div
                                        className="hero-portrait-grain"
                                        aria-hidden="true"
                                    />

                                </div>

                                <div className="hero-portrait-label">

                                    <span className="hero-portrait-label-dot" />

                                    <div>

                                        <strong>Bereket Nigatu</strong>

                                        <small>
                                            CREATIVE DEVELOPER
                                        </small>

                                    </div>

                                </div>

                            </div>

                            {/* Experience card */}

                            <div className="hero-card hero-card-experience">

                                <div className="hero-card-top">

                                    <span>THE JOURNEY</span>

                                    <Command size={15} />

                                </div>

                                <div className="hero-card-number">
                                    3<span>+</span>
                                </div>

                                <span className="hero-card-caption">
                                    Years of building & learning
                                </span>

                                <div
                                    className="hero-card-bars"
                                    aria-hidden="true"
                                >
                                    <span />
                                    <span />
                                    <span />
                                    <span />
                                    <span />
                                    <span />
                                    <span />
                                </div>

                            </div>

                            {/* Floating code card */}

                            <div
                                className="hero-card hero-card-code"
                                aria-hidden="true"
                            >
                                <div className="hero-code-top">

                                    <Code size={17} />

                                    <div className="hero-code-dots">

                                        <span />
                                        <span />
                                        <span />

                                    </div>

                                </div>

                                <code>

                                    <span>const</span> idea = {"{"}

                                    <br />

                                    &nbsp; design: true,

                                    <br />

                                    &nbsp; create: true

                                    <br />

                                    {"}"};

                                </code>

                            </div>

                            {/* Floating projects card */}

                            <div className="hero-card hero-card-projects">

                                <Layers size={21} />

                                <span>

                                    03

                                    <small>
                                        Featured projects
                                    </small>

                                </span>

                            </div>

                            {/* Decorative visual label */}

                            <span className="hero-visual-label">
                                HUMAN × TECHNOLOGY / 001
                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* ========================================
          BOTTOM NAVIGATION
      ======================================== */}

            <div className="hero-bottom">

                <div className="hero-bottom-index">

                    <span>01</span>

                    <div>

                        <p>THE INTRODUCTION</p>

                        <p>INDEPENDENT DEVELOPER</p>

                    </div>

                </div>

                <a
                    href="#about"
                    className="hero-scroll"
                    onClick={(event) =>
                        scrollToSection(event, "about")
                    }
                >

                    <span>Scroll to discover</span>

                    <span className="hero-scroll-circle">

                        <ArrowDown size={17} />

                    </span>

                </a>

                <div className="hero-bottom-location">

                    <span>BASED IN ETHIOPIA</span>

                    <span>AVAILABLE WORLDWIDE</span>

                </div>

            </div>

        </section>
    );
}

export default Hero;
