/**
 * KERNO — Catálogo enriquecido de herramientas Open Source
 * Categorías:
 *  - Editores & IDEs
 *  - Frontend & UI
 *  - Backend & APIs
 *  - Bases de Datos
 *  - DevOps & CLI
 */

const TOOLS_DATA = [
  // =========================================================================
  // Editores & IDEs
  // =========================================================================
  {
    id: "vscode",
    name: "Visual Studio Code",
    version: "v1.98",
    category: "Editores & IDEs",
    license: "MIT",
    stars: "170k",
    language: { name: "TypeScript", color: "#3178c6" },
    brandColor: "#007ACC",
    installCmd: "winget install Microsoft.VisualStudioCode",
    installOptions: [
      { manager: "winget", cmd: "winget install Microsoft.VisualStudioCode" },
      { manager: "brew", cmd: "brew install --cask visual-studio-code" },
      { manager: "apt", cmd: "sudo apt install code" }
    ],
    description:
      "Editor de código extensible con depuración integrada, soporte nativo para Git, IntelliSense y un vasto ecosistema de extensiones.",
    highlights: [
      "Depurador multi-lenguaje y terminal integrado listos de serie",
      "Protocolo LSP nativo y desarrollo remoto vía SSH o Dev Containers",
      "Ecosistema con más de 50,000 extensiones para cualquier stack"
    ],
    useCases: [
      "Desarrollo full-stack en equipos multidisciplinarios",
      "Depuración paso a paso de Node.js, Python, C++ y Go",
      "Entornos reproducibles con Dev Containers en Docker"
    ],
    tags: ["IDE", "TypeScript", "Extensiones"],
    docsUrl: "https://code.visualstudio.com/docs",
    repoUrl: "https://github.com/microsoft/vscode",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 3.5L21 5.8v12.4l-4.5 2.3L7 12l9.5-8.5z"/><path d="M3 8.5l4 3.5-4 3.5"/><path d="M16.5 3.5v17"/></svg>`
  },
  {
    id: "neovim",
    name: "Neovim",
    version: "v0.10.4",
    category: "Editores & IDEs",
    license: "Apache 2.0",
    stars: "88.5k",
    language: { name: "C", color: "#555555" },
    brandColor: "#57A143",
    installCmd: "brew install neovim",
    installOptions: [
      { manager: "brew", cmd: "brew install neovim" },
      { manager: "winget", cmd: "winget install Neovim.Neovim" },
      { manager: "apt", cmd: "sudo apt install neovim" }
    ],
    description:
      "Editor modal basado en Vim enfocado en extensibilidad con Lua, cliente LSP nativo, Tree-sitter y ejecución asíncrona.",
    highlights: [
      "Configuración y plugins en LuaJIT con arranque en milisegundos",
      "Cliente LSP y análisis sintáctico incremental Tree-sitter integrados",
      "Arquitectura cliente-servidor embebible en cualquier terminal o UI"
    ],
    useCases: [
      "Edición ultrarrápida 100% teclado en sesiones SSH y tmux",
      "Entornos de bajo consumo RAM en servidores o laptops ligeras",
      "Personalización profunda del flujo de desarrollo con Lua"
    ],
    tags: ["Terminal", "Lua", "LSP"],
    docsUrl: "https://neovim.io/doc/",
    repoUrl: "https://github.com/neovim/neovim",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4l4 2v14l-4-2V4z"/><path d="M19 4l-4 2v14l4-2V4z"/><path d="M9 6l6 12"/></svg>`
  },
  {
    id: "zed",
    name: "Zed",
    version: "v0.178",
    category: "Editores & IDEs",
    license: "GPL-3.0",
    stars: "58.2k",
    language: { name: "Rust", color: "#dea584" },
    brandColor: "#F97316",
    installCmd: "curl -f https://zed.dev/install.sh | sh",
    installOptions: [
      { manager: "curl", cmd: "curl -f https://zed.dev/install.sh | sh" },
      { manager: "brew", cmd: "brew install --cask zed" }
    ],
    description:
      "Editor de código de alto rendimiento escrito en Rust con renderizado acelerado por GPU, edición colaborativa y soporte LSP integrado.",
    highlights: [
      "Renderizado a 120 FPS mediante motor GPUI propio en Rust",
      "Colaboración en tiempo real nativa con canales y buffers compartidos",
      "Aprovechamiento multi-núcleo para búsqueda global instantánea"
    ],
    useCases: [
      "Pair programming remoto de baja latencia con voz y pantalla",
      "Monorepos masivos donde editores Electron presentan lag",
      "Desarrollo en Rust, TypeScript y Go con LSP nativo"
    ],
    tags: ["Rust", "GPU", "Colaborativo"],
    docsUrl: "https://zed.dev/docs",
    repoUrl: "https://github.com/zed-industries/zed",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 8.5h9l-9 7h9"/></svg>`
  },
  {
    id: "helix",
    name: "Helix",
    version: "v25.01",
    category: "Editores & IDEs",
    license: "MPL-2.0",
    stars: "37.4k",
    language: { name: "Rust", color: "#dea584" },
    brandColor: "#A855F7",
    installCmd: "cargo install --locked helix-term",
    installOptions: [
      { manager: "cargo", cmd: "cargo install --locked helix-term" },
      { manager: "brew", cmd: "brew install helix" },
      { manager: "winget", cmd: "winget install Helix.Helix" }
    ],
    description:
      "Editor modal post-moderno en terminal con selección múltiple, resaltado sintáctico Tree-sitter y configuración mínima lista para usar.",
    highlights: [
      "Modelo selección-primero inspirado en Kakoune con múltiples cursores",
      "LSP, buscador difuso y Tree-sitter funcionales sin plugins externos",
      "Binario único en Rust con configuración declarativa en TOML"
    ],
    useCases: [
      "Refactorización masiva mediante selecciones múltiples estructurales",
      "Desarrolladores que buscan velocidad modal sin mantener plugins",
      "Edición rápida en terminales Linux/macOS/Windows"
    ],
    tags: ["Modal", "Rust", "Tree-sitter"],
    docsUrl: "https://docs.helix-editor.com/",
    repoUrl: "https://github.com/helix-editor/helix",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4c4 4 8 4 12 0"/><path d="M6 20c4-4 8-4 12 0"/><path d="M6 4v16"/><path d="M18 4v16"/><path d="M6 12h12"/></svg>`
  },

  // =========================================================================
  // Frontend & UI
  // =========================================================================
  {
    id: "vite",
    name: "Vite",
    version: "v6.2",
    category: "Frontend & UI",
    license: "MIT",
    stars: "72.1k",
    language: { name: "TypeScript", color: "#3178c6" },
    brandColor: "#BD34FE",
    installCmd: "npm create vite@latest",
    installOptions: [
      { manager: "npm", cmd: "npm create vite@latest" },
      { manager: "pnpm", cmd: "pnpm create vite" },
      { manager: "bun", cmd: "bun create vite" }
    ],
    description:
      "Empaquetador y servidor de desarrollo frontend basado en ESM nativo con recarga en caliente (HMR) instantánea y builds optimizados.",
    highlights: [
      "Arranque instantáneo en frío sirviendo módulos ES sin empaquetar",
      "Sistema universal de plugins compatible con Rollup para producción",
      "Soporte integrado para TypeScript, JSX, CSS Modules y WebAssembly"
    ],
    useCases: [
      "SPAs modernas con React, Vue, Svelte o Vanilla TypeScript",
      "Librerías de componentes con builds ESM/CJS optimizados",
      "Prototipado rápido con recarga HMR en milisegundos"
    ],
    tags: ["Bundler", "ESM", "HMR"],
    docsUrl: "https://vite.dev/guide/",
    repoUrl: "https://github.com/vitejs/vite",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5L12 20.5L20 5.5" stroke="#BD34FE"/><path d="M13.5 3L8.5 12.5H12.5L11 19L16.5 9.5H12.5L13.5 3Z" stroke="#FFEA83" fill="#FFEA83" fill-opacity="0.2"/></svg>`
  },
  {
    id: "react",
    name: "React",
    version: "v19.1",
    category: "Frontend & UI",
    license: "MIT",
    stars: "234k",
    language: { name: "JavaScript", color: "#f1e05a" },
    brandColor: "#61DAFB",
    installCmd: "npm install react react-dom",
    installOptions: [
      { manager: "npm", cmd: "npm install react react-dom" },
      { manager: "pnpm", cmd: "pnpm add react react-dom" },
      { manager: "bun", cmd: "bun add react react-dom" }
    ],
    description:
      "Biblioteca declarativa para construir interfaces de usuario mediante componentes reutilizables, hooks y renderizado en cliente o servidor.",
    highlights: [
      "React Server Components y acciones asíncronas para apps full-stack",
      "Renderizado concurrente con transiciones fluidas sin bloquear la UI",
      "Ecosistema masivo de librerías UI, testing y frameworks meta"
    ],
    useCases: [
      "Aplicaciones web interactivas con estado complejo y dashboards",
      "Sistemas de diseño compartidos entre web y móvil (React Native)",
      "Productos SaaS con renderizado híbrido SSR/CSR"
    ],
    tags: ["UI", "Componentes", "JSX"],
    docsUrl: "https://react.dev/learn",
    repoUrl: "https://github.com/facebook/react",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/></svg>`
  },
  {
    id: "astro",
    name: "Astro",
    version: "v5.5",
    category: "Frontend & UI",
    license: "MIT",
    stars: "50.1k",
    language: { name: "TypeScript", color: "#3178c6" },
    brandColor: "#FF5D01",
    installCmd: "npm create astro@latest",
    installOptions: [
      { manager: "npm", cmd: "npm create astro@latest" },
      { manager: "pnpm", cmd: "pnpm create astro" },
      { manager: "bun", cmd: "bun create astro" }
    ],
    description:
      "Framework web orientado a contenido con arquitectura de islas, envío de cero JavaScript por defecto e integración con múltiples librerías UI.",
    highlights: [
      "Hidratación parcial por islas para tiempos de carga mínimos (100 Lighthouse)",
      "Content Collections tipadas para Markdown, MDX y fuentes externas",
      "Compatible simultáneamente con React, Vue, Svelte y Solid"
    ],
    useCases: [
      "Portales de documentación técnica, blogs y sitios editoriales",
      "Landing pages de marketing con Core Web Vitals perfectos",
      "Catálogos e-commerce con SEO crítico y renderizado en Edge"
    ],
    tags: ["SSG", "Islands", "Rendimiento"],
    docsUrl: "https://docs.astro.build/",
    repoUrl: "https://github.com/withastro/astro",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l6.5 15h-3.8l-2.7-6.5L9.3 18H5.5L12 3z"/><path d="M9.5 19.5c1.5 1.5 3.5 1.5 5 0"/></svg>`
  },
  {
    id: "tailwind-css",
    name: "Tailwind CSS",
    version: "v4.1",
    category: "Frontend & UI",
    license: "MIT",
    stars: "86.4k",
    language: { name: "TypeScript", color: "#3178c6" },
    brandColor: "#38BDF8",
    installCmd: "npm install tailwindcss @tailwindcss/cli",
    installOptions: [
      { manager: "npm", cmd: "npm install tailwindcss @tailwindcss/cli" },
      { manager: "pnpm", cmd: "pnpm add tailwindcss @tailwindcss/vite" },
      { manager: "bun", cmd: "bun add tailwindcss" }
    ],
    description:
      "Framework CSS utility-first que compila únicamente las clases utilizadas para diseñar interfaces responsivas de forma consistente y rápida.",
    highlights: [
      "Motor Oxide en Rust con compilación incremental en microsegundos",
      "Variables CSS nativas y diseño responsive directamente en utilidades",
      "Tree-shaking automático que genera hojas CSS mínimas en producción"
    ],
    useCases: [
      "Construcción acelerada de interfaces consistentes sin CSS muerto",
      "Sistemas de diseño escalables con tokens y modo oscuro nativo",
      "Equipos frontend que evitan colisiones globales de nombres CSS"
    ],
    tags: ["CSS", "Utility-First", "Diseño"],
    docsUrl: "https://tailwindcss.com/docs",
    repoUrl: "https://github.com/tailwindlabs/tailwindcss",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10c1-3 3.5-4 6-3 2.5 1 4 3 6 2-1 3-3.5 4-6 3-2.5-1-4-3-6-2z"/><path d="M4 16c1-3 3.5-4 6-3 2.5 1 4 3 6 2-1 3-3.5 4-6 3-2.5-1-4-3-6-2z"/></svg>`
  },

  // =========================================================================
  // Backend & APIs
  // =========================================================================
  {
    id: "fastapi",
    name: "FastAPI",
    version: "v0.115",
    category: "Backend & APIs",
    license: "MIT",
    stars: "83.2k",
    language: { name: "Python", color: "#3572A5" },
    brandColor: "#009688",
    installCmd: "pip install \"fastapi[standard]\"",
    installOptions: [
      { manager: "pip", cmd: "pip install \"fastapi[standard]\"" },
      { manager: "uv", cmd: "uv add fastapi --extra standard" },
      { manager: "poetry", cmd: "poetry add \"fastapi[standard]\"" }
    ],
    description:
      "Framework web asíncrono para Python basado en tipado estándar con validación automática vía Pydantic y documentación OpenAPI interactiva.",
    highlights: [
      "Generación automática de Swagger UI y ReDoc a partir de type hints",
      "Alto rendimiento ASGI sobre Starlette con inyección de dependencias",
      "Serialización y validación de datos ultrarrápida con Pydantic v2 (Rust)"
    ],
    useCases: [
      "Microservicios REST y APIs de inferencia para modelos de IA/ML",
      "Backends Python con contratos OpenAPI estrictos y tipados",
      "Servicios asíncronos con WebSockets y tareas en segundo plano"
    ],
    tags: ["Python", "OpenAPI", "ASGI"],
    docsUrl: "https://fastapi.tiangolo.com/",
    repoUrl: "https://github.com/fastapi/fastapi",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M13 7l-4.5 6H12l-1 4 4.5-6H12l1-4z"/></svg>`
  },
  {
    id: "nodejs",
    name: "Node.js",
    version: "v22 LTS",
    category: "Backend & APIs",
    license: "MIT",
    stars: "110k",
    language: { name: "C++", color: "#f34b7d" },
    brandColor: "#5FA04E",
    installCmd: "winget install OpenJS.NodeJS.LTS",
    installOptions: [
      { manager: "winget", cmd: "winget install OpenJS.NodeJS.LTS" },
      { manager: "brew", cmd: "brew install node@22" },
      { manager: "docker", cmd: "docker run -it --rm node:22-alpine" }
    ],
    description:
      "Entorno de ejecución JavaScript multiplataforma construido sobre el motor V8 con modelo de E/S asíncrono orientado a eventos.",
    highlights: [
      "Soporte nativo para ESM, fetch, test runner y stripping de TypeScript",
      "Event loop no bloqueante ideal para microservicios y APIs en tiempo real",
      "Acceso al registro de paquetes npm más grande del ecosistema"
    ],
    useCases: [
      "APIs REST/GraphQL, BFFs y servidores WebSocket de alta concurrencia",
      "Herramientas CLI, bundlers y scripts de automatización DevOps",
      "Renderizado SSR para aplicaciones full-stack en JavaScript/TypeScript"
    ],
    tags: ["JavaScript", "Runtime", "V8"],
    docsUrl: "https://nodejs.org/docs/latest/api/",
    repoUrl: "https://github.com/nodejs/node",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2.5 20.5 7.25 20.5 16.75 12 21.5 3.5 16.75 3.5 7.25"/><path d="M9.5 15V9l5 6V9"/></svg>`
  },
  {
    id: "hoppscotch",
    name: "Hoppscotch",
    version: "v2025.2",
    category: "Backend & APIs",
    license: "MIT",
    stars: "70.4k",
    language: { name: "TypeScript", color: "#3178c6" },
    brandColor: "#31C48D",
    installCmd: "docker run -p 3000:3000 hoppscotch/hoppscotch",
    installOptions: [
      { manager: "docker", cmd: "docker run -p 3000:3000 hoppscotch/hoppscotch" },
      { manager: "npm", cmd: "npm install -g @hoppscotch/cli" },
      { manager: "brew", cmd: "brew install --cask hoppscotch" }
    ],
    description:
      "Cliente ligero de desarrollo y pruebas de APIs con soporte para REST, GraphQL, WebSockets, gRPC, colecciones y entornos.",
    highlights: [
      "Alternativa open source ultra-ligera y autoalojable frente a Postman",
      "Scripts pre-request, tests automatizados y CLI para pipelines CI/CD",
      "Soporte nativo para GraphQL introspection, SSE y WebSockets"
    ],
    useCases: [
      "Depuración rápida de endpoints REST y GraphQL sin cuentas cerradas",
      "Colecciones compartidas de pruebas de integración en repositorios Git",
      "Ejecución de suites de prueba API desde CI/CD con Hoppscotch CLI"
    ],
    tags: ["API Client", "REST", "GraphQL"],
    docsUrl: "https://docs.hoppscotch.io/",
    repoUrl: "https://github.com/hoppscotch/hoppscotch",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16"/><path d="M14 6l6 6-6 6"/><circle cx="7" cy="12" r="2.5"/></svg>`
  },
  {
    id: "hono",
    name: "Hono",
    version: "v4.7",
    category: "Backend & APIs",
    license: "MIT",
    stars: "23.8k",
    language: { name: "TypeScript", color: "#3178c6" },
    brandColor: "#E36002",
    installCmd: "npm create hono@latest",
    installOptions: [
      { manager: "npm", cmd: "npm create hono@latest" },
      { manager: "pnpm", cmd: "pnpm create hono" },
      { manager: "bun", cmd: "bun create hono" }
    ],
    description:
      "Framework web ultrarrápido basado en Web Standards compatible con Node.js, Bun, Deno y runtimes Edge con soporte completo para TypeScript.",
    highlights: [
      "Cero dependencias externas y router RegExp de latencia mínima",
      "Cliente RPC tipado de extremo a extremo compartido entre cliente y API",
      "Un mismo código corre en Cloudflare Workers, Deno, Bun y Node.js"
    ],
    useCases: [
      "APIs desplegadas en Edge con cold-start cercano a cero",
      "Microservicios ligeros en TypeScript con validación Zod/Valibot",
      "Gateways y proxies HTTP de alto rendimiento"
    ],
    tags: ["Edge", "TypeScript", "HTTP"],
    docsUrl: "https://hono.dev/docs/",
    repoUrl: "https://github.com/honojs/hono",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c2.5 3 5 5.5 5 9.5a5 5 0 1 1-10 0c0-2 1-4 2.5-5.5 0 2 1 3 2 3.5-.5-2.5-.5-5 .5-7.5z"/></svg>`
  },

  // =========================================================================
  // Bases de Datos
  // =========================================================================
  {
    id: "postgresql",
    name: "PostgreSQL",
    version: "v17.4",
    category: "Bases de Datos",
    license: "PostgreSQL",
    stars: "17.2k",
    language: { name: "C", color: "#555555" },
    brandColor: "#336791",
    installCmd: "docker run -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres",
    installOptions: [
      { manager: "docker", cmd: "docker run -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres" },
      { manager: "brew", cmd: "brew install postgresql@17" },
      { manager: "apt", cmd: "sudo apt install postgresql" }
    ],
    description:
      "Sistema gestor de bases de datos relacional-objeto con cumplimiento ACID, soporte avanzado de JSONB, índices extensibles y SQL estándar.",
    highlights: [
      "Extensiones de nivel producción como PostGIS, pgvector y TimescaleDB",
      "Control de concurrencia MVCC, replicación lógica y particionamiento",
      "Índices GIN/GiST para búsqueda de texto completo y documentos JSONB"
    ],
    useCases: [
      "Sistemas transaccionales críticos (fintech, SaaS, ERP)",
      "Búsqueda vectorial con pgvector para aplicaciones con embeddings IA",
      "Datos geoespaciales avanzados mediante PostGIS"
    ],
    tags: ["SQL", "ACID", "JSONB"],
    docsUrl: "https://www.postgresql.org/docs/",
    repoUrl: "https://github.com/postgres/postgres",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"/><path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"/></svg>`
  },
  {
    id: "sqlite",
    name: "SQLite",
    version: "v3.49",
    category: "Bases de Datos",
    license: "Dominio Público",
    stars: "7.6k",
    language: { name: "C", color: "#555555" },
    brandColor: "#0F80CC",
    installCmd: "brew install sqlite",
    installOptions: [
      { manager: "brew", cmd: "brew install sqlite" },
      { manager: "winget", cmd: "winget install SQLite.SQLite" },
      { manager: "apt", cmd: "sudo apt install sqlite3" }
    ],
    description:
      "Motor SQL embebido sin servidor que almacena la base de datos completa en un único archivo multiplataforma con transacciones ACID.",
    highlights: [
      "Cero configuración y despliegue en un solo archivo binario portable",
      "Modo WAL de alta velocidad para lecturas concurrentes y apps local-first",
      "Búsqueda de texto completo FTS5 y funciones JSON integradas"
    ],
    useCases: [
      "Aplicaciones móviles, de escritorio y software local-first",
      "Entornos de pruebas unitarias e integración sin servidores externos",
      "Sitios web y APIs ligeras con replicación en Edge"
    ],
    tags: ["Embebida", "SQL", "Local-First"],
    docsUrl: "https://www.sqlite.org/docs.html",
    repoUrl: "https://github.com/sqlite/sqlite",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8 9h8"/><path d="M8 13h5"/><path d="M15 15l3 3"/></svg>`
  },
  {
    id: "supabase",
    name: "Supabase",
    version: "v2.19",
    category: "Bases de Datos",
    license: "Apache 2.0",
    stars: "80.5k",
    language: { name: "TypeScript", color: "#3178c6" },
    brandColor: "#3ECF8E",
    installCmd: "npx supabase init && npx supabase start",
    installOptions: [
      { manager: "npm", cmd: "npx supabase init && npx supabase start" },
      { manager: "brew", cmd: "brew install supabase/tap/supabase" },
      { manager: "docker", cmd: "git clone --depth 1 https://github.com/supabase/supabase" }
    ],
    description:
      "Plataforma Backend-as-a-Service basada en PostgreSQL que provee APIs automáticas, autenticación, almacenamiento y suscripciones en tiempo real.",
    highlights: [
      "Seguridad a nivel de fila (RLS) integrada directamente con Auth JWT",
      "APIs REST/GraphQL instantáneas y Edge Functions autoalojables",
      "Entorno local completo en Docker con Studio visual y migraciones SQL"
    ],
    useCases: [
      "MVPs y productos SaaS con autenticación y base relacional en minutos",
      "Apps colaborativas que requieren cambios en tiempo real vía WebSockets",
      "Alternativa open source a Firebase sin vendor lock-in"
    ],
    tags: ["PostgreSQL", "BaaS", "Realtime"],
    docsUrl: "https://supabase.com/docs",
    repoUrl: "https://github.com/supabase/supabase",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3L5.5 13.5H12L11 21l7.5-10.5H12L13 3z"/></svg>`
  },
  {
    id: "duckdb",
    name: "DuckDB",
    version: "v1.2",
    category: "Bases de Datos",
    license: "MIT",
    stars: "28.1k",
    language: { name: "C++", color: "#f34b7d" },
    brandColor: "#FACC15",
    installCmd: "pip install duckdb",
    installOptions: [
      { manager: "pip", cmd: "pip install duckdb" },
      { manager: "brew", cmd: "brew install duckdb" },
      { manager: "winget", cmd: "winget install DuckDB.cli" }
    ],
    description:
      "Base de datos analítica OLAP embebida en proceso optimizada para consultas vectorizadas rápidas sobre Parquet, CSV y JSON.",
    highlights: [
      "Consultas SQL directas sobre archivos Parquet y S3 sin ETL previo",
      "Motor columnar vectorizado con integración nativa en Python y R",
      "Ejecución en memoria o en archivo local sin clústeres distribuidos"
    ],
    useCases: [
      "Análisis exploratorio de datasets gigabyte en notebooks Python",
      "Pipelines ETL ligeros y transformación de archivos Parquet/CSV",
      "Analítica embebida en el navegador mediante DuckDB-Wasm"
    ],
    tags: ["OLAP", "Analytics", "Parquet"],
    docsUrl: "https://duckdb.org/docs/",
    repoUrl: "https://github.com/duckdb/duckdb",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="12" r="5.5"/><path d="M15.5 10.5H20a1.5 1.5 0 0 1 0 3h-4.5"/><circle cx="10" cy="12" r="1.5" fill="currentColor"/></svg>`
  },

  // =========================================================================
  // DevOps & CLI
  // =========================================================================
  {
    id: "docker",
    name: "Docker",
    version: "v28.0",
    category: "DevOps & CLI",
    license: "Apache 2.0",
    stars: "69.6k",
    language: { name: "Go", color: "#00ADD8" },
    brandColor: "#2496ED",
    installCmd: "winget install Docker.DockerDesktop",
    installOptions: [
      { manager: "winget", cmd: "winget install Docker.DockerDesktop" },
      { manager: "brew", cmd: "brew install --cask docker" },
      { manager: "apt", cmd: "sudo apt install docker.io docker-compose-v2" }
    ],
    description:
      "Plataforma de contenedores para empaquetar, distribuir y ejecutar aplicaciones junto con sus dependencias en entornos aislados y reproducibles.",
    highlights: [
      "Imágenes OCI reproducibles con caché por capas y builds multi-stage",
      "Orquestación local declarativa de stacks completos con Docker Compose",
      "Aislamiento consistente entre desarrollo, CI/CD y producción"
    ],
    useCases: [
      "Levantar bases de datos y colas locales en segundos con Compose",
      "Eliminar el problema de 'en mi máquina sí funciona' en equipos",
      "Empaquetado estándar de microservicios para despliegue en la nube"
    ],
    tags: ["Contenedores", "CI/CD", "Infraestructura"],
    docsUrl: "https://docs.docker.com/",
    repoUrl: "https://github.com/moby/moby",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 13h15.5c1 0 2.5-.5 2.5-2 0 5-3.5 8-9.5 8C6 19 3 16.5 3 13z"/><rect x="6" y="9" width="3" height="3"/><rect x="10" y="9" width="3" height="3"/><rect x="14" y="9" width="3" height="3"/><rect x="10" y="5.5" width="3" height="3"/></svg>`
  },
  {
    id: "git",
    name: "Git",
    version: "v2.49",
    category: "DevOps & CLI",
    license: "GPL-2.0",
    stars: "54.2k",
    language: { name: "C", color: "#555555" },
    brandColor: "#F05032",
    installCmd: "winget install Git.Git",
    installOptions: [
      { manager: "winget", cmd: "winget install Git.Git" },
      { manager: "brew", cmd: "brew install git" },
      { manager: "apt", cmd: "sudo apt install git" }
    ],
    description:
      "Sistema distribuido de control de versiones diseñado para gestionar historial de código, ramificación rápida y colaboración a cualquier escala.",
    highlights: [
      "Integridad criptográfica SHA del historial y trabajo 100% offline",
      "Ramas ligeras, rebase interactivo, bisect y worktrees paralelos",
      "Base universal de flujos Pull Request, GitOps y CI/CD"
    ],
    useCases: [
      "Control de versiones colaborativo desde proyectos académicos hasta kernels",
      "Búsqueda binaria de regresiones en historial con git bisect",
      "Automatización de despliegues y auditoría con GitOps"
    ],
    tags: ["VCS", "CLI", "Colaboración"],
    docsUrl: "https://git-scm.com/doc",
    repoUrl: "https://github.com/git/git",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="6" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="10" r="2"/><path d="M7 8v8"/><path d="M9 6h4a4 4 0 0 1 4 4"/></svg>`
  },
  {
    id: "linux",
    name: "Linux",
    version: "v6.13",
    category: "DevOps & CLI",
    license: "GPL-2.0",
    stars: "191k",
    language: { name: "C", color: "#555555" },
    brandColor: "#FCC624",
    installCmd: "wsl --install -d Ubuntu",
    installOptions: [
      { manager: "wsl", cmd: "wsl --install -d Ubuntu" },
      { manager: "docker", cmd: "docker run -it --rm ubuntu:24.04 bash" }
    ],
    description:
      "Núcleo de sistema operativo de código abierto que impulsa servidores, contenedores, infraestructura en la nube y entornos de desarrollo.",
    highlights: [
      "Namespaces, cgroups y eBPF como base de contenedores y observabilidad",
      "Estándar indiscutible en infraestructura cloud, servidores y sistemas embebidos",
      "Ecosistema POSIX con shell scripting, systemd y herramientas GNU"
    ],
    useCases: [
      "Servidores de producción, clústeres cloud y entornos WSL2",
      "Programación de sistemas, redes, seguridad y kernel hacking",
      "Automatización de tareas con Bash, awk, sed y systemd"
    ],
    tags: ["Kernel", "POSIX", "Servidores"],
    docsUrl: "https://docs.kernel.org/",
    repoUrl: "https://github.com/torvalds/linux",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9l3 3-3 3"/><path d="M12 15h5"/></svg>`
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    version: "v1.32",
    category: "DevOps & CLI",
    license: "Apache 2.0",
    stars: "114k",
    language: { name: "Go", color: "#00ADD8" },
    brandColor: "#326CE5",
    installCmd: "brew install kubectl",
    installOptions: [
      { manager: "brew", cmd: "brew install kubectl" },
      { manager: "winget", cmd: "winget install Kubernetes.kubectl" },
      { manager: "docker", cmd: "brew install kind && kind create cluster" }
    ],
    description:
      "Orquestador de contenedores para automatizar el despliegue, escalado horizontal, autocuración y gestión declarativa de cargas en producción.",
    highlights: [
      "Estado deseado declarativo con rollouts sin caída y autocuración",
      "API extensible mediante CRDs y operadores para infraestructura compleja",
      "Escalado automático horizontal (HPA) y descubrimiento de servicios"
    ],
    useCases: [
      "Arquitecturas de microservicios con alta disponibilidad multi-zona",
      "Despliegues declarativos GitOps con ArgoCD o Flux",
      "Orquestación de trabajos batch y cargas GPU de Machine Learning"
    ],
    tags: ["Orquestación", "Cloud Native", "Clusters"],
    docsUrl: "https://kubernetes.io/docs/home/",
    repoUrl: "https://github.com/kubernetes/kubernetes",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2.5 19.5 6.2 21.3 14.3 16.1 20.8 7.9 20.8 2.7 14.3 4.5 6.2"/><circle cx="12" cy="12" r="2.5"/><path d="M12 9.5V5"/><path d="M14.2 13.2l3.8 2.3"/><path d="M9.8 13.2L6 15.5"/></svg>`
  }
];

/**
 * Colecciones temáticas curadas para la vista "Stacks Curados"
 */
const CURATED_STACKS = [
  {
    id: "fullstack-moderno",
    title: "Stack Full-Stack Moderno",
    badge: "Web & Product",
    accent: "#38BDF8",
    description:
      "Arquitectura web rápida y tipada de extremo a extremo: interfaz reactiva con HMR instantáneo, estilos utility-first y backend PostgreSQL en tiempo real.",
    toolIds: ["vscode", "vite", "react", "tailwind-css", "supabase"]
  },
  {
    id: "linux-terminal",
    title: "Entorno Linux & Terminal",
    badge: "Keyboard-First",
    accent: "#34D399",
    description:
      "Flujo de ingeniería sin distracciones centrado en terminal: edición modal ultrarrápida, control de versiones distribuido y contenedores reproducibles.",
    toolIds: ["linux", "neovim", "helix", "git", "docker"]
  },
  {
    id: "backend-alto-rendimiento",
    title: "Backend Alto Rendimiento",
    badge: "APIs & Cloud Native",
    accent: "#A855F7",
    description:
      "Servicios asíncronos de baja latencia, validación estricta, analítica OLAP embebida, pruebas de API y despliegue escalable en clústeres.",
    toolIds: ["fastapi", "hono", "postgresql", "duckdb", "hoppscotch", "kubernetes"]
  }
];
