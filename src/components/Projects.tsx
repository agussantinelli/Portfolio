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
    status?: string;
    isPrivate?: boolean;
}

const projects: Project[] = [
    {
        title: "FinanzApp",
        descriptionKey: "finanzapp" as const,
        description: "The definitive wealth dashboard for the Argentine investor. Consolidates assets (Crypto, stocks, CEDEARs, bonds) with real-time ARS/USD valuation, integrating AI for intelligent financial data parsing.",
        stack: ["React 19", "ASP.NET Core 10", "EF Core 10", "SQL Server", "OpenRouter API"],
        link: "#",
        isPrivate: true
    },
    {
        title: "MarketFlex",
        descriptionKey: "marketflex" as const,
        description: "Adaptive E-commerce & Marketplace Ecosystem. Engineered a high-performance, polymorphic core designed for structural metamorphosis. Implements the '7-File Blueprint' and Astro's Islands Architecture.",
        stack: ["Astro 5", "Hono", "Vitest", "Drizzle ORM", "React 19"],
        link: "#",
        isPrivate: true
    },
    {
        title: "Sysacad Next",
        descriptionKey: "sysacad" as const,
        description: "High-scale reengineering of the legacy UTN academic portal. Eliminates bureaucratic friction through a reactive architecture managing complex academic rules and peak concurrency.",
        stack: ["Angular 19", "Spring Boot 3.5", "Java 21", "Hibernate", "Angular Material"],
        link: "https://github.com/agussantinelli/Sysacad-Next-FrontEnd"
    },
    {
        title: "TicketApp",
        descriptionKey: "ticketapp" as const,
        description: "High-end marketplace for event ticketing. Features a custom SVG-based seat selection engine, secure Stripe integration, and automated e-ticket generation with QR codes.",
        stack: ["React 19", "Node.js", "Express", "Prisma", "Stripe API"],
        link: "https://github.com/agussantinelli/TicketApp-FrontEnd"
    },
    {
        title: "GitData",
        descriptionKey: "gitdata" as const,
        description: "Full-stack analytical engine that extracts a developer's true 'Technical DNA'. Combines mathematical inference in Fastify and GraphQL queries to expose specialization patterns, achievements, and 'hidden gems' through interactive widgets and dynamic SVGs.",
        stack: ["React 19", "Fastify", "TypeScript", "Vite", "GraphQL API"],
        link: "https://github.com/agussantinelli/gitdata"
    },
    {
        title: "Actions By Signs",
        descriptionKey: "actions-by-signs" as const,
        description: "Real-time Computer Vision & HCI engine turning standard webcams into touchless desktop interfaces. Combines dual-hand, face/iris, posture, and shape tracking to power 2D/3D air canvases, Air Mouse & blink control, and System Tray automation with Eco throttling.",
        stack: ["Python 3.11", "OpenCV 5.1", "MediaPipe", "NumPy", "pytest"],
        link: "#",
        isPrivate: true
    },
    {
        title: "Data By Frames",
        descriptionKey: "data-by-frames" as const,
        description: "Real-time Computer Vision & AI engine analyzing live screen capture, video files, and RTSP streams at 1.0x with YOLOv8 ONNX, 2D Kalman tracking, and PyrLK optical flow. Powers broadcast football analytics (18D kits, possession, referees/GKs), urban traffic telemetry with 220 DPI PDF reports, and retail doorway flow & dwell time.",
        stack: ["Python 3.11", "YOLOv8 ONNX", "OpenCV 5.1", "NumPy 2.4", "FPDF2"],
        link: "#",
        demoLink: "https://agussantinelli.github.io/Data-By-Frames-Showcase/",
        isPrivate: true
    },
    {
        title: "BuyJugador",
        descriptionKey: "buyjugador" as const,
        description: "Comprehensive retail management system for the gaming sector. Synchronizes inventory and sales across Blazor WASM and WinForms using Repository and Unit of Work patterns.",
        stack: ["C#", ".NET 8", "Blazor WASM", "Windows Forms", "EF Core"],
        link: "https://github.com/agussantinelli/ProyectoIDE-BuyJugador"
    },
    {
        title: "FinanzApp Desktop",
        descriptionKey: "finanzapp_desktop" as const,
        description: "100% offline-first, Zero-Knowledge wealth manager for Windows 11. Built on .NET 10, WinUI 3, and local SQLite with dual ARS/USD valuation, latent & realized P&L, portfolio rebalance simulator, annual tax summary (AR), Windows Hello lock, Toast price alerts, and 208 automated tests.",
        stack: ["WinUI 3", ".NET 10", "SQLite", "EF Core 10", "QuestPDF"],
        link: "#",
        isPrivate: true
    },
    {
        title: "ImpulsaMe",
        descriptionKey: "impulsame" as const,
        description: "Secure community-driven crowdfunding platform. Implements a robust project lifecycle state machine and a handcrafted JDBC persistence layer for optimized performance.",
        stack: ["Java", "Jakarta EE", "JSP", "Apache Tomcat", "Stripe API"],
        link: "https://github.com/agussantinelli/ImpulsaMe-Java"
    },
    {
        title: "Ahorcado",
        descriptionKey: "ahorcado" as const,
        description: "A modern, interactive, and reactive version of the classic Hangman game, conceived as an integrative university project to showcase rigorous software engineering practices.",
        stack: ["TypeScript", "HTML5/CSS3", "Vite", "TDD", "ATDD"],
        link: "https://github.com/martin-ratti/TP-Ahorcado"
    },
    {
        title: "EstacionAR",
        descriptionKey: "estacionar" as const,
        description: "Native Android parking reservation ecosystem migrated from React Native to Kotlin + Jetpack Compose for peak performance, backed by a 15-module Express 5 + Prisma API. Features hybrid Google Maps/OSM, Mercado Pago, Google Wallet, CameraX QR check-in/out, FCM, and AES-256-GCM offline resilience.",
        stack: ["Kotlin", "Jetpack Compose", "Express 5", "Prisma", "PostgreSQL"],
        link: "#",
        status: "Work in Progress",
        isPrivate: true
    },
    {
        title: "GradeSync Desktop",
        descriptionKey: "gradesync" as const,
        description: "High-end academic management system engineered with .NET MAUI. Automates complex grade calculations and performance tracking, transforming academic data into intuitive visual insights with local SQLite persistence.",
        stack: [".NET MAUI", "C#", "EF Core", "SQLite"],
        link: "https://github.com/agussantinelli/GradeSync-Desktop",
        status: "Work in Progress"
    },
    {
        title: "VUELTA F1NAL",
        descriptionKey: "vueltaf1nal" as const,
        description: "The ultimate F1 platform centralizing history, live telemetry, and a sophisticated prediction engine. Processes decades of data to generate race models, analyzing micro-sectors, weather impact, and mechanical reliability.",
        stack: ["Kotlin", "Jetpack Compose", "Ktor", "Gradle", "Android"],
        link: "https://github.com/agussantinelli/VUELTA-F1NAL",
        status: "Work in Progress"
    },
    {
        title: "Promiedos NBA",
        descriptionKey: "promiedos" as const,
        description: "Advanced NBA statistics platform in Spanish. Centralizes live boxscores, historical performance analytics, and franchise wikis with high-performance hybrid rendering.",
        stack: ["SvelteKit 2", "Svelte 5", "TypeScript", "Fastify", "Drizzle ORM"],
        link: "https://github.com/agussantinelli/Promiedos-NBA-FrontEnd",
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
                                <CardContent sx={{ flexGrow: 1, p: 3, pb: 1 }}>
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
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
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
                                        </>
                                    ) : (
                                        <Button
                                            disableRipple
                                            href={project.link}
                                            target="_blank"
                                            className="btn-explore"
                                        >
                                            {t.projects.explore} <span className="arrow">↗</span>
                                        </Button>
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
