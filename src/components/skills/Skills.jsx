
import {
    useState,
    useRef,
    useEffect,
    useLayoutEffect,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Skills.css";

gsap.registerPlugin(ScrollTrigger);

/* ========================================
   TECHNOLOGY DATA
======================================== */

const technologyStack = {
    Frontend: [
        { name: "React", symbol: "Re", type: "Library", color: "#61dafb" },
        { name: "JavaScript", symbol: "JS", type: "Language", color: "#f7df1e" },
        { name: "HTML5", symbol: "H5", type: "Markup", color: "#e34f26" },
        { name: "CSS3", symbol: "CSS", type: "Styling", color: "#78a9ff" },
        { name: "GSAP", symbol: "Gs", type: "Animation", color: "#b5ed61" },
        { name: "Vite", symbol: "Vi", type: "Build tool", color: "#b69aff" },
    ],

    Backend: [
        { name: "Node.js", symbol: "No", type: "Runtime", color: "#8cc84b" },
        { name: "Express", symbol: "Ex", type: "Framework", color: "#e8dcc4" },
        { name: "Supabase", symbol: "Su", type: "Backend", color: "#3ecf8e" },
        { name: "PostgreSQL", symbol: "Pg", type: "Database", color: "#8bbcff" },
        { name: "REST APIs", symbol: "API", type: "Integration", color: "#b69aff" },
    ],

    Tools: [
        { name: "Git", symbol: "Gt", type: "Version control", color: "#f05032" },
        { name: "GitHub", symbol: "Gh", type: "Collaboration", color: "#e8dcc4" },
        { name: "VS Code", symbol: "VS", type: "Code editor", color: "#55b6ff" },
        { name: "npm", symbol: "npm", type: "Packages", color: "#ff7272" },
        { name: "Resend", symbol: "Rs", type: "Email API", color: "#e8dcc4" },
    ],
};

const terminalCommands = {
    help: [
        "Available commands:",
        "about     — Get to know me",
        "skills    — Explore my stack",
        "projects  — View selected work",
        "contact   — Get in touch",
        "clear     — Clear terminal",
    ],

    about: [
        "Name: Bereket Nigatu",
        "Role: Full-stack developer",
        "Location: Ethiopia",
        "Status: Available for collaboration",
    ],

    skills: [
        "Frontend: React, JavaScript, CSS",
        "Backend: Node.js, Express, Supabase",
        "Database: PostgreSQL",
        "Motion: GSAP",
        "Tools: Git, GitHub, Vite",
    ],

    projects: [
        "01 — Semhal Scents",
        "02 — Aha'Adu Global Solutions",
        "03 — Image Collab",
    ],

    contact: [
        "Let's build something together.",
        "Email: bekizakk@gmail.com",
        "GitHub: bekizakk-sys",
    ],

    hello: [
        "Hello, curious human!",
        "Welcome to my creative laboratory.",
    ],
};

const initialTerminal = [
    {
        type: "output",
        text: "Welcome to bn.dev — v1.0",
    },
    {
        type: "muted",
        text: "An experimental developer workspace.",
    },
    {
        type: "output",
        text: 'Type "help" to explore.',
    },
];

/* ========================================
   INTERACTIVE TERMINAL
======================================== */

function Terminal() {
    const [command, setCommand] = useState("");
    const [history, setHistory] = useState(initialTerminal);

    const outputRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (outputRef.current) {
            outputRef.current.scrollTop =
                outputRef.current.scrollHeight;
        }
    }, [history]);

    const executeCommand = (value) => {
        const input = value.trim().toLowerCase();

        if (!input) return;

        if (input === "clear") {
            setHistory([]);
            setCommand("");
            return;
        }

        const response = Object.hasOwn(
            terminalCommands,
            input
        )
            ? terminalCommands[input]
            : [`Command not found: ${input}`, 'Type "help".'];

        setHistory((previous) => [
            ...previous,
            {
                type: "command",
                text: `visitor@bn.dev:~$ ${input}`,
            },
            ...response.map((text) => ({
                type: "output",
                text,
            })),
        ]);

        setCommand("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        executeCommand(command);
    };

    return (
        <div className="lab-terminal">

            <div className="lab-terminal-top">
                <div className="lab-terminal-dots">
                    <span />
                    <span />
                    <span />
                </div>

                <span>visitor@bn.dev — terminal</span>

                <button
                    type="button"
                    onClick={() => executeCommand("clear")}
                    aria-label="Clear terminal"
                >
                    ×
                </button>
            </div>

            <div
                className="lab-terminal-output"
                ref={outputRef}
                role="log"
                aria-live="polite"
            >
                {history.map((line, index) => (
                    <div
                        key={index}
                        className={`terminal-line terminal-${line.type}`}
                    >
                        {line.text}
                    </div>
                ))}
            </div>

            <form
                className="lab-terminal-form"
                onSubmit={handleSubmit}
            >
                <span aria-hidden="true">❯</span>

                <input
                    ref={inputRef}
                    type="text"
                    value={command}
                    onChange={(event) =>
                        setCommand(event.target.value)
                    }
                    placeholder="Type a command..."
                    aria-label="Terminal command"
                    autoComplete="off"
                    spellCheck={false}
                />

                <button type="submit">↵</button>
            </form>

            <div className="lab-terminal-shortcuts">
                {["help", "skills", "projects", "contact"].map(
                    (item) => (
                        <button
                            type="button"
                            key={item}
                            onClick={() => executeCommand(item)}
                        >
                            {item}
                        </button>
                    )
                )}
            </div>

        </div>
    );
}

/* ========================================
   TECHNOLOGY ECOSYSTEM
======================================== */

const ecosystem = [
    { name: "React", x: 50, y: 12, color: "#61dafb" },
    { name: "GSAP", x: 85, y: 30, color: "#b5ed61" },
    { name: "Node", x: 85, y: 72, color: "#8cc84b" },
    { name: "SQL", x: 50, y: 88, color: "#8bbcff" },
    { name: "Git", x: 15, y: 72, color: "#f05032" },
    { name: "CSS", x: 15, y: 30, color: "#b69aff" },
];

function Ecosystem() {
    const [activeNode, setActiveNode] = useState(null);

    return (
        <div className="lab-ecosystem">

            <svg
                className="lab-connections"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                {ecosystem.map((node) => (
                    <line
                        key={node.name}
                        x1="50"
                        y1="50"
                        x2={node.x}
                        y2={node.y}
                        stroke={
                            activeNode === node.name
                                ? node.color
                                : "#e8dcc440"
                        }
                        strokeWidth={
                            activeNode === node.name ? 0.5 : 0.2
                        }
                        strokeDasharray="1.5 1.5"
                    />
                ))}
            </svg>

            <div className="lab-ecosystem-ring ring-outer" />
            <div className="lab-ecosystem-ring ring-inner" />

            <div className="lab-ecosystem-core">
                <span>bn<span>.</span></span>
                <small>CREATIVE CORE</small>
            </div>

            {ecosystem.map((node) => (
                <button
                    type="button"
                    key={node.name}
                    className={`lab-node ${activeNode === node.name ? "node-active" : ""
                        }`}
                    style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        "--node-color": node.color,
                    }}
                    onMouseEnter={() =>
                        setActiveNode(node.name)
                    }
                    onMouseLeave={() =>
                        setActiveNode(null)
                    }
                    onFocus={() =>
                        setActiveNode(node.name)
                    }
                    onBlur={() =>
                        setActiveNode(null)
                    }
                    onClick={() =>
                        setActiveNode((previous) =>
                            previous === node.name
                                ? null
                                : node.name
                        )
                    }
                    aria-pressed={activeNode === node.name}
                >
                    <span className="lab-node-dot" />
                    {node.name}
                </button>
            ))}

        </div>
    );
}

/* ========================================
   MAIN SKILLS COMPONENT
======================================== */

function Skills() {
    const sectionRef = useRef(null);
    const technologyRef = useRef(null);

    const [category, setCategory] =
        useState("Frontend");

    /* Scroll-triggered entrance */

    useLayoutEffect(() => {
        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const context = gsap.context(() => {

                    gsap.from(".lab-heading-inner", {
                        yPercent: 120,
                        rotate: 3,
                        duration: 1.3,
                        stagger: 0.13,
                        ease: "power4.out",
                        scrollTrigger: {
                            trigger: ".lab-heading",
                            start: "top 85%",
                            once: true,
                        },
                    });

                    gsap.from(".lab-tile", {
                        y: 65,
                        opacity: 0,
                        duration: 1.1,
                        stagger: 0.13,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: ".lab-bento",
                            start: "top 85%",
                            once: true,
                        },
                    });

                    gsap.from(".lab-chapter-line", {
                        scaleX: 0,
                        transformOrigin: "left",
                        duration: 1.2,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: ".lab-chapter",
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

    /* Technology switching animation */

    useLayoutEffect(() => {
        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        const context = gsap.context(() => {
            gsap.from(".lab-tech-item", {
                y: 15,
                opacity: 0,
                scale: 0.95,
                duration: 0.45,
                stagger: 0.055,
                ease: "power3.out",
            });
        }, technologyRef);

        return () => context.revert();
    }, [category]);

    /* Cursor-responsive card lighting */

    const handleCardMove = (event) => {
        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();

        card.style.setProperty(
            "--mouse-x",
            `${event.clientX - rect.left}px`
        );

        card.style.setProperty(
            "--mouse-y",
            `${event.clientY - rect.top}px`
        );
    };

    return (
        <section
            id="skills"
            className="skills"
            ref={sectionRef}
        >
            <div className="lab-background" />
            <div className="lab-texture" />

            <div className="lab-container">

                {/* Chapter label */}

                <div className="lab-chapter">
                    <div className="lab-chapter-title">
                        <span>03</span>

                        <div>
                            <span>THE LABORATORY</span>
                            <span>TOOLS & TECHNOLOGIES</span>
                        </div>
                    </div>

                    <div className="lab-chapter-line" />

                    <span className="lab-chapter-note">
                        ALWAYS EXPLORING.
                    </span>
                </div>

                {/* Section heading */}

                <div className="lab-heading">

                    <div className="lab-heading-copy">
                        <div className="lab-heading-mask">
                            <h2 className="lab-heading-inner">
                                Built to
                            </h2>
                        </div>

                        <div className="lab-heading-mask">
                            <div className="lab-heading-inner lab-heading-accent">
                                create<span>.</span>
                            </div>
                        </div>
                    </div>

                    <div className="lab-heading-description">
                        <span className="lab-small-label">
                            THE CREATIVE TOOLKIT
                        </span>

                        <p>
                            The technologies, experiments and
                            ideas that power my digital
                            experiences. Always learning.
                            Always building.
                        </p>
                    </div>

                </div>

                {/* Bento composition */}

                <div className="lab-bento">

                    {/* Technology stack */}

                    <div
                        className="lab-tile lab-stack-tile"
                        onPointerMove={handleCardMove}
                    >
                        <div className="lab-tile-header">
                            <span>01 / TECHNOLOGY STACK</span>
                            <span className="lab-tile-symbol">✳</span>
                        </div>

                        <h3>
                            My digital
                            <br />
                            toolkit.
                        </h3>

                        <p className="lab-tile-description">
                            Different technologies.
                            One creative vision.
                        </p>

                        <div
                            className="lab-tabs"
                            role="group"
                            aria-label="Technology category"
                        >
                            {Object.keys(technologyStack).map(
                                (item) => (
                                    <button
                                        type="button"
                                        key={item}
                                        className={`lab-tab ${category === item ? "active" : ""
                                            }`}
                                        aria-pressed={category === item}
                                        onClick={() => setCategory(item)}
                                    >
                                        {item}
                                    </button>
                                )
                            )}
                        </div>

                        <div
                            className="lab-tech-grid"
                            ref={technologyRef}
                        >
                            {technologyStack[category].map(
                                (technology) => (
                                    <div
                                        key={technology.name}
                                        className="lab-tech-item"
                                        style={{
                                            "--tech-color": technology.color,
                                        }}
                                    >
                                        <div className="lab-tech-icon">
                                            {technology.symbol}
                                        </div>

                                        <div className="lab-tech-info">
                                            <strong>{technology.name}</strong>
                                            <span>{technology.type}</span>
                                        </div>

                                        <span className="lab-tech-arrow">
                                            ↗
                                        </span>
                                    </div>
                                )
                            )}
                        </div>

                        <div className="lab-stack-footer">
                            <span className="lab-online-dot" />
                            <span>Continuously evolving</span>
                        </div>
                    </div>

                    {/* Working terminal */}

                    <div
                        className="lab-tile lab-terminal-tile"
                        onPointerMove={handleCardMove}
                    >
                        <div className="lab-tile-header">
                            <span>02 / INTERACTIVE TERMINAL</span>
                            <span className="lab-tile-symbol">⌘</span>
                        </div>

                        <Terminal />
                    </div>

                    {/* Creative philosophy */}

                    <div
                        className="lab-tile lab-philosophy-tile"
                        onPointerMove={handleCardMove}
                    >
                        <div className="lab-philosophy-texture" />

                        <div className="lab-tile-header">
                            <span>03 / MY PHILOSOPHY</span>
                            <span>↗</span>
                        </div>

                        <div className="lab-philosophy-content">
                            <h3>
                                Think.
                                <br />
                                Build.
                                <br />
                                Refine.
                            </h3>

                            <span
                                className="lab-philosophy-star"
                                aria-hidden="true"
                            >
                                ✳
                            </span>
                        </div>

                        <p>
                            Good code works.
                            <br />
                            Great experiences connect.
                        </p>
                    </div>

                    {/* Connected technology ecosystem */}

                    <div
                        className="lab-tile lab-ecosystem-tile"
                        onPointerMove={handleCardMove}
                    >
                        <div className="lab-tile-header">
                            <span>04 / CONNECTED SYSTEMS</span>
                            <span>◎</span>
                        </div>

                        <div className="lab-ecosystem-layout">

                            <div className="lab-ecosystem-copy">
                                <h3>
                                    Everything
                                    <br />
                                    connects.
                                </h3>

                                <p>
                                    From interface to infrastructure,
                                    every piece plays a role in
                                    bringing an idea to life.
                                </p>

                                <span className="lab-interaction-hint">
                                    ◉ EXPLORE THE NODES
                                </span>
                            </div>

                            <Ecosystem />

                        </div>
                    </div>

                </div>

                {/* Chapter ending */}

                <div className="lab-bottom">
                    <span>END OF CHAPTER 03</span>

                    <a
                        href="#projects"
                        className="lab-next-link"
                    >
                        From tools to real experiences
                        <span>↘</span>
                    </a>

                    <span>NEXT / SELECTED WORK</span>
                </div>

            </div>
        </section>
    );
}

export default Skills;
