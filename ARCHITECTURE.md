# ARCHITECTURE — MALEX 2.0

## Stack Técnico Acordado

* **Framework**: [Next.js](https://nextjs.org/) (App Router)
* **Librería UI**: [React](https://react.dev/)
* **Lenguaje**: [TypeScript](https://www.typescriptlang.org/) (modo estricto)
* **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
* **Animaciones UI**: [Motion](https://motion.dev/) (`motion`)
* **Iconografía**: [Lucide React](https://lucide.dev/)

## Adición Condicional de Dependencias

Las siguientes librerías y tecnologías se añadirán **únicamente cuando una especificación concreta lo requiera**:

* **React Hook Form & Zod**: Para la gestión y validación avanzada de formularios.
* **Resend**: Para el envío transaccional de correos desde Server Actions/API routes.
* **Playwright**: Para pruebas end-to-end (E2E).
* **GSAP**: Únicamente si una especificación futura de animación requiere capacidades más allá de CSS nativo y Motion.

## Principios Arquitectónicos y Limitaciones

* **Sin Infraestructura Innecesaria**: No incorporar servicios ni capas complejas no justificados.
* **Sin Base de Datos Inicial**: El sitio arrancará como una aplicación web estática/híbrida sin persistencia en base de datos.
* **Sin CMS Inicial**: Los contenidos residirán inicialmente en código/archivos de configuración locales definidos en la estructura del proyecto.
* **Server Components First**: Maximizar el uso de React Server Components para reducir el bundle mandado al cliente.
