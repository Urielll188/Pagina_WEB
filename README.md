# KERNO — Portal de Herramientas Open Source

Portal web curado de herramientas Open Source, stacks recomendados y referencia CLI para desarrolladores e Ingeniería en Computación, construido con **HTML5 semántico**, **CSS3**, **Bootstrap 5.3** y **JavaScript Vanilla**.

## Características principales

- **6 vistas dinámicas sin recarga**: *Inicio*, *Directorio*, *Stacks Curados*, *Nosotros*, *Historia* y *Encuesta de Satisfacción*.
- **Directorio con 2 modos de visualización**:
  - **Carrusel Showcase**: vista panorámica (información a la izquierda, mockup visual a la derecha) navegable con botones y flechas del teclado (`←` / `→`).
  - **Cuadrícula minimalista**: tarjetas limpias y responsivas.
- **Búsqueda instantánea (`Ctrl+K` / `⌘K` / `/`)** y filtros por categoría (*★ Más Descargadas*, *Editores & IDEs*, *Frontend & UI*, *Backend & APIs*, *Bases de Datos*, *DevOps & CLI*), ordenación y licencia Open Source.
- **Modal editorial de producto**: banner con gradiente de marca, vista previa UI estructurada, selector de gestor de paquetes (`winget`, `brew`, `npm`, `docker`, `pip`, `apt`, `cargo`), características clave, casos de uso y herramientas similares.
- **Constructor "Mi Stack" (Bootstrap Offcanvas)**: arma tu entorno personal y genera/descarga scripts instalables reales (`setup-kerno.ps1` para Windows y `setup-kerno.sh` para macOS/Linux), con persistencia en `localStorage` y enlaces compartibles (`#stack=...`).
- **Tema Claro / Oscuro** sincronizado con `data-bs-theme` y **100% responsivo** (celular, tablet y escritorio).

## Estructura del proyecto

```text
Proyecto_Final/
├── index.html          # Estructura HTML5 semántica y componentes Bootstrap 5.3
├── css/
│   └── styles.css      # Sistema de diseño Light/Dark, animaciones y responsividad
├── js/
│   ├── data.js         # Catálogo de 20 herramientas Open Source y Stacks Curados
│   └── app.js          # Lógica SPA, filtros, carrusel, modal, Mi Stack y encuesta
└── img/
    └── kerno-logo.svg  # Logotipo vectorial y favicon de KERNO
```

## Uso local

Abre `index.html` directamente en tu navegador o inicia un servidor estático local:

```bash
npx serve .
```

## Licencias

Todas las herramientas listadas pertenecen a sus respectivos autores y se distribuyen bajo licencias Open Source verificadas (MIT, Apache 2.0, GPL, MPL y equivalentes).
