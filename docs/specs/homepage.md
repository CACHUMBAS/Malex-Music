# Especificación Técnica y Funcional: Homepage — MALEX MUSIC

Documento de especificación definitiva para la implementación de la Homepage (`/`) de **MALEX MUSIC**.

> **Regla de Desarrollo**: Toda implementación posterior de la portada debe seguir de manera estricta las directrices de este documento, respetando el [Sistema de Diseño](../DESIGN_SYSTEM.md), la [Arquitectura UX](../UX.md) y los [Criterios de Rendimiento](../PERFORMANCE.md).

---

## 1. Objetivo de la Homepage

La Homepage debe transmitir en los primeros 3 segundos de carga una propuesta clara y diferenciada:

> **Un artista profesional que además enseña música.**

### Lo que DEBE transmitir
* **Experiencia y Solidez**: Más de 20 años en escenarios, estudio y docencia.
* **Energía y Pasión**: La vitalidad del ritmo en vivo, la percusión y el dinamismo musical.
* **Calidez y Cercanía**: Un aprendizaje personalizado, humano, sin rigideces académicas.
* **Estética Cinematográfica**: Fondos oscuros, fotografía real de alto contraste, tipografía editorial y movimiento rítmico.

### Lo que DEBE evitar
* Aspecto de academia genérica o plantilla escolar.
* Estructuras corporativas frías o agresividad comercial.
* Saturación de efectos visuales que degraden el rendimiento.
* Imágenes de stock como protagonistas.

---

## 2. Conversión Principal y Llamadas a la Acción (CTAs)

### Llamadas a la Acción de la Homepage (Versión 1)

| Jerarquía | Texto del CTA | Acción / Destino | Ubicación en Portada |
|---|---|---|---|
| **CTA Primario** | `Quiero probar una clase` | Navegación directa a `/contacto` (Sin modal en V1) | Header, Hero, Hub de Clases, CTA Final |
| **CTA Secundario** | `Hablar con Malex` | Enlace directo a WhatsApp (`TODO: Número por confirmar`) | Hero, Header (mobile/tablet), Contacto |
| **CTA Exploratorio** | `Conocer a Malex` / `Ver clases` | Scroll o navegación interior (`/malex`, `/clases`) | Hero, Storytelling Teaser |

> **Nota para V1**: El CTA primario navegará de forma directa a `/contacto`. No se implementará modal de reserva en la V1. El CTA secundario conducirá a WhatsApp cuando el número oficial esté confirmado (`TODO`).

---

## 3. Secuencia de Secciones de la Homepage

La portada se estructura conceptualmente en una secuencia narrativa y de conversión de 13 bloques:

```text
 1. Header / Navigation
 2. Hero Section
 3. Barra de Autoridad / Credibilidad
 4. Hub de Clases (Batería & Cajón)
 5. Propuesta de Valor / Experiencia Humana
 6. Metodología
 7. Servicios Profesionales (Producción & Grabación)
 8. Historia Breve de Malex (Storytelling Teaser)
 9. Testimonios & Prueba Social
10. Galería Narrativa & Media Showcase
11. CTA Final Inmersivo
12. Sección de Contacto Rápido
13. Footer
```

> **Flexibilidad de Agrupación Visual**: Los 13 bloques representan la arquitectura narrativa y conceptual del sitio. Durante la implementación no es obligatorio presentar 13 bloques visualmente aislados; se pueden agrupar secciones adyacentes (por ejemplo: *Propuesta de Valor + Metodología*, o *CTA Final + Contacto*) para optimizar el ritmo visual, la fluidez y la continuidad de lectura, sin eliminar ningún contenido especificado.

---

## 4. Especificación Detallada por Sección

---

### 4.1 Header / Navigation

* **Objetivo**: Garantizar navegación ágil, identidad clara y acceso constante a la conversión.
* **Composición Desktop (`lg` o cuando el espacio real del contenido lo permita)**:
  * *Izquierda*: Logo `MALEX MUSIC` (`text-xl`, `font-bold`, enlace a `/`).
  * *Centro*: Links a `/clases`, `/produccion-musical`, `/grabacion-percusion`, `/malex`, `/galeria`.
  * *Derecha*: Icono WhatsApp (`TODO: Número`) + Botón Primario **`Quiero probar una clase`** (`--color-brand` background, texto oscuro `#0A0A0A`, enlace a `/contacto`).
* **Composición Mobile y Tablet**:
  * Menú compacto: Logo + Botón WhatsApp + Menú hamburguesa / overlay.
  * Menú Full-Screen / Overlay: Fondo `--color-surface-elevated` (`#1C1C1C`), enlaces navegables claros y botón **`Quiero probar una clase`** fijado al pie (enlace a `/contacto`).
* **Comportamiento Responsive**: El breakpoint de transición entre menú hamburguesa y navegación inline responderá a la densidad real del contenido y espacio disponible, manteniendo el menú hamburguesa en mobile y tablet por defecto.
* **Comportamiento Scroll**: Sticky header con desenfoque de fondo (`backdrop-filter: blur(12px)` + `--color-background` al 85% de opacidad) al hacer scroll pasados `50px`.
* **Accesibilidad y Teclado**:
  * Trap de foco cuando el menú overlay esté abierto (`aria-expanded`, `aria-controls`).
  * Foco visible (`outline: 2px solid --color-focus`) en todos los elementos del menú.
  * **Focus Not Obscured (WCAG 2.2)**: El header sticky no debe ocultar los elementos enfocados mediante teclado al hacer scroll.

---

### 4.2 Hero Section

* **Objetivo**: Generar el primer impacto cinematográfico ("Efecto Wow") y comunicar la propuesta central.
* **Titular Principal (Headline)**: `"Siente el ritmo. Domina la percusión."` (O variante editorial: `"HAZ TUYO EL RITMO"`).
* **Cuerpo Secundario**: `"Clases de batería y cajón impartidas por un percusionista profesional en activo."` (`TODO: Ratificar detalle de primera sesión`).
* **Escala Tipográfica**: `--text-hero` (`clamp(4rem, 10vw + 1rem, 9rem)`).
* **Media & Fondo**:
  * Vídeo en bucle corto de Malex tocando (`TODO: Vídeo definitivo`) o fotografía de alto impacto de fondo.
  * Overlay oscuro `rgba(10, 10, 10, 0.55)` para garantizar legibilidad del texto en contraste WCAG AAA.
  * Poster fallback image obligatorio para carga rápida.
* **Estrategia LCP (Performance)**:
  * Priorizar la carga de la imagen poster con `priority` en `<Image>` de Next.js.
  * El vídeo de fondo se carga de forma diferida (`preload="metadata"`).
* **CTAs del Hero**:
  * Botón Primario: **`Quiero probar una clase`** (Enlace directo a `/contacto`).
  * Botón Secundario (Outline/Ghost): **`Hablar con Malex`** (WhatsApp `TODO: Número`).

---

### 4.3 Authority / Credibilidad

* **Objetivo**: Consolidar la reputación profesional inmediatamente después del Hero.
* **Formato**: Bloque horizontal integrado con estética editorial (`--color-surface`, `#141414`).
* **Hitos / Datos**:
  * `+20 Años` de trayectoria en escenarios y estudio.
  * `Batería & Cajón` como disciplinas principales.
  * `Docencia & Estudio` (`TODO: Ratificar conceptos o métricas exactas de instalaciones/alumnos`).

---

### 4.4 Hub de Clases (Batería & Cajón)

* **Objetivo**: Presentar los dos productos estrella con un layout editorial distintivo, evitando cuadrículas académicas genéricas.
* **Composición Layout**:
  * 2 grandes bloques editoriales superpuestos u horizontales asimétricos.
  * **Bloque 1: Clases de Batería**:
    * Imagen: Fotografía real de batería/címbalos en contraste oscuro (`TODO: Foto definitiva`).
    * Titular: `"Batería: Técnica, Groove e Independencia"`
    * Descripción: Desde ritmos iniciales hasta coordinación compleja y musicalidad.
    * CTA: `Descubrir clases de batería` (Enlace a `/clases/bateria`).
  * **Bloque 2: Clases de Cajón**:
    * Imagen: Fotografía de cajón flamenco / percusión (`TODO: Foto definitiva`).
    * Titular: `"Cajón Flamenco & Percusión: El Alma del Ritmo"`
    * Descripción: Sonidos fundamentales, técnica de manos y acompañamiento para diversos estilos.
    * CTA: `Descubrir clases de cajón` (Enlace a `/clases/cajon`).

---

### 4.5 Propuesta de Valor / Experiencia Humana

* **Objetivo**: Explicar la diferencia entre aprender con un artista en activo frente a una escuela tradicional.
* **Conceptos Clave**:
  * **Enseñanza Personalizada**: Adaptada al gusto musical y ritmo de cada alumno (`TODO: Ratificar detalles del programa`).
  * **Técnica Aplicada**: La técnica como medio expresivo.
  * **Entorno Profesional**: Formación con instrumentos y equipamiento real (`TODO: Especificar equipamiento técnico definitivo`).

---

### 4.6 Metodología

* **Objetivo**: Mostrar la progresión pedagógica accesible para cualquier nivel.
* **Fases del Aprendizaje**:
  1. *Fase 1: Conexión*: Control básico del tempo, postura y sonoridad.
  2. *Fase 2: Coordinación & Groove*: Independencia, vocabulario rítmico y repertorio.
  3. *Fase 3: Expresión Musical*: Dinámica, estilos y lenguaje de escenario.
* **Información Adaptable (`TODO`)**:
  * Horarios, precios, edades y modalidades (presenciales / online / individuales / grupales) quedan pendientes de ratificación comercial (`TODO`).

---

### 4.7 Servicios Profesionales (Producción & Grabación)

* **Objetivo**: Visibilizar los servicios de estudio en un plano secundario respecto a las clases.
* **Composición**: Bloque dual en `--color-surface` (`#141414`) con borde `--color-border`.
  * **Producción Musical**: Arreglos, dirección sonora y producción de temas (`/produccion-musical`).
  * **Grabación de Percusión**: Baterías y percusión real grabadas para proyectos (`/grabacion-percusion`) (`TODO: Detallar modalidades presenciales/remotas definitivas`).

---

### 4.8 Historia Breve de Malex (Storytelling Teaser)

* **Objetivo**: Conectar emocionalmente a través de su trayectoria artística real.
* **Narrativa Resumida**:
  * Formación inicial en piano clásico -> Batería y percusión -> Cajón flamenco y Granada -> Escenarios e internacionales -> Vocación docente.
* **CTA**: `Conocer la historia de Malex` (Enlace a `/malex`).

---

### 4.9 Testimonios & Prueba Social

* **Objetivo**: Validar la experiencia con opiniones reales de alumnos.
* **Diseño Editorial**: Citas amplias con comillas decorativas en `--color-brand`, sin carruseles automáticos agresivos.
* **Navegación**: Controles manuales accesibles por teclado.
* **Contenido (`TODO`)**: Citas y nombres de alumnos sujetos a confirmación de fuentes internas.

---

### 4.10 Media / Vídeo / Galería Narrativa

* **Objetivo**: Ofrecer prueba visual inmersiva ("Vivir la música con Malex").
* **Composición**: Collage editorial de fotografías/vídeos en directo (conciertos, estudio, clases).
* **CTA**: `Ver galería completa` (Enlace a `/galeria`).

---

### 4.11 CTA Final Inmersivo

* **Objetivo**: Cierre de conversión rotundo para usuarios que han navegado la portada.
* **Estilo Visual**: Bloque full-bleed con fondo `--color-surface-elevated` o fotografía con overlay oscuro.
* **Titular**: `"¿Listo para dar tu primer golpe de ritmo?"`
* **Subtítulo**: `"Contacta con Malex y reserva tu clase de prueba."` (`TODO: Condiciones comerciales por confirmar`).
* **CTA Primario**: **`Quiero probar una clase`** (Enlace directo a `/contacto`).

---

### 4.12 Contacto Rápido

* **Objetivo**: Ofrecer canales de comunicación inmediatos.
* **Elementos**:
  * Enlace directo a **WhatsApp** (`TODO: Número y horario de respuesta`).
  * Formulario simple (Nombre, Email/Teléfono, Instrumento de interés, Mensaje).
  * Información de ubicación (`TODO: Dirección/ciudad física definitiva`).

---

### 4.13 Footer

* **Objetivo**: Cierre limpio y navegación secundaria.
* **Contenido**:
  * Logo `MALEX MUSIC`.
  * Enlaces rápidos a secciones principales.
  * Redes sociales (Instagram, YouTube) (`TODO: Confirmar handles oficiales`).
  * Enlaces legales: Aviso Legal, Política de Privacidad, Política de Cookies (`/legal/*`).
  * Copyright `© MALEX MUSIC. Todos los derechos reservados.`

---

## 5. Estrategia de Motion por Sección

| Sección | Nivel de Animación | Efecto / Comportamiento | Reduced Motion Fallback |
|---|---|---|---|
| **Header** | Level 1 (CSS) | Transición de fondo/blur al hacer scroll | Estático sin transición de desenfoque |
| **Hero** | Level 2 (Motion) | Fade-in progresivo de titular | Opacidad estática inmediata |
| **Autoridad** | Level 1 (CSS) | Hover en elementos | Estático |
| **Clases** | Level 2 (Motion) | Scroll reveal (stagger de 80ms) | Aparición inmediata |
| **Propuesta / Método** | Level 2 (Motion) | Reveal vertical suave | Sin desplazamiento vertical |
| **Servicios** | Level 1 (CSS) | Hover en tarjetas | Estático |
| **Testimonios** | Level 2 (Motion) | Transición suave de opacidad | Transición instantánea |
| **Galería** | Level 1 (CSS) | Zoom sutil en hover (`scale 1.03`) | Sin zoom |
| **CTA Final** | Level 2 (Motion) | Fade-in inmersivo en viewport | Opacidad completa estática |

---

## 6. Comportamiento Responsive por Viewport

| Sección | Mobile (< 640px) | Tablet (640px – 1023px) | Desktop (≥ 1024px / `lg`) |
|---|---|---|---|
| **Header** | Logo + WhatsApp + Hamburguesa | Logo + WhatsApp + Hamburguesa | Logo + Menú inline + 2 CTAs |
| **Hero Font** | `--text-hero` (~64px) | `--text-hero` (~88px) | `--text-hero` (128px – 144px) |
| **Hero Media** | Aspect ratio `3:4` vertical | Aspect ratio `16:9` | Aspect ratio `16:9` / `21:9` |
| **Grid Base** | 4 columnas | 8 columnas | 12 columnas |
| **Section Padding** | `48px` vertical | `64px` vertical | `80px` – `128px` vertical |
| **Clases Hub** | Apilado vertical 1 col | 2 columnas paralelas | Layout editorial asimétrico |

---

## 7. Performance Budget (Presupuesto de Rendimiento)

* **LCP Target**: `< 2.2 segundos` (sobre conexión 4G móvil).
* **CLS Target**: `< 0.05` (cero desplazamientos de layout no deseados).
* **INP Target**: `< 150 ms` (respuesta táctil e interactiva inmediata).
* **Hero Image Poster**: Peso máximo `< 150 KB` (formato `WebP` o `AVIF`).
* **Vídeos Autoplay**: Máximo 1 vídeo autoplay en toda la página (Hero, muted, loop).
* **Fuentes**: Carga vía `next/font` con `display: swap`.
* **JavaScript de Cliente**: Minimizar Client Components únicamente a elementos con interactividad explícita (Header overlay, Formulario).

---

## 8. Criterios de Aceptación de Accesibilidad (WCAG 2.2 AA)

1. **Navegación por Teclado**: Todo el flujo de la portada es operable únicamente con teclado (`Tab`, `Enter`, `Space`, `Escape`).
2. **Focus Visible & Focus Not Obscured (WCAG 2.2)**: Anillo de foco visible (`2px` en `--color-focus`) que no quede oculto ni tapado por el header sticky u otros elementos flotantes.
3. **Target Size (WCAG 2.2)**: Mínimo `44px × 44px` en botones, enlaces aislados e inputs en dispositivos táctiles.
4. **Contraste de Color**:
   * Texto normal sobre fondos oscuros: mínimo **4.5:1**.
   * Texto del Botón Primario (`#0A0A0A` sobre `#E8631C`): **5.88:1** (Supera AA).
5. **Preferencia de Movimiento (`prefers-reduced-motion`)**: Desactivación o reducción de desplazamientos mediante `<MotionConfig reducedMotion="user">` y reglas CSS explícitas.
6. **Semántica HTML5**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` y un único `<h1>`.
7. **Alternativas de Texto (`alt`)**: Fotografías e iconos informativos cuentan con descripción textual clara.

---

## 9. Regla Estricta de Overflow Horizontal

> **Regla Mandatoria**: La implementación de la Homepage **NO debe producir overflow horizontal** en ningún viewport soportado (desde 320px hasta ultra-wide).
> 
> **Queda estrictamente prohibido** aplicar `overflow-x: hidden` en `body` u otros contenedores globales únicamente como parche para ocultar errores de maquetación, elementos mal dimensionados o márgenes negativos descontrolados. Todos los contenedores y elementos deben estar correctamente dimensionados en su layout nativo.

---

## 10. SEO & Metadatos de la Homepage

```typescript
export const metadata = {
  title: "MALEX MUSIC | Clases de Batería, Cajón y Producción Musical",
  description: "Aprende batería y cajón con Malex, percusionista profesional con más de 20 años de experiencia. Clases personalizadas y servicios de estudio.",
  openGraph: {
    title: "MALEX MUSIC | Clases de Batería y Cajón",
    description: "Siente el ritmo. Aprende batería y cajón con un percusionista profesional en activo.",
    url: "TODO: Dominio de producción",
    siteName: "MALEX MUSIC",
    locale: "es_ES",
    type: "website",
  },
};
```

---

## 11. Criterios de Aceptación para la Implementación Futura

Para considerar completada la fase de construcción de la portada, la implementación deberá cumplir:

* [ ] Respetar estrictamente todas las especificaciones de [Sistema de Diseño](../DESIGN_SYSTEM.md) y `homepage.md`.
* [ ] Pasar verificación TypeScript estricta (`npm run typecheck`) con 0 errores.
* [ ] Pasar verificación ESLint (`npm run lint`) con 0 errores.
* [ ] Compilar limpiamente en modo producción (`npm run build`).
* [ ] Ausencia total de errores de hidratación y advertencias en la consola del navegador.
* [ ] Verificación en viewports móvil (375px), tablet (768px) y desktop (1280px+).
* [ ] **Ausencia real de overflow horizontal** en cualquier viewport (sin depender de `overflow-x: hidden` global).
* [ ] Navegación del CTA primario fijada directamente a `/contacto` (Sin modal en V1).
* [ ] Cumplimiento comprobado de la política `prefers-reduced-motion` y criterios WCAG 2.2 AA.

---

## 12. Open Questions & Datos no Confirmados (`TODO`)

### Datos de Contenido y Comerciales Sujetos a Ratificación Humana (`TODO`)

1. **Condiciones Comerciales de Clases**: Confirmar si la clase de prueba incluye condiciones específicas o costo (`TODO`).
2. **Ubicación Geográfica e Instalaciones**: Confirmar dirección/ciudad exacta del estudio y equipamiento técnico (`TODO`).
3. **Modalidades de Servicios de Estudio**: Ratificar servicios presenciales / remotos para producción y grabación (`TODO`).
4. **Número Oficial de WhatsApp & Email**: Datos de contacto directo comerciales (`TODO`).
5. **Fuente Display Definitiva**: Selección de tipografía para titulares (`TODO`).
6. **Dominio de Producción**: Confirmación de la URL definitiva para metadatos y OpenGraph (`TODO`).
7. **Testimonios y Fotografías Reales**: Selección final de material de prueba social y multimedia (`TODO`).
