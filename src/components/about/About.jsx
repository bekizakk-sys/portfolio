
import { useLayoutEffect, useRef } from "react";

import {
    ArrowUpRight,
    Asterisk,
    Globe,
    Code,
    Sparkles,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./About.css";

gsap.registerPlugin(ScrollTrigger);

const technologies = [
    "Imagine",
    "Design",
    "Develop",
    "Create",
    "Innovate",
    "Explore",
];

function About() {
    const sectionRef = useRef(null);
    const artworkRef = useRef(null);

    useLayoutEffect(() => {
        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const context = gsap.context(() => {
                    // Section heading reveal

                    gsap.from(".about-heading-inner", {
                        yPercent: 115,
                        rotate: 4,
                        duration: 1.3,
                        stagger: 0.12,
                        ease: "power4.out",

                        scrollTrigger: {
                            trigger: ".about-heading",
                            start: "top 85%",
                            once: true,
                        },
                    });

                    // Story text reveals

                    gsap.from(".about-story-paragraph", {
                        y: 45,
                        opacity: 0,
                        stagger: 0.18,
                        duration: 1,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: ".about-story",
                            start: "top 85%",
                            once: true,
                        },
                    });

                    // Artwork entrance

                    gsap.from(".about-artwork", {
                        scale: 0.85,
                        opacity: 0,
                        rotate: -4,
                        duration: 1.5,
                        ease: "power4.out",

                        scrollTrigger: {
                            trigger: ".about-visual",
                            start: "top 88%",
                            once: true,
                        },
                    });

                    // Decorative visual parallax

                    gsap.to(".about-art-orb", {
                        yPercent: -22,

                        scrollTrigger: {
                            trigger: ".about-visual",
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.5,
                        },
                    });

                    gsap.to(".about-floating-tag", {
                        y: -35,

                        scrollTrigger: {
                            trigger: ".about-visual",
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 2,
                        },
                    });

                    // Information reveal

                    gsap.from(".about-stat", {
                        y: 35,
                        opacity: 0,
                        stagger: 0.15,
                        duration: 0.9,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: ".about-stats",
                            start: "top 90%",
                            once: true,
                        },
                    });

                    // Animated counters

                    sectionRef.current
                        .querySelectorAll("[data-count]")
                        .forEach((element) => {
                            const counter = { value: 0 };
                            const target = Number(
                                element.dataset.count
                            );

                            gsap.to(counter, {
                                value: target,
                                duration: 1.6,
                                ease: "power3.out",

                                scrollTrigger: {
                                    trigger: element,
                                    start: "top 90%",
                                    once: true,
                                },

                                onUpdate: () => {
                                    element.textContent = String(
                                        Math.round(counter.value)
                                    ).padStart(2, "0");
                                },
                            });
                        });

                    // Chapter line

                    gsap.from(".about-chapter-line", {
                        scaleX: 0,
                        transformOrigin: "left center",
                        duration: 1.3,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: ".about-chapter",
                            start: "top 95%",
                            once: true,
                        },
                    });
                }, sectionRef);

                return () => context.revert();
            }
        );

        return () => media.revert();
    }, []);

    // Interactive artwork

    useLayoutEffect(() => {
        const artwork = artworkRef.current;

        if (!artwork) return;

        const media = window.matchMedia(
            "(pointer: fine) and (prefers-reduced-motion: no-preference)"
        );

        if (!media.matches) return;

        const moveX = gsap.quickTo(
            artwork,
            "rotationY",
            {
                duration: 0.7,
                ease: "power3.out",
            }
        );

        const moveY = gsap.quickTo(
            artwork,
            "rotationX",
            {
                duration: 0.7,
                ease: "power3.out",
            }
        );

        const handleMove = (event) => {
            const rect =
                artwork.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) /
                rect.width -
                0.5;

            const y =
                (event.clientY - rect.top) /
                rect.height -
                0.5;

            moveX(x * 14);
            moveY(y * -14);
        };

        const handleLeave = () => {
            moveX(0);
            moveY(0);
        };

        artwork.addEventListener(
            "pointermove",
            handleMove
        );

        artwork.addEventListener(
            "pointerleave",
            handleLeave
        );

        return () => {
            artwork.removeEventListener(
                "pointermove",
                handleMove
            );

            artwork.removeEventListener(
                "pointerleave",
                handleLeave
            );

            gsap.killTweensOf(artwork);

            gsap.set(artwork, {
                clearProps: "transform",
            });
        };
    }, []);

    return (
        <section
            id="about"
            className="about"
            ref={sectionRef}
        >
            <div
                className="about-texture"
                aria-hidden="true"
            />

            <div className="about-container">

                {/* Chapter introduction */}

                <div className="about-chapter">
                    <div className="about-chapter-title">
                        <span>02</span>

                        <div>
                            <span>THE HUMAN SIDE</span>
                            <span>BEHIND THE CODE</span>
                        </div>
                    </div>

                    <div className="about-chapter-line" />

                    <span className="about-chapter-note">
                        DESIGNED WITH INTENTION.
                    </span>
                </div>

                {/* Editorial typography */}

                <div className="about-heading">

                    <div className="about-heading-mask">
                        <h2 className="about-heading-inner">
                            Curiosity.
                        </h2>
                    </div>

                    <div className="about-heading-mask">
                        <div className="about-heading-inner about-heading-second">
                            Creativity.

                            <Asterisk
                                className="about-heading-star"
                                aria-hidden="true"
                            />
                        </div>
                    </div>

                    <div className="about-heading-mask">
                        <div className="about-heading-inner about-heading-accent">
                            A little code.
                        </div>
                    </div>

                    <span className="about-heading-side">
                        A DEVELOPER.
                        <br />
                        A CREATIVE THINKER.
                        <br />
                        A PROBLEM SOLVER.
                    </span>

                </div>

                {/* Main story composition */}

                <div className="about-main">

                    <div className="about-visual">

                        <div className="about-artwork">

                            <div
                                ref={artworkRef}
                                className="about-art-inner"
                            >

                                <div className="about-art-grid" />

                                <span className="about-art-index">
                                    FIG. 01 — THE CREATIVE MIND
                                </span>

                                <div className="about-art-orbit orbit-a" />
                                <div className="about-art-orbit orbit-b" />
                                <div className="about-art-orbit orbit-c" />

                                <div className="about-art-orb">

                                    <div className="about-orb-texture" />

                                    <span>
                                        bn<span>.</span>
                                    </span>

                                </div>

                                <div className="about-art-bottom">
                                    <Code size={19} />

                                    <span>
                                        ALWAYS IN DEVELOPMENT.
                                    </span>
                                </div>

                            </div>

                        </div>

                        <div className="about-floating-tag">
                            <Sparkles size={19} />

                            <div>
                                <strong>Curiosity first.</strong>
                                <span>Creativity follows.</span>
                            </div>
                        </div>

                        <span className="about-art-caption">
                            001 / AN EXPLORATION OF CREATIVITY
                        </span>

                    </div>

                    {/* Personal story */}

                    <div className="about-story">

                        <span className="about-story-label">
                            <span />
                            A LITTLE ABOUT ME
                        </span>

                        <h3 className="about-story-paragraph">
                            Hello, I'm Bereket.
                        </h3>

                        <p className="about-story-paragraph">
                            I'm an independent full-stack web
                            developer based in Ethiopia, with
                            a passion for creating digital
                            experiences that feel as good as
                            they function.
                        </p>

                        <p className="about-story-paragraph">
                            Over the past three years, I've
                            explored the world of development
                            through hands-on projects, building
                            e-commerce platforms, business
                            websites and custom web applications.
                        </p>

                        <p className="about-story-paragraph">
                            What drives me is the process of
                            turning an idea into something real.
                            I believe great development is where
                            creativity, thoughtful design and
                            technology come together.
                        </p>

                        <div className="about-location about-story-paragraph">
                            <Globe size={18} />

                            <span>
                                Based in Ethiopia.
                                Working worldwide.
                            </span>
                        </div>

                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="about-resume about-story-paragraph"
                        >
                            <span>Explore my résumé</span>

                            <span className="about-resume-icon">
                                <ArrowUpRight size={20} />
                            </span>
                        </a>

                    </div>

                </div>

                {/* Experience indicators */}

                <div className="about-stats">

                    <div className="about-stat">
                        <span className="about-stat-index">
                            01 / EXPERIENCE
                        </span>

                        <div className="about-stat-number">
                            <span data-count="3">03</span>
                            <span className="about-stat-accent">
                                +
                            </span>
                        </div>

                        <span className="about-stat-description">
                            Years of learning and building
                        </span>
                    </div>

                    <div className="about-stat">
                        <span className="about-stat-index">
                            02 / SELECTED WORK
                        </span>

                        <div className="about-stat-number">
                            <span data-count="3">03</span>
                        </div>

                        <span className="about-stat-description">
                            Featured development projects
                        </span>
                    </div>

                    <div className="about-stat">
                        <span className="about-stat-index">
                            03 / THE MINDSET
                        </span>

                        <div className="about-stat-number about-stat-infinity">
                            ∞
                        </div>

                        <span className="about-stat-description">
                            Curiosity and possibilities
                        </span>
                    </div>

                </div>

            </div>

            {/* Moving typography strip */}

            <div
                className="about-marquee"
                aria-hidden="true"
            >
                <div className="about-marquee-track">

                    {[0, 1].map((group) => (
                        <div
                            className="about-marquee-group"
                            key={group}
                        >
                            {technologies.map((word) => (
                                <div
                                    className="about-marquee-item"
                                    key={word}
                                >
                                    <span>{word}</span>
                                    <Asterisk size={33} />
                                </div>
                            ))}
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default About;
