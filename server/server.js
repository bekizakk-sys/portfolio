
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { Resend } from "resend";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

const {
    RESEND_API_KEY,
    CONTACT_EMAIL,
    FROM_EMAIL,
    FRONTEND_URL,
} = process.env;

/* ========================================
   ENVIRONMENT VALIDATION
======================================== */

if (
    !RESEND_API_KEY ||
    !CONTACT_EMAIL ||
    !FROM_EMAIL ||
    !FRONTEND_URL
) {
    console.error(
        "Missing required environment variables."
    );

    process.exit(1);
}

const resend = new Resend(RESEND_API_KEY);

/* ========================================
   SECURITY MIDDLEWARE
======================================== */

app.disable("x-powered-by");

app.use(helmet());

app.use(
    cors({
        origin: FRONTEND_URL,
        methods: ["GET", "POST"],
        allowedHeaders: ["Content-Type"],
    })
);

app.use(
    express.json({
        limit: "20kb",
    })
);

/* ========================================
   RATE LIMITING
======================================== */

const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,

    standardHeaders: "draft-7",
    legacyHeaders: false,

    message: {
        success: false,
        message:
            "Too many inquiries. Please try again in 15 minutes.",
    },
});

/* ========================================
   ALLOWED FORM OPTIONS
======================================== */

const allowedServices = [
    "Website development",
    "E-commerce",
    "Web application",
    "Website redesign",
    "Backend integration",
    "Maintenance",
    "Other",
];

const allowedBudgets = [
    "Under $500",
    "$500 – $1,000",
    "$1,000 – $2,500",
    "$2,500+",
    "Not sure yet",
];

/* ========================================
   VALIDATION HELPERS
======================================== */

const cleanText = (value) =>
    typeof value === "string"
        ? value.trim()
        : "";

const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/* ========================================
   HEALTH CHECK
======================================== */

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Portfolio API is running.",
    });
});

/* ========================================
   CONTACT FORM ENDPOINT
======================================== */

app.post(
    "/api/contact",
    contactLimiter,
    async (req, res) => {
        try {
            const {
                name,
                email,
                company,
                message,
                services,
                budget,
                website,
            } = req.body || {};

            /* Honeypot spam protection */

            if (website) {
                return res.status(400).json({
                    success: false,
                    message: "Unable to process inquiry.",
                });
            }

            /* Sanitize incoming information */

            const safeName = cleanText(name);
            const safeEmail = cleanText(email);
            const safeCompany = cleanText(company);
            const safeMessage = cleanText(message);
            const safeBudget = cleanText(budget);

            /* Required field validation */

            if (
                !safeName ||
                !safeEmail ||
                !safeMessage
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Please complete all required fields.",
                });
            }

            if (!isValidEmail(safeEmail)) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Please enter a valid email address.",
                });
            }

            if (
                safeName.length > 100 ||
                safeEmail.length > 150 ||
                safeCompany.length > 150 ||
                safeMessage.length > 2500
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "One or more fields exceed the allowed length.",
                });
            }

            if (safeMessage.length < 10) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Please provide more details about your project.",
                });
            }

            /* Validate selected services */

            const safeServices = Array.isArray(services)
                ? [...new Set(services)].filter((service) =>
                    allowedServices.includes(service)
                )
                : [];

            if (
                safeBudget &&
                !allowedBudgets.includes(safeBudget)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid budget selection.",
                });
            }

            /* ========================================
               PREPARE EMAIL
            ======================================== */

            const emailBody = `
NEW PORTFOLIO PROJECT INQUIRY

----------------------------------------

CLIENT INFORMATION

Name: ${safeName}
Email: ${safeEmail}
Company: ${safeCompany || "Not specified"}

----------------------------------------

PROJECT INFORMATION

Services:
${safeServices.length
                    ? safeServices.join("\n")
                    : "Not specified"
                }

Estimated budget (USD):
${safeBudget || "Not specified"}

----------------------------------------

PROJECT DETAILS

${safeMessage}

----------------------------------------

Received: ${new Date().toISOString()}

Sent from the Bereket Nigatu portfolio.
      `.trim();

            /* ========================================
               SEND EMAIL WITH RESEND
            ======================================== */

            const { data, error } =
                await resend.emails.send({
                    from: FROM_EMAIL,

                    to: [CONTACT_EMAIL],

                    replyTo: safeEmail,

                    subject: "New Portfolio Project Inquiry",

                    text: emailBody,
                });

            if (error) {
                console.error(
                    "Resend error:",
                    error.message
                );

                return res.status(502).json({
                    success: false,
                    message:
                        "Unable to send your inquiry right now. Please try again or contact me directly by email.",
                });
            }

            console.log(
                "Inquiry accepted by Resend:",
                data?.id
            );

            return res.status(200).json({
                success: true,
                message:
                    "Thank you! Your inquiry has been submitted successfully.",
            });
        } catch (error) {
            console.error(
                "Contact endpoint error:",
                error.message
            );

            return res.status(500).json({
                success: false,
                message:
                    "Something went wrong. Please try again later.",
            });
        }
    }
);

/* ========================================
   UNKNOWN ROUTES
======================================== */

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Endpoint not found.",
    });
});

/* ========================================
   ERROR HANDLING
======================================== */

app.use((error, req, res, next) => {
    if (error.type === "entity.too.large") {
        return res.status(413).json({
            success: false,
            message: "Request is too large.",
        });
    }

    if (error instanceof SyntaxError) {
        return res.status(400).json({
            success: false,
            message: "Invalid request data.",
        });
    }

    console.error("Server error:", error.message);

    return res.status(500).json({
        success: false,
        message: "Internal server error.",
    });
});

/* ========================================
   START SERVER
======================================== */

app.listen(PORT, () => {
    console.log(
        `Portfolio server running at http://localhost:${PORT}`
    );
});
