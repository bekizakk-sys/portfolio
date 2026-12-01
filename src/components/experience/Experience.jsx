import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Experience.css";

gsap.registerPlugin(ScrollTrigger);

function Experience({ ready = true }) {
    const cursorRef = useRef(null);
    const dotRef = useRef(null);
    const progressRef = useRef(null);
    const percentageRef = useRef(null);

    /* ========================================
       SCROLL PROGRESS INDICATOR
    ======================================== */

    useLayoutEffect(() => {
        if (!ready) return;

        const progress = progressRef.current;
        const percentage = percentageRef.current;

        const updateProgress = () => {
            const scrollTop = window.scrollY;

            const scrollHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const value =
                scrollHeight > 0
                    ? Math.min(1, Math.max(0, scrollTop / scrollHeight))
                    : 0;

            if (progress) {
                progress.style.transform = `scaleX(${value})`;
            }

            if (percentage) {
                percentage.textContent =
                    String(Math.round(value * 100)).padStart(2, "0") +
                    "%";
            }
        };

        window.addEventListener("scroll", updateProgress, {
            passive: true,
        });

        window.addEventListener("resize", updateProgress);

        const observer = new ResizeObserver(updateProgress);

        observer.observe(document.body);

        updateProgress();

        return () => {
            observer.disconnect();

            window.removeEventListener(
                "scroll",
                updateProgress
            );

            window.removeEventListener(
                "resize",
                updateProgress
            );
        };
    }, [ready]);

    /* ========================================
       CUSTOM MAGNETIC CURSOR
    ======================================== */

    useLayoutEffect(() => {
        if (!ready) return;

        const cursor = cursorRef.current;
        const dot = dotRef.current;

        if (!cursor || !dot) return;

        const media = gsap.matchMedia();

        media.add(
            "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)",
            () => {
                gsap.set([cursor, dot], {
                    xPercent: -50,
                    yPercent: -50,
                });

                const moveCursorX = gsap.quickTo(cursor, "x", {
                    duration: 0.45,
                    ease: "power3.out",
                });

                const moveCursorY = gsap.quickTo(cursor, "y", {
                    duration: 0.45,
                    ease: "power3.out",
                });

                const moveDotX = gsap.quickTo(dot, "x", {
                    duration: 0.12,
                    ease: "power3.out",
                });

                const moveDotY = gsap.quickTo(dot, "y", {
                    duration: 0.12,
                    ease: "power3.out",
                });

                let currentMode = "";

                const setCursorMode = (mode) => {
                    if (mode === currentMode) return;

                    currentMode = mode;

                    cursor.classList.toggle(
                        "cursor-interactive",
                        mode === "interactive"
                    );

                    cursor.classList.toggle(
                        "cursor-project",
                        mode === "project"
                    );

                    cursor.classList.toggle(
                        "cursor-input",
                        mode === "input"
                    );

                    dot.classList.toggle(
                        "cursor-dot-hidden",
                        mode === "input"
                    );

                    cursor.dataset.label =
                        mode === "project" ? "VIEW" : "";
                };

                const handleMove = (event) => {
                    moveCursorX(event.clientX);
                    moveCursorY(event.clientY);

                    moveDotX(event.clientX);
                    moveDotY(event.clientY);

                    cursor.classList.add("cursor-visible");
                    dot.classList.add("cursor-visible");

                    const target = event.target;

                    if (!(target instanceof Element)) return;

                    if (
                        target.closest(
                            "input, textarea, select, [contenteditable]"
                        )
                    ) {
                        setCursorMode("input");
                    } else if (
                        target.closest(".project-browser-screen")
                    ) {
                        setCursorMode("project");
                    } else if (
                        target.closest("a, button, label, [role='button']")
                    ) {
                        setCursorMode("interactive");
                    } else {
                        setCursorMode("");
                    }
                };

                const handleLeave = () => {
                    cursor.classList.remove("cursor-visible");
                    dot.classList.remove("cursor-visible");
                };

                const handleDown = () => {
                    cursor.classList.add("cursor-pressed");
                };

                const handleUp = () => {
                    cursor.classList.remove("cursor-pressed");
                };

                window.addEventListener("pointermove", handleMove);
                window.addEventListener("pointerdown", handleDown);
                window.addEventListener("pointerup", handleUp);
                window.addEventListener("pointercancel", handleUp);
                window.addEventListener("blur", handleLeave);

                document.documentElement.addEventListener(
                    "pointerleave",
                    handleLeave
                );

                return () => {
                    window.removeEventListener(
                        "pointermove",
                        handleMove
                    );

                    window.removeEventListener(
                        "pointerdown",
                        handleDown
                    );

                    window.removeEventListener(
                        "pointerup",
                        handleUp
                    );

                    window.removeEventListener(
                        "pointercancel",
                        handleUp
                    );

                    window.removeEventListener(
                        "blur",
                        handleLeave
                    );

                    document.documentElement.removeEventListener(
                        "pointerleave",
                        handleLeave
                    );

                    gsap.killTweensOf([cursor, dot]);

                    cursor.className = "experience-cursor";
                    dot.className = "experience-cursor-dot";
                };
            }
        );

        return () => media.revert();
    }, [ready]);

    if (!ready) return null;

    return (
        <div
            className="experience-layer"
            aria-hidden="true"
        >
            {/* Scroll progress bar */}

            <div className="experience-progress-track">
                <div
                    className="experience-progress-fill"
                    ref={progressRef}
                />
            </div>

            {/* Scroll percentage */}

            <div className="experience-scroll-percentage">
                <span>SCROLL</span>

                <strong ref={percentageRef}>00%</strong>
            </div>

            {/* Custom cursor */}

            <div
                ref={cursorRef}
                className="experience-cursor"
            />

            <div
                ref={dotRef}
                className="experience-cursor-dot"
            />
        </div>
    );
}

export default Experience;