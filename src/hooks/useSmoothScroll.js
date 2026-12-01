import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export default function useSmoothScroll(ready = true) {
    useEffect(() => {
        if (!ready) return;

        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const lenis = new Lenis({
                    duration: 1.25,
                    easing: (t) =>
                        Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    smoothWheel: true,
                    syncTouch: false,
                    wheelMultiplier: 0.9,
                    anchors: true,
                    autoRaf: false,
                });

                const handleScroll = () => {
                    ScrollTrigger.update();
                };

                const updateLenis = (time) => {
                    lenis.raf(time * 1000);
                };

                lenis.on("scroll", handleScroll);

                gsap.ticker.add(updateLenis);
                gsap.ticker.lagSmoothing(0);

                const refresh = () => {
                    lenis.resize();
                    ScrollTrigger.refresh();
                };

                const handleAnchor = (event) => {
                    if (
                        event.button !== 0 ||
                        event.metaKey ||
                        event.ctrlKey ||
                        event.shiftKey ||
                        event.altKey
                    ) {
                        return;
                    }

                    const link = event.target.closest('a[href^="#"]');

                    if (!link) return;

                    const href = link.getAttribute("href");

                    if (!href || href === "#") return;

                    const target = document.getElementById(
                        href.slice(1)
                    );

                    if (!target) return;

                    event.preventDefault();
                    event.stopPropagation();

                    const offset =
                        parseFloat(
                            getComputedStyle(target).scrollMarginTop
                        ) || 0;

                    requestAnimationFrame(() => {
                        lenis.scrollTo(target, {
                            offset: -offset,
                            duration: 1.6,
                        });
                    });
                };

                // Handle regular anchor links.
                document.addEventListener(
                    "click",
                    handleAnchor
                );

                // Refresh after images and fonts load.
                window.addEventListener("load", refresh);

                let disposed = false;

                document.fonts?.ready.then(() => {
                    if (!disposed) refresh();
                });

                const observer = new ResizeObserver(() => {
                    lenis.resize();
                });

                observer.observe(document.body);

                refresh();

                return () => {
                    disposed = true;

                    observer.disconnect();

                    document.removeEventListener(
                        "click",
                        handleAnchor
                    );

                    window.removeEventListener(
                        "load",
                        refresh
                    );

                    gsap.ticker.remove(updateLenis);

                    lenis.off("scroll", handleScroll);
                    lenis.destroy();

                    gsap.ticker.lagSmoothing(500, 33);
                };
            }
        );

        return () => media.revert();
    }, [ready]);
}