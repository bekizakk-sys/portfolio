
import {
    useState,
    useRef,
    useLayoutEffect,
    useEffect,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "bekizakk@gmail.com";

const API_URL = (
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000"
).replace(/\/+$/, "");

const serviceOptions = [
    "Website development",
    "E-commerce",
    "Web application",
    "Website redesign",
    "Backend integration",
    "Maintenance",
    "Other",
];

const budgetOptions = [
    "Under $500",
    "$500 – $1,000",
    "$1,000 – $2,500",
    "$2,500+",
    "Not sure yet",
];

const initialFormData = {
    name: "",
    email: "",
    company: "",
    message: "",
    website: "",
};

/* ========================================
   CONTACT COMPONENT
======================================== */

function Contact() {
    const sectionRef = useRef(null);
    const magnetRef = useRef(null);
    const copyTimeout = useRef(null);
    const submittingRef = useRef(false);

    const [selectedServices, setSelectedServices] =
        useState([]);

    const [budget, setBudget] = useState("");

    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState("");

    const [submitting, setSubmitting] =
        useState(false);

    const [status, setStatus] = useState({
        type: "",
        message: "",
    });

    const [formData, setFormData] = useState({
        ...initialFormData,
    });

    /* ========================================
       SCROLL ENTRANCE ANIMATIONS
    ======================================== */

    useLayoutEffect(() => {
        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const context = gsap.context(() => {

                    gsap.from(".contact-title-inner", {
                        yPercent: 120,
                        rotate: 3,
                        duration: 1.4,
                        stagger: 0.12,
                        ease: "power4.out",

                        scrollTrigger: {
                            trigger: ".contact-heading",
                            start: "top 85%",
                            once: true,
                        },
                    });

                    gsap.from(".contact-magnet", {
                        scale: 0,
                        rotate: -45,
                        duration: 1.3,
                        ease: "back.out(1.5)",

                        scrollTrigger: {
                            trigger: ".contact-heading",
                            start: "top 75%",
                            once: true,
                        },
                    });

                    gsap.from(".contact-description", {
                        opacity: 0,
                        y: 30,
                        duration: 1,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: ".contact-description",
                            start: "top 95%",
                            once: true,
                        },
                    });

                    gsap.from(".contact-information", {
                        opacity: 0,
                        y: 50,
                        duration: 1.1,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: ".contact-information",
                            start: "top 90%",
                            once: true,
                        },
                    });

                    gsap.from(".contact-form-panel", {
                        opacity: 0,
                        y: 60,
                        duration: 1.2,
                        ease: "power3.out",

                        scrollTrigger: {
                            trigger: ".contact-form-panel",
                            start: "top 90%",
                            once: true,
                        },
                    });

                    gsap.to(".contact-background-word", {
                        xPercent: -12,

                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 2,
                        },
                    });

                }, sectionRef);

                return () => context.revert();
            }
        );

        return () => media.revert();
    }, []);

    /* ========================================
       CLEANUP
    ======================================== */

    useEffect(() => {
        const magnet = magnetRef.current;

        return () => {
            clearTimeout(copyTimeout.current);

            if (magnet) {
                gsap.killTweensOf(magnet);
            }
        };
    }, []);

    /* ========================================
       MAGNETIC BUTTON
    ======================================== */

    const handleMagnet = (event) => {
        if (
            !window.matchMedia(
                "(pointer: fine) and (prefers-reduced-motion: no-preference)"
            ).matches
        ) {
            return;
        }

        const target = magnetRef.current;

        if (!target) return;

        const rect =
            event.currentTarget.getBoundingClientRect();

        const x =
            event.clientX - rect.left - rect.width / 2;

        const y =
            event.clientY - rect.top - rect.height / 2;

        gsap.to(target, {
            x: x * 0.35,
            y: y * 0.35,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
        });
    };

    const resetMagnet = () => {
        if (!magnetRef.current) return;

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        gsap.to(magnetRef.current, {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.4)",
            overwrite: "auto",
        });
    };

    /* ========================================
       COPY EMAIL
    ======================================== */

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);

            setCopied(true);
            setCopyError("");

            clearTimeout(copyTimeout.current);

            copyTimeout.current = setTimeout(() => {
                setCopied(false);
            }, 2500);
        } catch {
            setCopyError(
                "Please select and copy the email manually."
            );
        }
    };

    /* ========================================
       FORM HANDLERS
    ======================================== */

    const toggleService = (service) => {
        setSelectedServices((previous) =>
            previous.includes(service)
                ? previous.filter(
                    (item) => item !== service
                )
                : [...previous, service]
        );
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    /* ========================================
       REAL EMAIL SUBMISSION
    ======================================== */

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (submittingRef.current) return;

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            formData.message.trim().length < 10
        ) {
            setStatus({
                type: "error",
                message:
                    "Please complete your name, email and project description.",
            });

            return;
        }

        submittingRef.current = true;

        setSubmitting(true);

        setStatus({
            type: "",
            message: "",
        });

        const controller = new AbortController();

        const timeout = setTimeout(() => {
            controller.abort();
        }, 30000);

        try {
            const response = await fetch(
                `${API_URL}/api/contact`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    signal: controller.signal,

                    body: JSON.stringify({
                        name: formData.name.trim(),
                        email: formData.email.trim(),
                        company: formData.company.trim(),
                        message: formData.message.trim(),
                        services: selectedServices,
                        budget,
                        website: formData.website,
                    }),
                }
            );

            const result = await response
                .json()
                .catch(() => null);

            if (!response.ok || !result?.success) {
                throw new Error(
                    result?.message ||
                    "Unable to submit your inquiry."
                );
            }

            setStatus({
                type: "success",
                message:
                    "Thank you! Your inquiry has been submitted successfully. I look forward to discussing your project.",
            });

            /* Reset form after successful submission */

            setFormData({
                ...initialFormData,
            });

            setSelectedServices([]);
            setBudget("");

        } catch (error) {

            let message = error.message;

            if (error.name === "AbortError") {
                message =
                    "The request timed out. Delivery could not be confirmed. Please contact me directly before resubmitting.";
            } else if (error instanceof TypeError) {
                message =
                    "Unable to connect to the server. Please try again or contact me directly by email.";
            }

            setStatus({
                type: "error",
                message,
            });

        } finally {
            clearTimeout(timeout);

            submittingRef.current = false;

            setSubmitting(false);
        }
    };

    /* ========================================
       JSX
    ======================================== */

    return (
        <section
            id="contact"
            className="contact"
            ref={sectionRef}
        >
            {/* Background environment */}

            <div
                className="contact-texture"
                aria-hidden="true"
            />

            <div
                className="contact-glow"
                aria-hidden="true"
            />

            <span
                className="contact-background-word"
                aria-hidden="true"
            >
                CREATE.
            </span>

            <div className="contact-container">

                {/* Chapter introduction */}

                <div className="contact-chapter">

                    <div className="contact-chapter-title">

                        <span>06</span>

                        <div>
                            <span>THE NEXT CHAPTER</span>
                            <span>LET'S CONNECT</span>
                        </div>

                    </div>

                    <div className="contact-chapter-line" />

                    <span className="contact-chapter-note">
                        SOMETHING GREAT STARTS HERE.
                    </span>

                </div>

                {/* Main heading */}

                <div className="contact-heading">

                    <h2 className="contact-title">

                        <span className="contact-title-mask">
                            <span className="contact-title-inner">
                                Have an idea?
                            </span>
                        </span>

                        <span className="contact-title-mask">
                            <span className="contact-title-inner contact-title-accent">
                                Let's make
                            </span>
                        </span>

                        <span className="contact-title-mask">
                            <span className="contact-title-inner">
                                it real.
                            </span>
                        </span>

                    </h2>

                    {/* Magnetic button */}

                    <div
                        className="contact-magnet-area"
                        onPointerMove={handleMagnet}
                        onPointerLeave={resetMagnet}
                    >
                        <a
                            href="#project-inquiry"
                            className="contact-magnet"
                            ref={magnetRef}
                            aria-label="Start a project inquiry"
                        >
                            <span className="contact-magnet-text">
                                START A
                                <br />
                                PROJECT
                            </span>

                            <span
                                className="contact-magnet-arrow"
                                aria-hidden="true"
                            >
                                ↗
                            </span>

                        </a>
                    </div>

                </div>

                <div className="contact-description">

                    <span className="contact-description-line" />

                    <p>
                        Have a project in mind, an opportunity
                        to share or simply something interesting
                        to talk about? I'd love to hear from you.
                    </p>

                </div>

                <div className="contact-main">

                    {/* Contact information */}

                    <div className="contact-information">

                        <div className="contact-availability">

                            <span className="contact-availability-dot" />

                            Available for new projects

                        </div>

                        <span className="contact-small-label">
                            DROP ME A LINE
                        </span>

                        <div className="contact-email-row">

                            <a
                                href={`mailto:${EMAIL}`}
                                className="contact-email"
                            >
                                {EMAIL}
                            </a>

                            <button
                                type="button"
                                className="contact-copy"
                                onClick={copyEmail}
                                aria-label="Copy email address"
                            >
                                {copied ? "✓" : "⧉"}
                            </button>

                        </div>

                        <span
                            className="contact-copy-status"
                            role="status"
                        >
                            {copied
                                ? "Email copied!"
                                : copyError}
                        </span>

                        <div className="contact-location">

                            <span>BASED IN</span>

                            <strong>
                                Addis Ababa, Ethiopia
                            </strong>

                            <p>
                                Working remotely with clients worldwide.
                            </p>

                        </div>

                        {/* Social links */}

                        <div className="contact-socials">

                            <span className="contact-small-label">
                                FIND ME ELSEWHERE
                            </span>

                            <a
                                href="https://github.com/bekizakk-sys"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-social-link"
                            >
                                <span>01</span>
                                <strong>GitHub</strong>
                                <span>↗</span>
                            </a>

                            <a
                                href="https://www.linkedin.com/in/bereket-nigatu-361a3a452/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-social-link"
                            >
                                <span>02</span>
                                <strong>LinkedIn</strong>
                                <span>↗</span>
                            </a>

                        </div>

                        <div className="contact-personal-note">

                            <span aria-hidden="true">✳</span>

                            <p>
                                Great things happen when good
                                ideas meet the right people.
                            </p>

                        </div>

                    </div>

                    {/* Project inquiry form */}

                    <div
                        className="contact-form-panel"
                        id="project-inquiry"
                    >
                        <div className="contact-form-heading">

                            <span className="contact-small-label">
                                START A CONVERSATION
                            </span>

                            <span
                                className="contact-form-symbol"
                                aria-hidden="true"
                            >
                                ✳
                            </span>

                        </div>

                        <h3>
                            Tell me about
                            <br />
                            your project.
                        </h3>

                        <form
                            onSubmit={handleSubmit}
                            aria-busy={submitting}
                        >
                            {/* Honeypot spam protection */}

                            <div
                                className="contact-honeypot"
                                aria-hidden="true"
                            >
                                <label>
                                    Leave this field empty

                                    <input
                                        type="text"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleChange}
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />
                                </label>
                            </div>

                            {/* Services */}

                            <fieldset
                                className="contact-fieldset"
                                disabled={submitting}
                            >
                                <legend>
                                    I'm interested in...
                                </legend>

                                <div className="contact-options">

                                    {serviceOptions.map((service) => (
                                        <button
                                            key={service}
                                            type="button"
                                            className={`contact-option ${selectedServices.includes(service)
                                                    ? "option-selected"
                                                    : ""
                                                }`}
                                            aria-pressed={
                                                selectedServices.includes(service)
                                            }
                                            onClick={() =>
                                                toggleService(service)
                                            }
                                        >
                                            {service}

                                            <span aria-hidden="true">
                                                {selectedServices.includes(service)
                                                    ? "✓"
                                                    : "+"}
                                            </span>

                                        </button>
                                    ))}

                                </div>

                            </fieldset>

                            {/* Budget */}

                            <fieldset
                                className="contact-fieldset"
                                disabled={submitting}
                            >
                                <legend>
                                    Estimated budget (USD)
                                </legend>

                                <div className="contact-options">

                                    {budgetOptions.map((option) => (
                                        <label
                                            className={`contact-option contact-budget-option ${budget === option
                                                    ? "option-selected"
                                                    : ""
                                                }`}
                                            key={option}
                                        >
                                            <input
                                                type="radio"
                                                name="budget"
                                                value={option}
                                                checked={budget === option}
                                                onChange={() =>
                                                    setBudget(option)
                                                }
                                            />

                                            {option}

                                        </label>
                                    ))}

                                </div>

                            </fieldset>

                            {/* Client information */}

                            <div className="contact-form-fields">

                                <label className="contact-field">

                                    <span>Your name *</span>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        autoComplete="name"
                                        maxLength={100}
                                        disabled={submitting}
                                        required
                                    />

                                </label>

                                <label className="contact-field">

                                    <span>Your email *</span>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        autoComplete="email"
                                        maxLength={150}
                                        disabled={submitting}
                                        required
                                    />

                                </label>

                                <label className="contact-field contact-field-full">

                                    <span>
                                        Company or organization (optional)
                                    </span>

                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        placeholder="Your company"
                                        autoComplete="organization"
                                        maxLength={150}
                                        disabled={submitting}
                                    />

                                </label>

                                <label className="contact-field contact-field-full">

                                    <span>
                                        Tell me about your idea *
                                    </span>

                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="What are you looking to build?"
                                        rows={4}
                                        minLength={10}
                                        maxLength={2500}
                                        disabled={submitting}
                                        required
                                    />

                                </label>

                            </div>

                            {/* Submit button */}

                            <button
                                type="submit"
                                className={`contact-submit ${submitting
                                        ? "contact-submitting"
                                        : ""
                                    }`}
                                disabled={submitting}
                            >
                                <span>
                                    {submitting
                                        ? "Sending your inquiry..."
                                        : "Send project inquiry"}
                                </span>

                                <span className="contact-submit-icon">

                                    {submitting ? (
                                        <span className="contact-spinner" />
                                    ) : (
                                        "↗"
                                    )}

                                </span>

                            </button>

                            <p className="contact-form-note">
                                No commitments. Just a conversation.
                                Your information will only be used
                                to respond to your inquiry.
                            </p>

                            {/* Success or error notification */}

                            {status.message && (
                                <div
                                    className={`contact-form-status contact-status-${status.type}`}
                                    role={
                                        status.type === "error"
                                            ? "alert"
                                            : "status"
                                    }
                                >
                                    <span
                                        className="contact-status-icon"
                                        aria-hidden="true"
                                    >
                                        {status.type === "success"
                                            ? "✓"
                                            : "!"}
                                    </span>

                                    <div>

                                        <strong>
                                            {status.type === "success"
                                                ? "Inquiry submitted!"
                                                : "Unable to submit"}
                                        </strong>

                                        <p>{status.message}</p>

                                        {status.type === "error" && (
                                            <a href={`mailto:${EMAIL}`}>
                                                Contact me directly ↗
                                            </a>
                                        )}

                                    </div>

                                </div>
                            )}

                        </form>

                    </div>

                </div>

                <div className="contact-ending">

                    <span>END OF CHAPTER 06</span>

                    <span>
                        THE BEGINNING OF SOMETHING NEW.
                    </span>

                </div>

            </div>
        </section>
    );
}

export default Contact;
