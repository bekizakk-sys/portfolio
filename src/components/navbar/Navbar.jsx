import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from "react";

import {
    ArrowUpRight,
    Menu,
    X,
} from "lucide-react";

import gsap from "gsap";
import "./Navbar.css";

/* ========================================
   NAVIGATION LINKS
======================================== */

const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Work", id: "projects" },
    { name: "Services", id: "services" },
];

/* ========================================
   CUSTOM BRAND ICONS
======================================== */

function GithubIcon({ size = 21 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.09c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
        </svg>
    );
}

function LinkedinIcon({ size = 21 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3v10ZM6.5 7.75a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V19h-3V9h2.88v1.37h.04a3.15 3.15 0 0 1 2.84-1.56C18.29 8.81 19 10.81 19 13.4V19Z" />
        </svg>
    );
}

/* ========================================
   MAIN NAVBAR COMPONENT
======================================== */

function Navbar({ ready = true }) {
    const navbarRef = useRef(null);
    const menuRef = useRef(null);
    const contactRef = useRef(null);
    const toggleRef = useRef(null);

    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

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
                    gsap.fromTo(
                        ".nav-reveal",
                        {
                            opacity: 0,
                            y: -25,
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 1,
                            stagger: 0.12,
                            ease: "power3.out",
                            clearProps: "transform,opacity",
                        }
                    );
                }, navbarRef);

                return () => context.revert();
            }
        );

        return () => media.revert();
    }, [ready]);

    /* ========================================
       SCROLL-AWARE NAVIGATION
    ======================================== */

    useEffect(() => {
        if (!ready) return;

        let previousScroll = window.scrollY;
        let frame = null;

        const sectionIds = [
            "home",
            "about",
            "skills",
            "projects",
            "services",
            "contact",
        ];

        const updateNavigation = () => {
            const currentScroll = window.scrollY;
            const difference = currentScroll - previousScroll;

            setScrolled(currentScroll > 40);

            if (currentScroll <= 150 || menuOpen) {
                setHidden(false);
            } else if (difference > 4) {
                setHidden(true);
            } else if (difference < -4) {
                setHidden(false);
            }

            previousScroll = currentScroll;

            const sections = sectionIds
                .map((id) => document.getElementById(id))
                .filter(Boolean);

            const currentSection = [...sections]
                .reverse()
                .find(
                    (section) =>
                        section.getBoundingClientRect().top <= 160
                );

            if (currentSection) {
                setActive(currentSection.id);
            }

            frame = null;
        };

        const handleScroll = () => {
            if (frame === null) {
                frame = requestAnimationFrame(updateNavigation);
            }
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        window.addEventListener("resize", handleScroll);

        updateNavigation();

        return () => {
            window.removeEventListener(
                "scroll",
                handleScroll
            );

            window.removeEventListener(
                "resize",
                handleScroll
            );

            if (frame !== null) {
                cancelAnimationFrame(frame);
            }
        };
    }, [menuOpen, ready]);

    /* ========================================
       MOBILE MENU ANIMATION
    ======================================== */

    useLayoutEffect(() => {
        if (!menuOpen || !menuRef.current) return;

        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const context = gsap.context(() => {
                    const timeline = gsap.timeline();

                    timeline
                        .fromTo(
                            menuRef.current,
                            {
                                clipPath: "inset(0% 0% 100% 0%)",
                            },
                            {
                                clipPath: "inset(0% 0% 0% 0%)",
                                duration: 0.65,
                                ease: "power4.inOut",
                            }
                        )

                        .fromTo(
                            ".mobile-menu-label",
                            {
                                opacity: 0,
                                y: 15,
                            },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.5,
                                ease: "power3.out",
                            },
                            "-=0.3"
                        )

                        .fromTo(
                            ".mobile-link-text",
                            {
                                yPercent: 115,
                            },
                            {
                                yPercent: 0,
                                duration: 0.8,
                                stagger: 0.08,
                                ease: "power4.out",
                            },
                            "-=0.4"
                        )

                        .fromTo(
                            ".mobile-menu-footer",
                            {
                                opacity: 0,
                                y: 20,
                            },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.6,
                                ease: "power3.out",
                            },
                            "-=0.5"
                        );
                }, menuRef);

                return () => context.revert();
            }
        );

        return () => media.revert();
    }, [menuOpen]);

    /* ========================================
       MOBILE MENU SCROLL LOCK
    ======================================== */

    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow =
            document.body.style.overflow;

        const main = document.querySelector(
            "main.portfolio"
        );

        const footer = document.querySelector("footer");

        const previousMainInert = main?.inert;
        const previousFooterInert = footer?.inert;

        document.body.style.overflow = "hidden";

        if (main) main.inert = true;
        if (footer) footer.inert = true;

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                toggleRef.current?.focus();
            }
        };

        const handleResize = () => {
            if (window.innerWidth > 850) {
                setMenuOpen(false);
            }
        };

        window.addEventListener(
            "keydown",
            handleEscape
        );

        window.addEventListener(
            "resize",
            handleResize
        );

        return () => {
            document.body.style.overflow =
                previousOverflow;

            if (main) {
                main.inert = previousMainInert;
            }

            if (footer) {
                footer.inert = previousFooterInert;
            }

            window.removeEventListener(
                "keydown",
                handleEscape
            );

            window.removeEventListener(
                "resize",
                handleResize
            );
        };
    }, [menuOpen]);

    /* ========================================
       NAVIGATION HANDLER
       Compatible with Lenis anchor scrolling
    ======================================== */

    const navigateTo = (event, id) => {
        const section = document.getElementById(id);

        if (!section) {
            event.preventDefault();
            return;
        }

        setActive(id);
        setMenuOpen(false);
        setHidden(false);

        // Allow the global Lenis handler
        // to manage anchor scrolling.

        if (
            document.documentElement.classList.contains(
                "lenis"
            )
        ) {
            return;
        }

        // Native scrolling fallback.

        event.preventDefault();

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        requestAnimationFrame(() => {
            section.scrollIntoView({
                behavior: reducedMotion
                    ? "auto"
                    : "smooth",
                block: "start",
            });
        });
    };

    /* ========================================
       MAGNETIC CONTACT BUTTON
    ======================================== */

    const handleMagnet = (event) => {
        if (
            !window.matchMedia(
                "(pointer: fine) and (prefers-reduced-motion: no-preference)"
            ).matches
        ) {
            return;
        }

        const button = contactRef.current;

        if (!button) return;

        const rect =
            event.currentTarget.getBoundingClientRect();

        const x =
            event.clientX - rect.left - rect.width / 2;

        const y =
            event.clientY - rect.top - rect.height / 2;

        gsap.to(button, {
            x: x * 0.2,
            y: y * 0.25,
            duration: 0.35,
            overwrite: "auto",
            ease: "power3.out",
        });
    };

    const resetMagnet = () => {
        if (!contactRef.current) return;

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        gsap.to(contactRef.current, {
            x: 0,
            y: 0,
            duration: 0.7,
            overwrite: "auto",
            ease: "elastic.out(1, 0.4)",
        });
    };

    useEffect(() => {
        const contact = contactRef.current;

        return () => {
            if (contact) {
                gsap.killTweensOf(contact);
            }
        };
    }, []);

    /* ========================================
       MOBILE NAVIGATION LINKS
    ======================================== */

    const mobileLinks = [
        { name: "Home", id: "home" },
        { name: "About", id: "about" },
        { name: "Skills", id: "skills" },
        { name: "Work", id: "projects" },
        { name: "Services", id: "services" },
        { name: "Contact", id: "contact" },
    ];

    /* ========================================
       JSX
    ======================================== */

    return (
        <>
            <header
                ref={navbarRef}
                className={`
            navbar
            ${scrolled ? "navbar-scrolled" : ""}
            ${hidden ? "navbar-hidden" : ""}
            ${menuOpen ? "navbar-menu-open" : ""}
            ${!ready ? "navbar-waiting" : ""}
          `}
            >
                <div className="navbar-inner">

                    {/* Brand identity */}

                    <a
                        href="#home"
                        className="nav-brand nav-reveal"
                        onClick={(event) =>
                            navigateTo(event, "home")
                        }
                        aria-label="Bereket Nigatu home"
                    >
                        bn<span>.</span>
                    </a>

                    {/* Desktop navigation */}

                    <nav
                        className="nav-pill"
                        aria-label="Main navigation"
                    >
                        {navLinks.map((link) => {
                            const isActive =
                                active === link.id ||
                                (
                                    active === "skills" &&
                                    link.id === "about"
                                );

                            return (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    className={`
                      nav-link nav-reveal
                      ${isActive ? "active" : ""}
                    `}
                                    aria-current={
                                        isActive
                                            ? "location"
                                            : undefined
                                    }
                                    onClick={(event) =>
                                        navigateTo(event, link.id)
                                    }
                                >
                                    <span>{link.name}</span>
                                </a>
                            );
                        })}
                    </nav>

                    {/* Magnetic contact button */}

                    <div
                        className="nav-action nav-reveal"
                        onPointerMove={handleMagnet}
                        onPointerLeave={resetMagnet}
                    >
                        <a
                            ref={contactRef}
                            href="#contact"
                            className="nav-contact"
                            onClick={(event) =>
                                navigateTo(event, "contact")
                            }
                            aria-current={
                                active === "contact"
                                    ? "location"
                                    : undefined
                            }
                        >
                            <span>Let's talk</span>

                            <span className="nav-contact-icon">
                                <ArrowUpRight size={16} />
                            </span>
                        </a>
                    </div>

                    {/* Mobile menu toggle */}

                    <button
                        ref={toggleRef}
                        type="button"
                        className="nav-toggle nav-reveal"
                        onClick={() => {
                            setMenuOpen((previous) => !previous);
                            setHidden(false);
                        }}
                        aria-label={
                            menuOpen
                                ? "Close menu"
                                : "Open menu"
                        }
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {menuOpen ? (
                            <X size={23} />
                        ) : (
                            <Menu size={23} />
                        )}
                    </button>

                </div>
            </header>

            {/* ========================================
            FULL-SCREEN MOBILE NAVIGATION
        ======================================== */}

            {menuOpen && (
                <div
                    ref={menuRef}
                    id="mobile-navigation"
                    className="mobile-menu"
                    data-lenis-prevent
                >
                    <div
                        className="mobile-menu-texture"
                        aria-hidden="true"
                    />

                    <div className="mobile-menu-inner">

                        <span className="mobile-menu-label">
                            EXPLORE THE EXPERIENCE
                        </span>

                        <nav aria-label="Mobile navigation">

                            {mobileLinks.map((link, index) => (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    className="mobile-menu-link"
                                    aria-current={
                                        active === link.id
                                            ? "location"
                                            : undefined
                                    }
                                    onClick={(event) =>
                                        navigateTo(event, link.id)
                                    }
                                >
                                    <span className="mobile-link-index">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span className="mobile-link-mask">
                                        <span
                                            className="mobile-link-text"
                                            style={{
                                                color:
                                                    active === link.id
                                                        ? "var(--purple-light)"
                                                        : undefined,
                                            }}
                                        >
                                            {link.name}
                                        </span>
                                    </span>

                                    <ArrowUpRight
                                        className="mobile-link-arrow"
                                        size={28}
                                        aria-hidden="true"
                                    />
                                </a>
                            ))}

                        </nav>

                        {/* Mobile social links */}

                        <div className="mobile-menu-footer">

                            <a href="mailto:bekizakk@gmail.com">
                                bekizakk@gmail.com
                            </a>

                            <div className="mobile-socials">

                                <a
                                    href="https://github.com/bekizakk-sys"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                >
                                    <GithubIcon size={21} />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/bereket-nigatu-361a3a452/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                >
                                    <LinkedinIcon size={21} />
                                </a>

                            </div>

                        </div>

                    </div>
                </div>
            )}
        </>
    );
}

export default Navbar;