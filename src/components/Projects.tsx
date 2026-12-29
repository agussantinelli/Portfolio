'use client';
import React from 'react';
import { Box, Container, Typography, Card, CardContent, CardActions, Button, Chip } from '@mui/material';
import { m } from 'framer-motion';
import { Lock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import './styles/Projects.css';

interface Project {
    title: string;
    descriptionKey: "finanzapp" | "sysacad" | "ticketapp" | "buyjugador" | "impulsame" | "actions-by-signs" | "data-by-frames" | "estacionar" | "marketflex" | "promiedos" | "vueltaf1nal" | "gradesync" | "finanzapp_desktop" | "gitdata" | "ahorcado";
    description: string;
    stack: string[] | null;
    link: string;
    demoLink?: string;
    liveLink?: string;
    status?: string;
    isPrivate?: boolean;
}

const projects: Project[] = [
    {
        title: "FinanzApp",
        descriptionKey: "finanzapp" as const,
        description: "Consolidated wealth dashboard for Argentine investors unifying crypto, stocks, CEDEARs, and bonds with live ARS/USD valuation (MEP, CCL, Blue). Includes realized P&L, portfolio rebalancing, tax summaries, FinanzAI, RSS news, and PDF/Excel reports.",
        stack: ["React 19", ".NET 10", "TanStack Query", "EF Core 10", "Vercel", "Railway", "Sentry"],
        link: "#",
        liveLink: "https://finanzapp-arg.vercel.app",
        isPrivate: true
    },
    {
        title: "Promiedos NBA",
        descriptionKey: "promiedos" as const,
        description: "Spanish-language basketball hub inspired by Promiedos for instant live NBA & LNB scores, boxscores, and deep history. Features an MVP Tracker, interactive Bracket Challenge with PNG/PDF export, arena maps, and FIBA World Cup archives.",
        stack: ["SvelteKit 2", "Svelte 5", "Bun", "Elysia", "Kysely", "PostgreSQL", "Eden Treaty"],
        link: "#",
        liveLink: "https://promiedos-nba.en-vivo.workers.dev",
        isPrivate: true
    },
    {
        title: "MarketFlex",
        descriptionKey: "marketflex" as const,
        description: "Polymorphic marketplace core engineered to adapt seamlessly across physical retail, professional services, and digital goods without rewriting the engine. Features selective hydration, social login, and a real-time streaming AI assistant.",
        stack: ["Astro 5", "React 19", "Hono", "PostgreSQL", "Drizzle ORM", "OpenRouter AI", "Playwright"],
        link: "#",
        isPrivate: true
    },
    {
        title: "Sysacad Next",
        descriptionKey: "sysacad" as const,
        description: "High-scale reengineering of the legacy UTN university portal built to eliminate bureaucratic friction during peak enrollment weeks. Automates prerequisite validation, interactive curriculum mapping, personalized schedules, and admin dashboards.",
        stack: ["Angular 19", "TypeScript", "Java 21", "Spring Boot 3.5", "PostgreSQL", "Hibernate", "Cypress"],
        link: "https://github.com/agussantinelli/Sysacad-Next-FrontEnd"
    },
    {
        title: "TicketApp",
        descriptionKey: "ticketapp" as const,
        description: "High-demand event ticketing marketplace designed for frictionless checkout and zero data loss. Combines interactive seat-map selection, dynamic event management, global online payments, automated QR e-tickets, and AI user support.",
        stack: ["React 19", "TypeScript", "Node.js", "Express", "Prisma", "MySQL", "Stripe API"],
        link: "https://github.com/agussantinelli/TicketApp-FrontEnd"
    },
    {
        title: "BuyJugador",
        descriptionKey: "buyjugador" as const,
        description: "Multi-client retail and inventory management platform tailored for gaming and electronics stores. Synchronizes real-time stock, sales workflows, custom business charts, and automated PDF/PNG reports across unified Web and Desktop clients.",
        stack: ["C#", ".NET 8", "Blazor WASM", "WinForms", "ASP.NET Core", "EF Core", "SQL Server"],
        link: "https://github.com/agussantinelli/ProyectoIDE-BuyJugador"
    },
    {
        title: "FinanzApp Desktop",
        descriptionKey: "finanzapp_desktop" as const,
        description: "100% offline-first, Zero-Knowledge wealth manager for Windows 11 built for full data sovereignty. Tracks dual ARS/USD portfolios, latent and realized P&L, rebalancing simulations, Argentine tax summaries, price alerts, and Windows Hello lock.",
        stack: ["C# 14", ".NET 10", "WinUI 3", "EF Core 10", "SQLite", "QuestPDF", "xUnit"],
        link: "#",
        isPrivate: true
    },
    {
        title: "Actions By Signs",
        descriptionKey: "actions-by-signs" as const,
        description: "Real-time touchless control engine turning any standard webcam into a hands-free desktop interface. Tracks hands, gaze, blinks, and posture to drive 2D/3D air canvases, Air Mouse gestures, blink scrolling, and background app automation.",
        stack: ["Python 3.11", "OpenCV 5.1", "MediaPipe", "NumPy 2.4", "pystray", "Win32 ctypes", "pytest"],
        link: "#",
        isPrivate: true
    },
    {
        title: "Data By Frames",
        descriptionKey: "data-by-frames" as const,
        description: "Real-time video analytics engine processing live screen capture, MP4s, and RTSP streams at fluid 1.0x playback. Powers broadcast football tracking and possession, urban traffic alerts with speed and PDF reports, and retail doorway flow.",
        stack: ["Python 3.11", "YOLOv8 ONNX", "OpenCV 5.1", "MediaPipe", "NumPy 2.4", "FPDF2", "pytest"],
        link: "#",
        demoLink: "https://agussantinelli.github.io/Data-By-Frames-Showcase/",
        isPrivate: true
    },
    {
        title: "ImpulsaMe",
        descriptionKey: "impulsame" as const,
        description: "Community-driven crowdfunding platform enabling entrepreneurs to pitch projects and receive transparent social funding. Features full project lifecycle tracking, real-time funding progress, anti-fraud validation, and administrative moderation.",
        stack: ["Java", "Jakarta EE 10", "Servlets & JSP", "Apache Tomcat", "MySQL", "Maven", "Stripe API"],
        link: "https://github.com/agussantinelli/ImpulsaMe-Java"
    },
    {
        title: "GitData",
        descriptionKey: "gitdata" as const,
        description: "Developer analytics engine that extracts a programmer's true 'Technical DNA' from GitHub history. Infers specialization patterns, coding habits, and code-life balance to generate real-time dynamic SVG dashboards and embeddable widgets.",
        stack: ["React 19", "TypeScript", "Fastify", "GraphQL", "Octokit", "Vitest", "SVG Engine"],
        link: "https://github.com/agussantinelli/gitdata",
        demoLink: "https://git-data-web.vercel.app"
    },
    {
        title: "Ahorcado",
        descriptionKey: "ahorcado" as const,
        description: "Interactive, reactive reimagining of the classic Hangman game built as an integrative software engineering showcase. Follows a strict 'no test, no code' workflow with executable specifications, clean domain isolation, and automated deployment.",
        stack: ["TypeScript", "Vite", "HTML5/CSS3", "Double Loop TDD", "BDD / Gherkin", "Playwright", "Vitest"],
        link: "https://github.com/martin-ratti/TP-Ahorcado",
        liveLink: "https://martin-ratti.github.io/TP-Ahorcado"
    },
    {
        title: "EstacionAR",
        descriptionKey: "estacionar" as const,
        description: "Native Android smart parking ecosystem connecting drivers, garage owners, and admins in Argentine cities. Combines hybrid maps, live pricing, digital payments, Google Wallet passes, live QR check-in/out, and encrypted offline garage access.",
        stack: ["Kotlin", "Jetpack Compose", "Express 5", "Prisma", "PostgreSQL", "Mercado Pago", "Firebase FCM"],
        link: "#",
        status: "Work in Progress",
        isPrivate: true
    },
    {
        title: "VUELTA F1NAL",
        descriptionKey: "vueltaf1nal" as const,
        description: "Modern Formula 1 statistics platform and visual wiki uniting live race telemetry with decades of records since 1950. Delivers sector-by-sector analysis, constructor histories, and predictive models for podium probabilities and pit windows.",
        stack: ["Kotlin Multiplatform", "Jetpack Compose", "Ktor", "WebSockets", "Serialization", "Gradle", "Android"],
        link: "https://github.com/agussantinelli/VUELTA-F1NAL",
        status: "Work in Progress"
    },
    {
        title: "GradeSync Desktop",
        descriptionKey: "gradesync" as const,
        description: "Personal academic management suite empowering university students to monitor their degree progress effortlessly. Automates GPA calculations, smart subject grouping, visual performance dashboards, and reliable offline-first record tracking.",
        stack: [".NET MAUI", "C# 12", "XAML", "MVVM", "EF Core", "SQLite", "Cross-Platform"],
        link: "https://github.com/agussantinelli/GradeSync-Desktop",
        status: "Work in Progress"
    }
];

/**
 * Splits a project list into desktop rows (max 3 per row) without leaving
 * a lone card on the last row when there are 2 or more items (e.g. 4 -> 2-2, 10 -> 3-3-2-2).
 */
function getDesktopRowBreakIndices(count: number): Set<number> {
    if (count <= 3) return new Set();

    const rowSizes: number[] = [];
    if (count % 3 === 0) {
        for (let i = 0; i < count / 3; i++) rowSizes.push(3);
    } else if (count % 3 === 1) {
        for (let i = 0; i < (count - 4) / 3; i++) rowSizes.push(3);
        rowSizes.push(2, 2);
    } else {
        for (let i = 0; i < (count - 2) / 3; i++) rowSizes.push(3);
        rowSizes.push(2);
    }

    const breaks = new Set<number>();
    let acc = 0;
    for (let i = 0; i < rowSizes.length - 1; i++) {
        acc += rowSizes[i];
        breaks.add(acc - 1);
    }
    return breaks;
}

export default function Projects() {
    const { language, t } = useLanguage();

    // Finished and Work-in-Progress projects are rendered in separate grids so they never share a row.
    const finishedProjects = projects.filter((project) => !project.status);
    const wipProjects = projects.filter((project) => Boolean(project.status));

    const renderProjectGrid = (items: Project[]) => {
        const breakIndices = getDesktopRowBreakIndices(items.length);

        return (
            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 3,
                    justifyContent: 'center',
                    width: '100%',
                }}
            >
                {items.map((project, index) => (
                    <React.Fragment key={project.title}>
                        <Box
                            sx={{
                                flex: {
                                    xs: '1 1 100%',
                                    sm: '1 1 calc(50% - 12px)',
                                    md: '0 1 calc(33.333% - 16px)',
                                },
                                maxWidth: {
                                    xs: '100%',
                                    sm: 'calc(50% - 12px)',
                                    md: 'calc(33.333% - 16px)',
                                },
                                minWidth: {
                                    xs: '100%',
                                    sm: 'calc(50% - 12px)',
                                    md: 'calc(33.333% - 16px)',
                                },
                            }}
                        >
                            <m.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
                                viewport={{ once: true, amount: 0.08 }}
                                style={{ display: 'flex', width: '100%', height: '100%' }}
                            >
                                <Card
                                    elevation={0}
                                    className="project-card"
                                >
                                    <CardContent className="project-card-content" sx={{ flexGrow: 1, p: 3, pb: 2 }}>
                                        <Typography
                                            variant="h5"
                                            className="project-card-title"
                                        >
                                            {project.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            className="project-card-desc"
                                        >
                                            {language === 'en' ? project.description : t.projects.descriptions[project.descriptionKey]}
                                        </Typography>
                                        <Box className="project-card-stack">
                                            {project.stack ? (
                                                project.stack.map((tech) => (
                                                    <Chip
                                                        key={tech}
                                                        label={tech}
                                                        size="small"
                                                        className="tech-chip"
                                                    />
                                                ))
                                            ) : (
                                                <Chip
                                                    label={t.projects.stackUndefined}
                                                    size="small"
                                                    className="tech-chip"
                                                    sx={{ fontStyle: 'italic', opacity: 0.7 }}
                                                />
                                            )}
                                        </Box>
                                    </CardContent>
                                    {project.status && (
                                        <Box className="wip-badge">
                                            {t.projects.wip}
                                        </Box>
                                    )}
                                    <CardActions className="project-card-actions" sx={{ p: 3, py: 2, justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                                        {project.isPrivate ? (
                                            <>
                                                <Button
                                                    disabled
                                                    className="btn-private"
                                                    startIcon={<Lock size={16} />}
                                                    sx={{
                                                        opacity: 0.8,
                                                        cursor: 'not-allowed !important',
                                                        textTransform: 'none',
                                                        fontWeight: 500,
                                                        gap: 1
                                                    }}
                                                >
                                                    {t.projects.privateRepo}
                                                </Button>
                                                {project.demoLink && (
                                                    <Button
                                                        disableRipple
                                                        href={project.demoLink}
                                                        target="_blank"
                                                        className="btn-explore"
                                                    >
                                                        Showcase <span className="arrow">↗</span>
                                                    </Button>
                                                )}
                                                {project.liveLink && (
                                                    <Button
                                                        disableRipple
                                                        href={project.liveLink}
                                                        target="_blank"
                                                        className="btn-explore"
                                                    >
                                                        Live Page <span className="arrow">↗</span>
                                                    </Button>
                                                )}
                                            </>
                                        ) : (
                                            <>
                                                <Button
                                                    disableRipple
                                                    href={project.link}
                                                    target="_blank"
                                                    className="btn-explore"
                                                >
                                                    {t.projects.explore} <span className="arrow">↗</span>
                                                </Button>
                                                {project.demoLink && (
                                                    <Button
                                                        disableRipple
                                                        href={project.demoLink}
                                                        target="_blank"
                                                        className="btn-explore"
                                                    >
                                                        Showcase <span className="arrow">↗</span>
                                                    </Button>
                                                )}
                                                {project.liveLink && (
                                                    <Button
                                                        disableRipple
                                                        href={project.liveLink}
                                                        target="_blank"
                                                        className="btn-explore"
                                                    >
                                                        Live Page <span className="arrow">↗</span>
                                                    </Button>
                                                )}
                                            </>
                                        )}
                                    </CardActions>
                                </Card>
                            </m.div>
                        </Box>
                        {breakIndices.has(index) && (
                            <Box sx={{ flexBasis: '100%', height: 0, display: { xs: 'none', md: 'block' } }} />
                        )}
                    </React.Fragment>
                ))}
            </Box>
        );
    };

    return (
        <Box component="section" id="projects" className="projects-section">
            <Container maxWidth="lg">
                <Typography
                    variant="h3"
                    className="projects-title"
                >
                    {t.projects.title} <span>{t.projects.titleHighlight}</span>
                </Typography>

                {renderProjectGrid(finishedProjects)}

                {wipProjects.length > 0 && (
                    <>
                        <Box className="projects-group-divider" aria-label={t.projects.wipSection}>
                            <span className="projects-group-line" />
                            <span className="projects-group-pill">{t.projects.wipSection}</span>
                            <span className="projects-group-line" />
                        </Box>

                        {renderProjectGrid(wipProjects)}
                    </>
                )}
            </Container>
        </Box>
    );
}
