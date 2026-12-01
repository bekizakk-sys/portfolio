import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Footer.css";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Selected work", id: "projects" },
    { name: "Services", id: "services" },
    { name: "Contact", id: "contact" },
];

function Footer() {
    const footerRef = useRef(null);

    const year = new Date().getFullYear();

    /* ========================================
       FOOTER ANIMATION
    ======================================== */

    useLayoutEffect(() => {
        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const context = gsap.context(() => {
                    gsap.from(".footer-reveal", {
                        opacity: 0,
                        y: 25,
                        duration: 0.9,
                        stagger: 0.12,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: footerRef.current,
                            start: "top 95%",
                            once: true,
                        },
                    });
                }, footerRef);

                return () => context.revert();
            }
        );

        return () => media.revert();
    }, []);

    /* ========================================
       LENIS-COMPATIBLE NAVIGATION
    ======================================== */

    const navigateTo = (event, id) => {
        const element = document.getElementById(id);

        if (!element) {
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

        // Allow Lenis to handle smooth scrolling.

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

        element.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
        });
    };

    /* ========================================
       JSX
    ======================================== */

    return (
        <footer
            className="footer"
            ref={footerRef}
        >
            <div
                className="footer-texture"
                aria-hidden="true"
            />

            <div className="footer-container">

                {/* Footer top */}

                <div className="footer-top">

                    {/* Brand identity */}

                    <div className="footer-identity footer-reveal">

                        <a
                            href="#home"
                            className="footer-logo"
                            onClick={(event) =>
                                navigateTo(event, "home")
                            }
                            aria-label="Bereket Nigatu home"
                        >
                            bn<span>.</span>
                        </a>

                        <p>
                            Independent creative developer.
                            <br />
                            Building meaningful digital experiences.
                        </p>

                        <div className="footer-status">
                            <span />
                            AVAILABLE FOR COLLABORATION
                        </div>

                    </div>

                    {/* Website navigation */}

                    <div className="footer-navigation footer-reveal">

                        <span className="footer-small-label">
                            EXPLORE
                        </span>

                        <nav aria-label="Footer navigation">

                            {footerLinks.map((link) => (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    onClick={(event) =>
                                        navigateTo(event, link.id)
                                    }
                                >
                                    {link.name}
                                    <span>↗</span>
                                </a>
                            ))}

                        </nav>

                    </div>

                    {/* Social links */}

                    <div className="footer-socials footer-reveal">

                        <span className="footer-small-label">
                            ELSEWHERE
                        </span>

                        <a
                            href="https://github.com/bekizakk-sys"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub
                            <span>↗</span>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/bereket-nigatu-361a3a452/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LinkedIn
                            <span>↗</span>
                        </a>

                        <a href="mailto:bekizakk@gmail.com">
                            Email
                            <span>↗</span>
                        </a>

                    </div>

                    {/* Back to top */}

                    <div className="footer-top-action footer-reveal">

                        <a
                            href="#home"
                            className="footer-back-top"
                            onClick={(event) =>
                                navigateTo(event, "home")
                            }
                            aria-label="Back to top"
                        >
                            <span aria-hidden="true">↑</span>
                        </a>

                        <span className="footer-small-label">
                            BACK TO TOP
                        </span>

                    </div>

                </div>

                {/* Footer bottom */}

                <div className="footer-bottom">

                    <span>
                        © {year} BEREKET NIGATU.
                        ALL RIGHTS RESERVED.
                    </span>

                    <span className="footer-made-with">
                        DESIGNED & DEVELOPED WITH CURIOSITY
                        <span aria-hidden="true">✳</span>
                    </span>

                    <span>
                        PORTFOLIO / V1.0
                    </span>

                </div>

            </div>
        </footer>
    );
}

export default Footer;