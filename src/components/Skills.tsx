'use client';
import { Box, Container, Typography, Grid } from '@mui/material';
import { m } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import './styles/Skills.css';

const skills = [
    {
        category: 'Languages & Core',
        items: ['TypeScript', 'JavaScript', 'C#', 'Java', 'Python', 'SQL', 'HTML', 'CSS']
    },
    {
        category: 'Backend & Infrastructure',
        items: ['Node.js', 'Bun', 'Elysia', 'Fastify', 'Hono', 'Express', 'ASP.NET Core', 'Spring Boot', 'Jakarta EE']
    },
    {
        category: 'Frontend, Mobile & Desktop',
        items: ['React', 'SvelteKit', 'Svelte 5', 'Astro', 'Next.js', 'Angular', 'React Native', 'WinUI 3', 'Blazor WASM', 'Windows Forms']
    },
    {
        category: 'Strategy, Architecture & Logic',
        items: ['Clean Architecture', 'MVVM', 'Minimal APIs', '7-File Blueprint', 'Islands Architecture', 'Modular Monolith', 'Zod (Strict)', 'TypeBox', 'Eden Treaty', 'JWT / JWE (Auth)', 'OpenAPI (Swagger)']
    },
    {
        category: 'Databases & ORMs',
        items: ['PostgreSQL', 'MySQL', 'SQL Server', 'SQLite', 'Cloudinary', 'Kysely', 'Prisma', 'Drizzle ORM', 'EF Core', 'Hibernate', 'ADO.NET']
    },
    {
        category: 'Testing Ecosystem',
        items: ['Playwright (E2E)', 'Cypress (E2E)', 'Vitest', 'Bun Test', 'MSW', 'Testing Library', 'Jest', 'xUnit', 'Moq', 'pytest', 'JUnit', 'Mockito', 'Jasmine', 'Karma']
    },
    {
        category: 'UI & State',
        items: ['TanStack Query', 'Nanostores', 'Zustand', 'Material UI', 'CSS Modules', 'Chart.js', 'Streamdown']
    },
    {
        category: 'DevOps & Deployment',
        items: ['GitHub Actions', 'Cloudflare Workers', 'Docker', 'Maven', 'Railway', 'Vercel', 'MonsterASP.NET', 'Sentry', 'SonarQube']
    },
    {
        category: 'Software Engineering',
        items: ['TDD', 'ATDD', 'BDD', 'Clean Code principles']
    },
    {
        category: 'Agile & Workflows',
        items: ['Kanban', 'Semantic Commits', 'Role Rotation', 'CI/CD pipelines']
    },
    {
        category: 'Computer Vision & AI',
        items: ['OpenCV', 'MediaPipe', 'NumPy']
    }
];


export default function Skills() {
    const { t } = useLanguage();

    return (
        <Box component="section" id="skills" className="skills-section">
            <Container maxWidth="lg">
                <Typography
                    variant="h3"
                    className="skills-title"
                >
                    {t.skills.title} <span>&</span> {t.skills.subtitle}
                </Typography>
                <Grid container spacing={{ xs: 2, md: 3 }} justifyContent="center">
                    {skills.map((skillGroup, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                            <m.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
                                viewport={{ once: true, amount: 0.1 }}
                                className="skill-card"
                            >
                                <Typography className="skill-category">
                                    {skillGroup.category}
                                </Typography>

                                <div className="skill-list">
                                    {skillGroup.items.map((skill) => (
                                        <div key={skill} className="skill-item">
                                            {skill}
                                        </div>
                                    ))}
                                </div>
                            </m.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
