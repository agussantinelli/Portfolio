# AGENTS.md — Portfolio (Agustín Santinelli)

> **Portfolio personal** publicado en `https://agussantinelli.github.io/Portfolio` — construido con **Next.js 16**, **React 19**, **TypeScript**, **Material UI 7** y **Framer Motion** (export estático a `out/`).

---

## 🏗️ Comandos Principales (`pnpm`)
- **Dev Server (puerto `1711`):** `pnpm run dev`
- **Build estático (`out/`):** `pnpm run build`
- **Typecheck:** `pnpm exec tsc --noEmit`
- **Lint:** `pnpm run lint`

---

## 📁 Archivos Clave
- `src/components/Projects.tsx` — Catálogo de proyectos (`projects[]`), grid responsivo con cortes automáticos (`getDesktopRowBreakIndices`) y separación de **Terminados** vs **Work in Progress**.
- `src/translations/translations.ts` — Traducciones completas `en` y `es` (incluyendo `projects.descriptions`).
- `src/components/Skills.tsx` — Grilla de habilidades técnicas agrupadas por categoría (`skills[]`).
- `public/cv-en-agustin-santinelli.pdf` y `public/cv-es-agustin-santinelli.pdf` — CVs descargables.

---

## 📏 Reglas Obligatorias para Proyectos (`Projects.tsx` & `translations.ts`)

1. **Longitud uniforme de descripciones:**
   - Apuntar a **~30 palabras aproximadas** (rango aceptado: **26–34 palabras**, ~225–245 caracteres, **2 oraciones claras**).
   - Mantener esa misma longitud aproximada tanto en **inglés (`en`)** (`Projects.tsx` y `translations.ts`) como en **español (`es`)** (`translations.ts`) para que todas las tarjetas tengan altura pareja en el grid.
2. **Enfoque en valor y funcionalidad (no en stack):**
   - Contar **qué hace el proyecto, qué problema resuelve y sus capacidades diferenciales**.
   - Evitar listar nombres o versiones de librerías/frameworks dentro de la descripción: las tecnologías van únicamente en los chips de abajo.
3. **Exactamente 7 tecnologías (chips) por proyecto:**
   - Todo proyecto debe declarar **7 items** en `stack: [...]`, consistentes con su documentación y el perfil `agussantinelli/README.md`.
4. **Orden y consistencia con `agussantinelli/README.md`:**
   - Los proyectos terminados (`!status`) y los en curso (`status: "Work in Progress"`) se renderizan en grillas separadas.
   - Mantener el mismo orden 1 a 1 que en `C:\Users\Agus\Documents\Proyectos\agussantinelli\README.md`.
   - Al agregar un proyecto nuevo: actualizar el tipo unión `descriptionKey` en `Projects.tsx` y añadir su entrada en `en.projects.descriptions` y `es.projects.descriptions`.

---

## 🛠️ Reglas de Skills (`src/components/Skills.tsx`)

Las habilidades se organizan en **11 categorías** fijas para mantener el balance visual en grilla de 3 columnas:

1. **Languages & Core:** `TypeScript`, `JavaScript`, `Kotlin`, `C#`, `Java`, `Python`, `SQL`, `HTML`, `CSS`
2. **Backend & Infrastructure:** `Node.js`, `Fastify`, `Hono`, `Express`, `ASP.NET Core`, `Spring Boot`, `Jakarta EE`
3. **Frontend, Mobile & Desktop:** `React`, `Astro`, `Next.js`, `Angular`, `Jetpack Compose`, `React Native`, `WinUI 3`, `Blazor WASM`, `Windows Forms`
4. **Strategy, Architecture & Logic:** `Clean Architecture`, `MVVM`, `Minimal APIs`, `7-File Blueprint`, `Islands Architecture`, `Modular Monolith`, `Zod (Strict)`, `JWT / JWE (Auth)`, `OpenAPI (Swagger)`
5. **Databases & ORMs:** `PostgreSQL`, `MySQL`, `SQL Server`, `SQLite`, `Prisma`, `Drizzle ORM`, `EF Core`, `Hibernate`, `ADO.NET`
6. **Testing Ecosystem:** `Playwright (E2E)`, `Cypress (E2E)`, `Vitest`, `MSW`, `Testing Library`, `Jest`, `xUnit`, `Moq`, `pytest`, `JUnit`, `Mockito`, `Jasmine`, `Karma`
7. **UI & State:** `TanStack Query`, `Nanostores`, `Zustand`, `Material UI`, `CSS Modules`
8. **DevOps & Deployment:** `GitHub Actions`, `Docker`, `Maven`, `Railway`, `Vercel`, `SonarQube`
9. **Software Engineering:** `TDD`, `ATDD`, `BDD`, `Clean Code principles`
10. **Agile & Workflows:** `Kanban`, `Semantic Commits`, `Role Rotation`, `CI/CD pipelines`
11. **Computer Vision & AI:** `OpenCV`, `MediaPipe`, `NumPy`

- Al incorporar una nueva tecnología relevante en un proyecto **terminado**, agregarla en la categoría correspondiente de `Skills.tsx` (y mantenerla sincronizada con `agussantinelli/README.md`).
- **Exclusión de Work in Progress:** Salvo indicación en contrario del usuario, las tecnologías que pertenecen únicamente a proyectos en estado `Work in Progress` **no** se agregan al stack global de `Skills.tsx`.

---

## 🔄 Verificación y Estilo de Trabajo
- **Idioma de comunicación:** Español.
- **Verificación antes de cerrar cambios:** ejecutar `pnpm exec tsc --noEmit` (0 errores) y, antes de publicar, `pnpm run build`.
- **Commits:** mensajes concisos en español sin `Co-Authored-By`.
