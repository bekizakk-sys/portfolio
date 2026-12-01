
import {
    useLayoutEffect,
    useRef,
    useState,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import services from "../../data/services";

import "./Services.css";

gsap.registerPlugin(ScrollTrigger);

/* =========================================
   LENIS-COMPATIBLE NAVIGATION
========================================= */

function scrollToSection(event, id) {
    const section = document.getElementById(id);

    if (!section) {
        event.preventDefault();
        return;
    }

    if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return;
    }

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
}

/* =========================================
   CREATIVE SERVICE ILLUSTRATIONS
========================================= */

function ServiceArtwork({ service }) {
    return (
        <div
            className={`service-art service-art-${service.id}`}
            style={{
                "--art-color": service.color,
            }}
            aria-hidden="true"
        >
            <div className="service-art-texture" />

            <div className="service-art-glow" />

            <div className="service-art-top">
                <span>BN. CREATIVE STUDIO</span>

                <span>FIG. {service.number}</span>
            </div>

            <div className="service-art-scene">

                {/* =========================================
              WEBSITE ILLUSTRATION
          ========================================= */}

                {service.id === "websites" && (
                    <>
                        <div className="art-browser">

                            <div className="art-browser-top">
                                <i />
                                <i />
                                <i />
                            </div>

                            <div className="art-browser-content">

                                <div className="art-browser-heading">
                                    Imagine.
                                    <br />
                                    Create.
                                </div>

                                <div className="art-browser-lines">
                                    <span />
                                    <span />
                                    <span />
                                </div>

                                <div className="art-browser-button">
                                    Explore ↗
                                </div>

                            </div>

                        </div>

                        <div className="art-mobile">
                            <div />

                            <strong>bn.</strong>

                            <span />
                            <span />
                        </div>
                    </>
                )}

                {/* =========================================
              E-COMMERCE ILLUSTRATION
          ========================================= */}

                {service.id === "ecommerce" && (
                    <div className="art-shop">

                        {["01", "02", "03"].map(
                            (number, index) => (
                                <div
                                    className="art-product"
                                    key={number}
                                    style={{
                                        "--product-index": index,
                                    }}
                                >
                                    <div className="art-product-image">
                                        <div className="art-product-object" />
                                    </div>

                                    <div className="art-product-info">
                                        <span>PRODUCT {number}</span>
                                        <span>+</span>
                                    </div>

                                </div>
                            )
                        )}

                    </div>
                )}

                {/* =========================================
              APPLICATION ILLUSTRATION
          ========================================= */}

                {service.id === "applications" && (
                    <div className="art-dashboard">

                        <div className="art-dashboard-sidebar">

                            <strong>bn.</strong>

                            <span />
                            <span />
                            <span />
                            <span />

                        </div>

                        <div className="art-dashboard-main">

                            <span>OVERVIEW</span>

                            <div className="art-dashboard-widgets">
                                <div>01</div>
                                <div>02</div>
                            </div>

                            <div className="art-dashboard-chart">

                                {[35, 60, 45, 80, 65, 95, 75].map(
                                    (height, index) => (
                                        <span
                                            key={index}
                                            style={{
                                                "--bar-height": `${height}%`,
                                                "--bar-index": index,
                                            }}
                                        />
                                    )
                                )}

                            </div>

                        </div>

                    </div>
                )}

                {/* =========================================
              REDESIGN ILLUSTRATION
          ========================================= */}

                {service.id === "redesign" && (
                    <div className="art-redesign">

                        <div className="art-before">
                            <span>BEFORE</span>

                            <div />
                            <div />
                            <div />
                        </div>

                        <span className="art-redesign-arrow">
                            →
                        </span>

                        <div className="art-after">
                            <span>AFTER</span>

                            <strong>New.</strong>

                            <div />
                            <div />
                        </div>

                    </div>
                )}

                {/* =========================================
              BACKEND ILLUSTRATION
          ========================================= */}

                {service.id === "backend" && (
                    <div className="art-network">

                        <svg
                            viewBox="0 0 300 200"
                            className="art-network-lines"
                        >
                            <path
                                d="M150 100 L45 35
                     M150 100 L255 35
                     M150 100 L45 165
                     M150 100 L255 165"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeDasharray="5 5"
                            />
                        </svg>

                        <div className="art-network-core">
                            API
                        </div>

                        <span className="art-network-node node-a">
                            UI
                        </span>

                        <span className="art-network-node node-b">
                            DB
                        </span>

                        <span className="art-network-node node-c">
                            AUTH
                        </span>

                        <span className="art-network-node node-d">
                            MAIL
                        </span>

                    </div>
                )}

                {/* =========================================
              OPTIMIZATION ILLUSTRATION
          ========================================= */}

                {service.id === "maintenance" && (
                    <div className="art-performance">

                        <svg viewBox="0 0 200 140">

                            <path
                                d="M25 115 A75 75 0 0 1 175 115"
                                fill="none"
                                stroke="#ffffff30"
                                strokeWidth="12"
                                strokeLinecap="round"
                            />

                            <path
                                d="M25 115 A75 75 0 0 1 175 115"
                                fill="none"
                                stroke="#e8dcc4"
                                strokeWidth="12"
                                strokeLinecap="round"
                                pathLength="100"
                                strokeDasharray="78 100"
                                className="art-meter-progress"
                            />

                            <path
                                d="M100 115 L148 59"
                                stroke="#ffffff"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />

                            <circle
                                cx="100"
                                cy="115"
                                r="7"
                                fill="#ffffff"
                            />

                        </svg>

                        <strong>Optimize.</strong>

                    </div>
                )}

            </div>

            <div className="service-art-bottom">

                <span>{service.category}</span>

                <span>✳</span>

            </div>

        </div>
    );
}

/* =========================================
   SERVICE ACCORDION ITEM
========================================= */

function ServiceItem({
    service,
    isOpen,
    onToggle,
}) {
    const contentRef = useRef(null);

    /* Accordion content animation */

    useLayoutEffect(() => {
        if (!isOpen || !contentRef.current) return;

        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const context = gsap.context(() => {
                    gsap.fromTo(
                        ".service-content-reveal",
                        {
                            opacity: 0,
                            y: 18,
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.65,
                            stagger: 0.08,
                            ease: "power3.out",
                            delay: 0.1,
                            clearProps: "transform,opacity",
                        }
                    );
                }, contentRef);

                return () => context.revert();
            }
        );

        return () => media.revert();
    }, [isOpen]);

    return (
        <div
            className={`service-item ${isOpen ? "service-item-open" : ""
                }`}
        >
            {/* Accordion header */}

            <h3 className="service-item-heading">

                <button
                    type="button"
                    id={`service-button-${service.id}`}
                    className="service-toggle"
                    aria-expanded={isOpen}
                    aria-controls={`service-panel-${service.id}`}
                    onClick={onToggle}
                >
                    <span className="service-number">
                        {service.number}
                    </span>

                    <span className="service-name">
                        {service.title}
                    </span>

                    <span className="service-category">
                        {service.category}
                    </span>

                    <span
                        className="service-toggle-icon"
                        aria-hidden="true"
                    >
                        <span />
                        <span />
                    </span>

                </button>

            </h3>

            {/* Accordion panel */}

            <div
                id={`service-panel-${service.id}`}
                className="service-panel"
                role="region"
                aria-labelledby={`service-button-${service.id}`}
                aria-hidden={!isOpen}
                inert={!isOpen}
                onTransitionEnd={(event) => {
                    if (
                        event.target === event.currentTarget &&
                        event.propertyName === "grid-template-rows"
                    ) {
                        ScrollTrigger.refresh();
                    }
                }}
            >
                <div className="service-panel-inner">

                    <div
                        className="service-content"
                        ref={contentRef}
                    >
                        <div className="service-content-copy">

                            {/* Description */}

                            <p className="service-description service-content-reveal">
                                {service.description}
                            </p>

                            {/* Service deliverables */}

                            <div className="service-content-reveal">

                                <span className="service-small-label">
                                    WHAT I CAN DELIVER
                                </span>

                                <ul className="service-features">

                                    {service.features.map(
                                        (feature) => (
                                            <li key={feature}>

                                                <span aria-hidden="true">
                                                    ↗
                                                </span>

                                                {feature}

                                            </li>
                                        )
                                    )}

                                </ul>

                            </div>

                            {/* Target audience */}

                            <div className="service-ideal service-content-reveal">

                                <span className="service-small-label">
                                    IDEAL FOR
                                </span>

                                <p>{service.idealFor}</p>

                            </div>

                            {/* Project inquiry button */}

                            <a
                                href="#project-inquiry"
                                className="service-inquiry service-content-reveal"
                                onClick={(event) =>
                                    scrollToSection(
                                        event,
                                        "project-inquiry"
                                    )
                                }
                            >
                                Discuss your project

                                <span>↗</span>
                            </a>

                        </div>

                        {/* Service visual */}

                        <div className="service-visual service-content-reveal">

                            <ServiceArtwork
                                service={service}
                            />

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

/* =========================================
   MAIN SERVICES COMPONENT
========================================= */

function Services() {
    const sectionRef = useRef(null);
    const glowRef = useRef(null);

    const [openService, setOpenService] =
        useState("websites");

    /* =========================================
       SCROLL ENTRANCE ANIMATIONS
    ========================================= */

    useLayoutEffect(() => {
        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const context = gsap.context(() => {

                    /* Section heading */

                    gsap.from(".services-heading-inner", {
                        yPercent: 120,
                        rotate: 3,
                        duration: 1.3,
                        stagger: 0.13,
                        ease: "power4.out",

                        scrollTrigger: {
                            trigger: ".services-heading",
                            start: "top 85%",
                            once: true,
                        },
                    });

                    /* Chapter line */

                    gsap.from(".services-chapter-line", {
                        scaleX: 0,
                        transformOrigin: "left center",
                        duration: 1.2,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: ".services-chapter",
                            start: "top 95%",
                            once: true,
                        },
                    });

                    /* Service items */

                    gsap.utils
                        .toArray(".service-item")
                        .forEach((item) => {
                            gsap.from(item, {
                                opacity: 0,
                                y: 30,
                                duration: 0.85,
                                ease: "power3.out",

                                scrollTrigger: {
                                    trigger: item,
                                    start: "top 96%",
                                    once: true,
                                },
                            });
                        });

                    /* Final invitation */

                    gsap.from(".services-ending", {
                        opacity: 0,
                        y: 40,
                        duration: 1.1,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: ".services-ending",
                            start: "top 90%",
                            once: true,
                        },
                    });

                }, sectionRef);

                return () => context.revert();
            }
        );

        return () => media.revert();
    }, []);

    /* =========================================
       REFRESH SCROLL TRIGGERS
    ========================================= */

    useLayoutEffect(() => {
        const frame = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });

        return () => cancelAnimationFrame(frame);
    }, [openService]);

    /* =========================================
       MOUSE-RESPONSIVE ATMOSPHERIC GLOW
    ========================================= */

    useLayoutEffect(() => {
        const section = sectionRef.current;
        const glow = glowRef.current;

        if (!section || !glow) return;

        const media = gsap.matchMedia();

        media.add(
            "(pointer: fine) and (prefers-reduced-motion: no-preference)",
            () => {
                const moveX = gsap.quickTo(glow, "x", {
                    duration: 1.5,
                    ease: "power3.out",
                });

                const moveY = gsap.quickTo(glow, "y", {
                    duration: 1.5,
                    ease: "power3.out",
                });

                const handleMove = (event) => {
                    const rect =
                        section.getBoundingClientRect();

                    const x =
                        (event.clientX - rect.left) /
                        rect.width -
                        0.5;

                    const y =
                        (event.clientY - rect.top) /
                        rect.height -
                        0.5;

                    moveX(x * 250);
                    moveY(y * 250);
                };

                const handleLeave = () => {
                    moveX(0);
                    moveY(0);
                };

                section.addEventListener(
                    "pointermove",
                    handleMove
                );

                section.addEventListener(
                    "pointerleave",
                    handleLeave
                );

                return () => {
                    section.removeEventListener(
                        "pointermove",
                        handleMove
                    );

                    section.removeEventListener(
                        "pointerleave",
                        handleLeave
                    );

                    gsap.killTweensOf(glow);

                    gsap.set(glow, {
                        clearProps: "transform",
                    });
                };
            }
        );

        return () => media.revert();
    }, []);

    /* =========================================
       JSX
    ========================================= */

    return (
        <section
            id="services"
            className="services"
            ref={sectionRef}
        >
            {/* Atmospheric background */}

            <div
                className="services-texture"
                aria-hidden="true"
            />

            <div
                className="services-glow"
                ref={glowRef}
                aria-hidden="true"
            />

            <div className="services-container">

                {/* Chapter header */}

                <div className="services-chapter">

                    <div className="services-chapter-title">

                        <span>05</span>

                        <div>
                            <span>WHAT I DO</span>

                            <span>BUILT FOR YOU</span>
                        </div>

                    </div>

                    <div className="services-chapter-line" />

                    <span className="services-chapter-note">
                        IDEAS INTO SOLUTIONS.
                    </span>

                </div>

                {/* Main typography */}

                <div className="services-heading">

                    <div className="services-heading-copy">

                        <div className="services-heading-mask">

                            <h2 className="services-heading-inner">
                                Let's build
                            </h2>

                        </div>

                        <div className="services-heading-mask">

                            <div className="services-heading-inner services-heading-accent">
                                something.
                            </div>

                        </div>

                    </div>

                    <div className="services-heading-description">

                        <span>
                            YOUR VISION. MY CRAFT.
                        </span>

                        <p>
                            From a simple idea to a complete
                            digital product, I help businesses
                            and individuals bring their vision
                            to life through creative development.
                        </p>

                    </div>

                </div>

                {/* Interactive services accordion */}

                <div className="services-list">

                    {services.map((service) => (
                        <ServiceItem
                            key={service.id}
                            service={service}
                            isOpen={openService === service.id}
                            onToggle={() =>
                                setOpenService((previous) =>
                                    previous === service.id
                                        ? null
                                        : service.id
                                )
                            }
                        />
                    ))}

                </div>

                {/* Final invitation */}

                <div className="services-ending">

                    <div>

                        <span className="service-small-label">
                            SOMETHING ELSE IN MIND?
                        </span>

                        <h3>
                            Good ideas start with a conversation.
                        </h3>

                        <p>
                            Every project is different.
                            Let's find the right solution for yours.
                        </p>

                    </div>

                    <a
                        href="#contact"
                        className="services-ending-button"
                        onClick={(event) =>
                            scrollToSection(event, "contact")
                        }
                    >
                        Let's talk

                        <span>↗</span>
                    </a>

                </div>

            </div>

        </section>
    );
}

export default Services;
