
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./Preloader.css";

function Preloader({ onComplete }) {
    const loaderRef = useRef(null);
    const counterRef = useRef(null);
    const timelineRef = useRef(null);

    useLayoutEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
            onComplete();
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const progress = { value: 0 };

        const context = gsap.context(() => {
            const timeline = gsap.timeline({
                onComplete: onComplete,
            });

            timelineRef.current = timeline;

            timeline
                .fromTo(
                    ".loader-eyebrow",
                    { opacity: 0, y: 15 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    }
                )

                .fromTo(
                    ".loader-letter",
                    {
                        yPercent: 120,
                        rotate: 8,
                    },
                    {
                        yPercent: 0,
                        rotate: 0,
                        duration: 0.95,
                        stagger: 0.035,
                        ease: "power4.out",
                    },
                    "-=0.3"
                )

                .fromTo(
                    ".loader-bottom",
                    { opacity: 0, y: 10 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                    },
                    "-=0.8"
                )

                .to(
                    progress,
                    {
                        value: 100,
                        duration: 1.5,
                        ease: "power2.inOut",
                        onUpdate: () => {
                            if (counterRef.current) {
                                counterRef.current.textContent =
                                    String(
                                        Math.round(progress.value)
                                    ).padStart(2, "0") + "%";
                            }
                        },
                    },
                    "-=0.8"
                )

                .to(
                    ".loader-progress-fill",
                    {
                        scaleX: 1,
                        duration: 1.5,
                        ease: "power2.inOut",
                    },
                    "<"
                )

                .to(".loader-content", {
                    y: -30,
                    opacity: 0,
                    duration: 0.45,
                    ease: "power3.in",
                })

                .to(loaderRef.current, {
                    clipPath: "inset(0% 0% 100% 0%)",
                    duration: 0.9,
                    ease: "power4.inOut",
                });
        }, loaderRef);

        return () => {
            context.revert();
            timelineRef.current = null;
            document.body.style.overflow = previousOverflow;
        };
    }, [onComplete]);

    const renderLetters = (word) =>
        word.split("").map((letter, index) => (
            <span
                className="loader-letter-mask"
                key={index}
            >
                <span className="loader-letter">
                    {letter}
                </span>
            </span>
        ));

    const skipIntro = () => {
        timelineRef.current?.kill();
        onComplete();
    };

    return (
        <div
            ref={loaderRef}
            className="preloader"
            aria-label="Introduction"
        >
            <div className="loader-texture" />
            <div className="loader-glow" />

            <div className="loader-top">
                <span>BN® — DIGITAL PORTFOLIO</span>

                <button
                    className="loader-skip"
                    onClick={skipIntro}
                >
                    Skip intro ↗
                </button>
            </div>

            <div className="loader-content">
                <p className="loader-eyebrow">
                    Design. Develop. Create.
                </p>

                <h1
                    className="loader-name"
                    aria-label="Bereket Nigatu"
                >
                    <span className="loader-name-line" aria-hidden="true">
                        {renderLetters("BEREKET")}
                    </span>

                    <span
                        className="loader-name-line loader-outline"
                        aria-hidden="true"
                    >
                        {renderLetters("NIGATU.")}
                    </span>
                </h1>

                <div className="loader-progress">
                    <div className="loader-progress-fill" />
                </div>

                <p className="loader-caption">
                    Creating digital experiences
                </p>
            </div>

            <div className="loader-bottom">
                <div className="loader-chapter">
                    <span>01 / INTRODUCTION</span>
                    <span>THE EXPERIENCE BEGINS</span>
                </div>

                <span
                    className="loader-counter"
                    ref={counterRef}
                    aria-hidden="true"
                >
                    00%
                </span>
            </div>
        </div>
    );
}

export default Preloader;
