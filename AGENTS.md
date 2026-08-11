<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# MALEX 2.0 — Operativa para Agentes de IA

Este documento sirve como índice operativo principal para cualquier agente de IA que trabaje en el repositorio de **MALEX 2.0**.

## Lecturas Obligatorias
Antes de realizar cualquier propuesta o modificación en la base de código, debes consultar la documentación del proyecto:

1. **Visión y Objetivos del Proyecto**: Leer [PROJECT.md](file:///c:/Users/ffran/OneDrive/Im%C3%A1genes/Documentos/MALEX%20MUSIC/PROJECT.md).
2. **Arquitectura y Stack Técnico**: Leer [ARCHITECTURE.md](file:///c:/Users/ffran/OneDrive/Im%C3%A1genes/Documentos/MALEX%20MUSIC/ARCHITECTURE.md).
3. **UI y Sistema de Diseño**: Consultar [docs/DESIGN_SYSTEM.md](file:///c:/Users/ffran/OneDrive/Im%C3%A1genes/Documentos/MALEX%20MUSIC/docs/DESIGN_SYSTEM.md).
4. **Criterios de Rendimiento**: Consultar [docs/PERFORMANCE.md](file:///c:/Users/ffran/OneDrive/Im%C3%A1genes/Documentos/MALEX%20MUSIC/docs/PERFORMANCE.md).
5. **Criterios de Accesibilidad**: Consultar [docs/ACCESSIBILITY.md](file:///c:/Users/ffran/OneDrive/Im%C3%A1genes/Documentos/MALEX%20MUSIC/docs/ACCESSIBILITY.md).

## Reglas de Desarrollo

* **TypeScript Estricto**: Todo el código nuevo o modificado debe pasar la verificación estricta de tipos sin excepciones (`tsc --noEmit`).
* **Mobile First**: Diseñar e implementar interfaces empezando por pantallas móviles y escalando a escritorio.
* **Control del Stack**: No cambiar el stack ni instalar nuevas dependencias sin autorización explícita del usuario. No instalar dependencias innecesarias o por comodidad.
* **Componentes React**: Preferir **Server Components** por defecto. Utilizar **Client Components** (`'use client'`) únicamente cuando se requiera interactividad o estado del navegador.
* **Animaciones**:
  * Usar CSS nativo en primera instancia para animaciones y transiciones simples.
  * Usar **Motion** (`motion`) para animaciones complejas de interfaz o transiciones interactivas.
  * Usar **GSAP** únicamente si una especificación futura explicita su necesidad.
  * Respetar siempre la preferencia del usuario `prefers-reduced-motion`.
* **Alcance Escrupuloso**: No realizar refactorizaciones no solicitadas ni cambios fuera del alcance definido para la tarea actual.

## Política Git
* **Protección de `main`**: Rama `main` protegida conceptualmente. Trabajar en ramas aisladas o Git worktrees para features o cambios no triviales.
* **Commits**: Permitidos tras verificación limpia (DoD). No incluir `.env`, secretos ni datos sensibles.
* **Push & Merge**: Requerida aprobación previa del usuario para `git push`. Sin merges automáticos a `main`. Prohibido `force push` (`--force` / `--force-with-lease`) y eliminación no autorizada de ramas remotas.
* Consultar la política completa en [.agents/rules/git.md](file:///c:/Users/ffran/OneDrive/Im%C3%A1genes/Documentos/MALEX%20MUSIC/.agents/rules/git.md).

## Definition of Done (DoD)

Para considerar completada cualquier tarea, se deben verificar y cumplir los siguientes puntos:

1. **TypeScript sin errores**: Ejecutar `npm run typecheck` (o `npx tsc --noEmit`) con 0 errores.
2. **ESLint sin errores**: Ejecutar `npm run lint` con 0 errores y 0 warnings bloqueantes.
3. **Build correcto**: Ejecutar `npm run build` confirmando que la compilación es exitosa.
4. **Consola limpia**: Sin errores ni advertencias visibles en la consola durante ejecución.
5. **Responsive comprobado**: Verificación visual y funcional en viewports móvil y desktop (cuando exista interfaz de usuario).
