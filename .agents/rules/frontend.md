# Reglas Frontend — MALEX 2.0

* **TypeScript**: Modo estricto activado sin excepciones (`noImplicitAny`, sin uso de `any`).
* **Server vs Client Components**: Priorizar siempre React Server Components. Añadir `'use client'` únicamente cuando el componente necesite estado, hooks del navegador o manejadores de eventos explícitos.
* **Imports**: Utilizar el alias configurado `@/*` para todos los imports de componentes y utilidades dentro de `src/`.
* **Estructura de Ficheros**: Mantener los componentes modulares y acotados en `src/`.
