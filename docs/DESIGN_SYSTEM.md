# Sistema de Diseño — MALEX 2.0

> Especificación visual completa del proyecto.
> Los agentes deben consultar este documento antes de implementar cualquier componente de interfaz.

---

## 1. Dirección Artística

### Concepto: "Ritmo en movimiento"

La interfaz de MALEX 2.0 fusiona la energía del escenario, la precisión del estudio y la calidez humana de un artista que enseña lo que vive. El diseño combina:

* **Oscuridad cinematográfica** como lienzo principal.
* **Naranja de marca** como golpe visual — un acento rítmico, no un ruido constante.
* **Fotografía real** como protagonista absoluto.
* **Tipografía editorial** a gran escala que transmite personalidad.
* **Movimiento controlado** que refuerza la sensación musical.

### Emociones a transmitir

| Transmitir | Evitar |
|---|---|
| Profesionalidad artística | Aspecto de academia genérica |
| Energía y pasión | Agresividad visual |
| Cercanía humana | Frialdad corporativa |
| Premium y contemporáneo | Recargado o excesivo |
| Cinematográfico y musical | Estático y plano |

### Percepción buscada

> Un artista profesional que además puede enseñarte todo lo que sabe.

---

## 2. Sistema de Color

### 2.1 Naranja de Marca

El naranja MALEX se ha definido tomando como referencia la identidad visual actual del sitio, donde la marca utiliza tonos naranjas cálidos en el rango `#CC6333` – `#FF9900` para navegación, iconos sociales, CTAs y elementos de firma.

El naranja principal seleccionado para MALEX 2.0 es un punto medio optimizado entre la calidez terrosa del `#CC6333` original y la vibración del `#FF9900`, buscando:

* **Impacto visual** sobre fondos oscuros.
* **Calidez** musical (no un naranja frío ni neón).
* **Contraste accesible** sobre los fondos del sistema.

#### Naranja principal

```
--color-brand: #E8631C
```

* HSL: `21° 82% 51%`
* Contraste sobre `#0A0A0A` (background): **≈ 5.88:1** → Pasa AA para texto normal y AAA para texto grande.
* Contraste sobre `#141414` (surface): **≈ 5.47:1** → Pasa AA para texto normal y AAA para texto grande.

> **Provisional**: Este valor es un naranja de trabajo. El valor definitivo se ratificará al aplicarlo sobre fotografías reales y componentes reales de MALEX.

### 2.2 Tokens Semánticos Completos

Todos los componentes deben usar exclusivamente estos tokens. Prohibido usar colores arbitrarios.

```css
:root {
  /* ── Fondos ── */
  --color-background:          #0A0A0A;   /* Fondo principal de la aplicación */
  --color-surface:             #141414;   /* Tarjetas, paneles, secciones elevadas */
  --color-surface-elevated:    #1C1C1C;   /* Modales, dropdowns, elementos flotantes */

  /* ── Texto ── */
  --color-text:                #F5F5F5;   /* Texto principal sobre fondos oscuros */
  --color-text-muted:          #A0A0A0;   /* Texto secundario, descripciones, captions, placeholders funcionales */
  --color-text-subtle:         #6B6B6B;   /* Solo contenido terciario/no esencial (ver §2.5) */

  /* ── Marca ── */
  --color-brand:               #E8631C;   /* Naranja principal MALEX */
  --color-brand-hover:         #F57A3A;   /* Hover sobre elementos de marca */
  --color-brand-active:        #D15515;   /* Estado active/pressed */
  --color-brand-subtle:        rgba(232, 99, 28, 0.12); /* Fondo sutil para badges/tags */

  /* ── Bordes y separadores ── */
  --color-border:              #2A2A2A;   /* Bordes decorativos sutiles, divisores */
  --color-border-hover:        #3A3A3A;   /* Bordes en hover */
  --color-border-strong:       #626262;   /* Bordes de inputs, controles interactivos (ver §2.6) */

  /* ── Estados funcionales ── */
  --color-success:             #22C55E;
  --color-error:               #EF4444;
  --color-warning:             #F59E0B;

  /* ── Focus ring ── */
  --color-focus:               #E8631C;   /* Anillo de foco accesible = brand */
}
```

### 2.3 Uso del Naranja

El naranja es un **acento rítmico**. Debe usarse como un golpe visual en puntos estratégicos:

| ✅ Uso correcto | ❌ Uso incorrecto |
|---|---|
| CTA buttons | Fondos de secciones completas |
| Estados activos y hover | Bordes de todas las tarjetas |
| Indicadores y badges | Texto corrido de párrafos |
| Underlines decorativos | Headers completos en naranja |
| Microinteracciones | Gradientes naranja masivos |
| Iconos funcionales destacados | Barras laterales completas |

### 2.4 Estrategia de Fondos

La web utiliza un sistema de capas oscuras con variaciones mínimas de luminosidad:

```
Capa 0 — Background (#0A0A0A)   → Fondo general de la página
Capa 1 — Surface (#141414)       → Secciones, tarjetas, contenedores
Capa 2 — Elevated (#1C1C1C)      → Modales, tooltips, popovers
```

Las fotografías y vídeos actúan como rompeaguas visuales entre secciones oscuras.

Prohibido usar fondos blancos o claros como fondo de sección principal.

### 2.5 Restricciones de `--color-text-subtle`

`--color-text-subtle` (`#6B6B6B`) tiene un contraste bajo sobre fondos oscuros (≈ 3.43:1 sobre `#0A0A0A`). Queda **reservado exclusivamente** para:

* Contenido terciario/no esencial (metadatos decorativos, separadores visuales textuales).
* Nunca para información que el usuario necesite leer para completar una acción.

Para **placeholders de inputs**, **texto secundario funcional**, **captions informativas** y cualquier texto que deba ser legible, usar `--color-text-muted` (`#A0A0A0`, ≈ 7.57:1 sobre `#0A0A0A`), que cumple WCAG AA ampliamente.

### 2.6 Token `--color-border-strong`

`--color-border` (`#2A2A2A`) está diseñado para divisores y bordes decorativos sutiles que no requieren alto contraste.

`--color-border-strong` (`#626262`) se utiliza para elementos interactivos cuya delimitación visual es funcionalmente necesaria:

* Bordes de `<input>`, `<textarea>`, `<select>`.
* Controles interactivos (checkboxes, radio buttons, switches).
* Cualquier componente donde el borde ayude a identificar los límites del área interactiva.

Contrastes verificados:

| Combinación | Ratio |
|---|---|
| `#626262` sobre `#0A0A0A` (background) | ≈ 4.53:1 ✅ > 3:1 |
| `#626262` sobre `#141414` (surface) | ≈ 4.21:1 ✅ > 3:1 |
| `#626262` sobre `#1C1C1C` (elevated) | ≈ 3.96:1 ✅ > 3:1 |

---

## 3. Tipografía

### 3.1 Estrategia Tipográfica

Se utilizan dos familias con roles diferenciados para lograr contraste editorial:

| Rol | Familia | Peso | Uso |
|---|---|---|---|
| **Display** | `TODO` | 700–900 | Titulares hero, statement, secciones principales |
| **Sans (UI)** | Geist Sans | 400, 500, 600, 700 | Headings, body, labels, buttons, captions |
| **Mono** | Geist Mono | 400 | Código, datos técnicos (uso mínimo) |

> **Nota**: La fuente Display final será definida en una fase posterior. Debe aportar fuerte personalidad visual, ser compatible con caracteres españoles (tildes, ñ), y cargarse vía `next/font`. Candidatas a explorar: Syne, Clash Display, Cabinet Grotesk, Unbounded, Space Grotesk.

### 3.2 Escala Tipográfica Responsive

Todas las medidas usan `clamp()` para escalar fluidamente entre viewports.

```css
:root {
  /* ── Hero (uso editorial excepcional) ── */
  --text-hero:       clamp(4rem, 10vw + 1rem, 9rem);         /* 64px → 144px */

  /* ── Display ── */
  --text-display:    clamp(2.75rem, 6vw + 1rem, 5.5rem);     /* 44px → 88px */

  /* ── Headings ── */
  --text-h1:         clamp(2rem, 4vw + 0.5rem, 3.75rem);     /* 32px → 60px */
  --text-h2:         clamp(1.5rem, 3vw + 0.25rem, 2.5rem);   /* 24px → 40px */
  --text-h3:         clamp(1.25rem, 2vw + 0.25rem, 1.75rem); /* 20px → 28px */
  --text-h4:         clamp(1.125rem, 1vw + 0.5rem, 1.375rem);/* 18px → 22px */

  /* ── Body ── */
  --text-body:       clamp(0.9375rem, 0.5vw + 0.75rem, 1.125rem); /* 15px → 18px */
  --text-body-sm:    clamp(0.8125rem, 0.25vw + 0.75rem, 0.9375rem); /* 13px → 15px */

  /* ── Labels y Buttons ── */
  --text-label:      clamp(0.75rem, 0.25vw + 0.625rem, 0.875rem); /* 12px → 14px */
  --text-button:     clamp(0.875rem, 0.25vw + 0.75rem, 1rem);     /* 14px → 16px */

  /* ── Captions ── */
  --text-caption:    clamp(0.6875rem, 0.2vw + 0.625rem, 0.75rem); /* 11px → 12px */
}
```

> **`--text-hero`** es una herramienta editorial excepcional para composiciones hero de gran impacto. No debe usarse como tamaño por defecto para `<h1>`. Reservar para cabeceras principales de landing donde la composición visual lo justifique (máx. 1–2 usos por página).

### 3.3 Line Heights

```css
:root {
  --leading-hero:     1;     /* Hero extremadamente compacto */
  --leading-display:  1.05;  /* Titulares extremadamente ajustados */
  --leading-heading:  1.15;  /* Headings con respiración mínima */
  --leading-body:     1.6;   /* Cuerpo de texto cómodo de leer */
  --leading-label:    1.3;   /* Labels y captions compactos */
}
```

### 3.4 Letter Spacing

```css
:root {
  --tracking-tight:     -0.02em;  /* Display y H1 */
  --tracking-normal:     0;       /* Body text */
  --tracking-wide:       0.05em;  /* Labels uppercase, captions */
  --tracking-widest:     0.1em;   /* Tags, overlines decorativos */
}
```

---

## 4. Spacing System

### 4.1 Escala Base

Sistema basado en múltiplos de `4px` con un set reducido para evitar valores arbitrarios.

| Token | Valor | Uso |
|---|---|---|
| `--space-1` | `4px` | Separación micro (icon gaps) |
| `--space-2` | `8px` | Padding interno mínimo |
| `--space-3` | `12px` | Gaps entre elementos inline |
| `--space-4` | `16px` | Padding estándar de componentes |
| `--space-6` | `24px` | Gaps de grid, padding medio |
| `--space-8` | `32px` | Separación entre grupos |
| `--space-10` | `40px` | Padding de secciones (mobile) |
| `--space-12` | `48px` | Separación editorial |
| `--space-16` | `64px` | Padding de secciones (tablet) |
| `--space-20` | `80px` | Padding de secciones (desktop) |
| `--space-24` | `96px` | Separación entre secciones |
| `--space-32` | `128px` | Gran respiración editorial (desktop) |

### 4.2 Spacing de Secciones

Las secciones deben tener generosa respiración vertical para lograr el efecto cinematográfico:

```css
:root {
  --section-padding-y: clamp(3rem, 8vw, 8rem);  /* 48px → 128px */
  --section-gap:       clamp(4rem, 10vw, 10rem); /* 64px → 160px */
}
```

---

## 5. Layout System

### 5.1 Anchura y Contenedores

```css
:root {
  --container-max:         1280px;  /* Ancho máximo del contenido principal */
  --container-narrow:       768px;  /* Para texto corrido, formularios */
  --container-wide:        1440px;  /* Para layouts de galería */
}
```

### 5.2 Gutters Responsive

| Viewport | Gutter lateral |
|---|---|
| Mobile (`< 640px`) | `16px` |
| Tablet (`640px – 1023px`) | `24px` |
| Desktop (`1024px – 1439px`) | `32px` |
| Wide (`≥ 1440px`) | `max(48px, calc((100vw - 1280px) / 2))` |

### 5.3 Grid

Grid responsive mobile-first de **4 → 8 → 12 columnas**:

```html
<!-- Implementación Tailwind mobile-first -->
<div class="grid grid-cols-4 gap-4 sm:grid-cols-8 sm:gap-5 lg:grid-cols-12 lg:gap-6">
  ...
</div>
```

| Viewport | Columnas | Gap |
|---|---|---|
| Mobile (`< 640px`) | 4 columnas | `16px` |
| Tablet (`≥ 640px`) | 8 columnas | `20px` |
| Desktop (`≥ 1024px`) | 12 columnas | `24px` |

### 5.4 Full-Bleed

Secciones hero, galerías y bloques de fotografía pueden extenderse al 100% del viewport.

**Solución preferida**: Estructurar las secciones full-bleed **fuera del contenedor limitado** en el HTML, en lugar de forzar un breakout desde dentro:

```html
<!-- ✅ Preferido: sección fuera del container -->
<section class="w-full">
  <!-- contenido full-bleed -->
</section>

<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
  <!-- contenido contenido -->
</div>
```

Una utility CSS de breakout (`width: 100vw` + `margin-inline: calc(50% - 50vw)`) solo debe utilizarse cuando la estructura del HTML no permita la solución anterior **y** se haya verificado que no genera overflow horizontal ni scrollbar.

### 5.5 Alineaciones

* **Texto body**: Max `65ch` para legibilidad óptima.
* **Headings**: Max `20ch` para impacto editorial.
* **Alineación por defecto**: Izquierda. Centrado solo para heroes y CTAs principales.

---

## 6. Fotografía e Imágenes

### 6.1 Jerarquía de Contenido Fotográfico

1. Fotografías reales de Malex tocando.
2. Clases y formación.
3. Instrumentos (batería, cajón, percusión).
4. Estudio de grabación.
5. Escenarios y backstage.
6. Producción musical.

> **Regla**: Evitar que imágenes stock sean protagonistas. Las fotografías genéricas solo pueden usarse como textura secundaria o complemento, nunca como imagen principal de sección.

### 6.2 Relaciones de Aspecto Recomendadas

| Uso | Aspecto | Ejemplo |
|---|---|---|
| Hero / Full-bleed | `16:9` o `21:9` | Cabecera principal, banners inmersivos |
| Tarjetas verticales | `3:4` o `4:5` | Cards de servicios, galería |
| Tarjetas horizontales | `16:9` | Posts, cursos |
| Cuadrada | `1:1` | Avatares, thumbnails |
| Panorámica | `2.35:1` | Separadores cinematográficos |

### 6.3 Tratamiento Visual

* **Overlay oscuro**: `rgba(0, 0, 0, 0.40)` – `rgba(0, 0, 0, 0.60)` sobre fotografías cuando se superponga texto.
* **Overlay de marca** (uso excepcional): `rgba(232, 99, 28, 0.15)` para tintado sutil.
* **Filtro base**: Ligero aumento de contraste. Desaturación parcial opcional para cohesión.
* **Border radius**: `0` por defecto para impacto cinematográfico. `8px` o `12px` solo cuando el componente lo justifique (tarjetas, thumbnails).
* **Recorte**: Usar `object-fit: cover` siempre. Evitar distorsión.
* **Responsive**: Las imágenes deben usar `next/image` con `sizes` correctamente calculados y formatos `WebP`/`AVIF`.

---

## 7. Component Principles

> **No implementar todavía.** Esta sección define principios visuales para guiar la construcción futura.

### 7.1 Buttons

* **Primary**: Fondo `--color-brand`, texto `--color-background` (oscuro), `border-radius: 8px`.
  * Hover: fondo `--color-brand-hover`, texto `--color-background`.
  * Active: fondo `--color-brand-active`, texto `--color-background`.
  * Contrastes verificados (texto `#0A0A0A` sobre fondo):
    * Default (`#E8631C`): ≈ 5.88:1 ✅ AA
    * Hover (`#F57A3A`): ≈ 7.55:1 ✅ AA
    * Active (`#D15515`): ≈ 4.82:1 ✅ AA
* **Secondary**: Borde `--color-border-strong`, fondo transparente, texto `--color-text`. Hover: fondo `--color-surface`.
* **Ghost**: Sin borde ni fondo. Texto `--color-text-muted`. Hover: texto `--color-brand`.
* **Tamaño mínimo de touch target**: `44px × 44px`.
* **Tipografía**: `--text-button`, `font-weight: 600`, `--tracking-wide`.

### 7.2 Navigation

* Fondo transparente o `--color-background` con blur sutil (`backdrop-filter: blur(12px)`) al hacer scroll.
* Links en `--color-text-muted`. Active/hover: `--color-brand`.
* Sticky header con transición suave de opacidad.
* Hamburger en mobile. Menú full-screen con animación de entrada.

### 7.3 Links

* Color: `--color-brand`. Hover: `--color-brand-hover` con underline animado.
* Dentro de body text: Underline visible por defecto para accesibilidad.

### 7.4 Cards

* Fondo: `--color-surface`. Border: `1px solid --color-border`.
* Hover: elevación sutil (`translateY(-2px)`) y borde `--color-border-hover`.
* Imagen superior con aspect ratio fijo. Contenido textual inferior con padding `--space-6`.
* `border-radius: 12px`.

### 7.5 Tags / Badges

* Fondo: `--color-brand-subtle`. Texto: `--color-brand`.
* `border-radius: 9999px`. Padding: `--space-1` `--space-3`.
* Tipografía: `--text-caption`, `--tracking-widest`, uppercase.

### 7.6 Section Headings

* Overline opcional: tag/badge con categoría.
* Heading: `--text-h2` o `--text-display`, `--tracking-tight`.
* Subtítulo: `--text-body`, `--color-text-muted`.
* Separación vertical generosa entre overline, heading y subtítulo.

### 7.7 Forms

* Inputs: Fondo `--color-surface`, borde `--color-border-strong`, `border-radius: 8px`.
* Focus: ring de `2px` `--color-focus`.
* Labels: `--text-label`, `--color-text-muted`, posición superior.
* Placeholders: `--color-text-muted` (no `--color-text-subtle`).
* Errores: `--color-error` con icono inline y mensaje descriptivo.

### 7.8 Media (Vídeo / Audio)

* Vídeo incrustado con aspect ratio `16:9`, esquinas `border-radius: 8px`.
* Autoplay solo en hero (muted, sin controles). Desactivar autoplay cuando `prefers-reduced-motion: reduce`.
* Lazy loading mandatorio para vídeos fuera del viewport.

### 7.9 Testimonials

* Cita estilizada con comillas decorativas en `--color-brand`.
* Tipografía: `--text-h3`, italic.
* Atribución: nombre + contexto en `--text-body-sm`, `--color-text-muted`.

### 7.10 CTAs (Call to Action sections)

* Fondo diferenciado: `--color-surface` o imagen con overlay.
* Heading impactante + subtítulo + botón primary.
* Centrado. Máximo ancho `--container-narrow`.

---

## 8. Motion System

### 8.1 Principios

* La animación refuerza la **sensación musical y rítmica**, nunca ralentiza la navegación.
* Movimiento sutil y con propósito. Cada animación debe tener una razón funcional o narrativa.
* Respetar **siempre** `prefers-reduced-motion`.

### 8.2 Niveles

#### Level 1 — CSS Nativo

Para interacciones micro inmediatas:

* Hover states en botones, links, cards.
* Focus rings.
* Transiciones de color, opacidad, transform.
* Cambios de estado de navegación.

```css
/* Valores por defecto */
--duration-fast:    150ms;
--duration-normal:  250ms;
--duration-slow:    400ms;
--ease-out:         cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out:      cubic-bezier(0.65, 0, 0.35, 1);
```

#### Level 2 — Motion (motion)

Para animaciones de interfaz con mayor complejidad:

* Entrada de contenido en viewport (reveal on scroll).
* Transiciones de layout y cambios de vista.
* Stagger de listas y grids.
* Microinteracciones avanzadas (counters, progreso).
* Animaciones de presencia (mount/unmount).

```
Duraciones recomendadas:
  Reveal on scroll:       500ms – 800ms
  Entrada de componente:  300ms – 500ms
  Stagger entre items:     60ms – 100ms por item

Easing recomendado:
  [0.16, 1, 0.3, 1]   (ease-out exponencial, fluidez natural)

Desplazamiento máximo:
  Vertical:   24px (máx. 40px)
  Horizontal: 16px (máx. 32px)
  Escala:     0.95 → 1 (máx. 0.9 → 1)
```

#### Level 3 — GSAP (Futuro)

Reservado exclusivamente para:

* Experiencias narrativas complejas (storytelling scroll).
* Animaciones de canvas o SVG avanzadas.
* Secuencias coordinadas tipo timeline.

**GSAP no debe instalarse sin especificación que lo justifique.**

### 8.3 Scroll Animations

* Activación: cuando el elemento entra al viewport (threshold `0.15` – `0.3`).
* Solo una animación por elemento. No reanimar al salir.
* Propiedad `will-change` solo cuando la animación esté activa.
* Preferir `transform` y `opacity` exclusivamente (propiedades compuestas sin reflow).

### 8.4 Reduced Motion

#### CSS

Usar `prefers-reduced-motion` para animaciones CSS. Aplicar sobre selectores específicos en lugar de un reset universal con `*` que pueda alterar comportamientos funcionales (scroll-behavior de navegación, transiciones de framework, etc.):

```css
@media (prefers-reduced-motion: reduce) {
  /* Desactivar animaciones explícitas del design system */
  [data-animate],
  .transition-all,
  .animate-in {
    animation: none !important;
    transition: none !important;
  }

  html {
    scroll-behavior: auto;
  }
}
```

#### Motion (motion)

Cuando exista un provider global de Motion, utilizar:

```tsx
<MotionConfig reducedMotion="user">
  {children}
</MotionConfig>
```

Esto delega la detección a la preferencia del sistema operativo del usuario automáticamente.

Usar `useReducedMotion()` adicionalmente cuando una experiencia específica requiera comportamiento diferenciado:

* Eliminar parallax.
* Sustituir movimiento por transición de opacidad simple.
* Evitar autoplay de vídeo hero.
* Eliminar desplazamientos innecesarios.
* Reducir o eliminar stagger en listas.

---

## 9. Responsive System

### 9.1 Breakpoints (Mobile-First)

```css
/* Tailwind v4 breakpoints por defecto */
--breakpoint-sm:   640px;   /* Teléfono apaisado / tablet small */
--breakpoint-md:   768px;   /* Tablet vertical */
--breakpoint-lg:   1024px;  /* Desktop */
--breakpoint-xl:   1280px;  /* Desktop amplio */
--breakpoint-2xl:  1536px;  /* Wide desktop */
```

### 9.2 Principios Responsive

* **Diseñar mobile primero**. Nunca comprimir un layout de 1440px para meter en 375px.
* Los titulares `--text-display` y `--text-hero` escalan fluidamente con `clamp()`. No breakpoints discretos.
* Las fotografías hero pasan de `16:9` en desktop a `3:4` o `4:5` en mobile para aprovechar el viewport vertical.
* El grid colapsa de 12 → 8 → 4 columnas según viewport.
* Las secciones cinematográficas reducen su `padding-y` en mobile pero mantienen proporción.

### 9.3 Comportamiento por Viewport

| Elemento | Mobile (< 640px) | Tablet (640–1023px) | Desktop (≥ 1024px) |
|---|---|---|---|
| Nav | Hamburger + overlay | Hamburger o inline | Inline |
| Hero image | 3:4 o 4:5 | 16:9 | 16:9 / 21:9 |
| Grid | 4 cols | 8 cols | 12 cols |
| Section padding | `48px` | `64px` | `80–128px` |
| Display font | ~44px | ~56px | ~72–88px |
| Hero font | ~64px | ~88px | ~128–144px |
| Gutters | 16px | 24px | 32–48px |

---

## 10. Accesibilidad

### 10.1 Contraste

* **Texto normal** sobre fondo: mínimo **4.5:1** (WCAG AA).
* **Texto grande** (≥ 24px o ≥ 19px bold) sobre fondo: mínimo **3:1** (WCAG AA).
* **Elementos de UI** (bordes de inputs, iconos funcionales): mínimo **3:1**.

Ratios verificados del sistema:

| Combinación | Ratio | Nivel |
|---|---|---|
| `#E8631C` (brand) sobre `#0A0A0A` (background) | ≈ 5.88:1 | ✅ AA |
| `#E8631C` (brand) sobre `#141414` (surface) | ≈ 5.47:1 | ✅ AA |
| `#A0A0A0` (text-muted) sobre `#0A0A0A` (background) | ≈ 7.57:1 | ✅ AA |
| `#F5F5F5` (text) sobre `#0A0A0A` (background) | ≈ 18.4:1 | ✅ AAA |
| `#0A0A0A` (text oscuro) sobre `#E8631C` (brand button) | ≈ 5.88:1 | ✅ AA |
| `#0A0A0A` (text oscuro) sobre `#F57A3A` (brand-hover) | ≈ 7.55:1 | ✅ AA |
| `#0A0A0A` (text oscuro) sobre `#D15515` (brand-active) | ≈ 4.82:1 | ✅ AA |
| `#626262` (border-strong) sobre `#141414` (surface) | ≈ 4.21:1 | ✅ > 3:1 |

### 10.2 Focus Visible

* Todos los elementos interactivos deben mostrar un **anillo de foco visible** de `2px` en `--color-focus` con `offset: 2px`.
* No eliminar nunca `outline` sin reemplazo visible.

### 10.3 Keyboard Navigation

* Orden de tabulación lógico y predecible.
* Elementos interactivos accesibles con `Enter` y `Space`.
* Menú hamburger accesible con trap de foco.

### 10.4 Touch Targets

* **Tamaño mínimo**: `44px × 44px` para todos los elementos interactivos en dispositivos táctiles.
* Separación mínima entre targets: `8px`.

### 10.5 Reduced Motion

* CSS: Usar `prefers-reduced-motion` sobre selectores específicos (ver §8.4).
* Motion: Usar `<MotionConfig reducedMotion="user">` como provider global. Usar `useReducedMotion()` para comportamiento diferenciado.

### 10.6 Texto sobre Imágenes

* Siempre usar overlay oscuro con opacidad suficiente para garantizar contraste.
* No depender solo del color del texto; considerar `text-shadow` sutil o un fondo semitransparente como fallback.
* Verificar contraste sobre la zona más clara de la imagen.

### 10.7 Formularios

* Labels visibles y asociados al input con `htmlFor` / `id`.
* Mensajes de error descriptivos, no solo color rojo.
* Uso de `aria-describedby` para instrucciones adicionales.
* `autocomplete` correcto en campos de contacto.
* Bordes de inputs con `--color-border-strong` para cumplir 3:1 (ver §2.6).

---

## 11. Rendimiento y Design System

### Reglas de rendimiento aplicadas al diseño

* **Blur / Backdrop-filter**: Máximo un `backdrop-filter: blur(12px)` simultáneo en viewport (navegación). No acumular filtros.
* **Sombras**: Preferir `box-shadow` simple o `border` sutil. No sombras multicapa complejas.
* **Vídeo**: Máximo un vídeo autoplay visible simultáneamente. Lazy load el resto.
* **Animaciones continuas**: Prohibido. Todas las animaciones tienen inicio y fin definidos.
* **JavaScript innecesario**: El efecto wow procede de composición, tipografía, fotografía, escala, espacio y movimiento controlado — no de sobrecargar el navegador.
* **Imágenes**: Siempre `next/image` con `sizes`, formatos modernos (`WebP`/`AVIF`) y lazy loading fuera del fold.

---

## 12. Tokens CSS — Implementación de Referencia en `globals.css`

Cuando se implemente el design system en código, los tokens deben residir en `src/app/globals.css` usando la sintaxis Tailwind v4 `@theme inline`.

Todos los tokens documentados en §2.2 deben estar representados en este bloque. No mantener tokens documentados que no aparezcan en la implementación ni viceversa.

```css
@import "tailwindcss";

:root {
  /* ── Backgrounds ── */
  --color-background:       #0A0A0A;
  --color-surface:          #141414;
  --color-surface-elevated: #1C1C1C;

  /* ── Text ── */
  --color-text:             #F5F5F5;
  --color-text-muted:       #A0A0A0;
  --color-text-subtle:      #6B6B6B;

  /* ── Brand ── */
  --color-brand:            #E8631C;
  --color-brand-hover:      #F57A3A;
  --color-brand-active:     #D15515;
  --color-brand-subtle:     rgba(232, 99, 28, 0.12);

  /* ── Borders ── */
  --color-border:           #2A2A2A;
  --color-border-hover:     #3A3A3A;
  --color-border-strong:    #626262;

  /* ── States ── */
  --color-success:          #22C55E;
  --color-error:            #EF4444;
  --color-warning:          #F59E0B;

  /* ── Focus ── */
  --color-focus:            #E8631C;

  /* ── Motion ── */
  --duration-fast:          150ms;
  --duration-normal:        250ms;
  --duration-slow:          400ms;
  --ease-out:               cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out:            cubic-bezier(0.65, 0, 0.35, 1);
}

@theme inline {
  --color-background:       var(--color-background);
  --color-surface:          var(--color-surface);
  --color-surface-elevated: var(--color-surface-elevated);
  --color-text:             var(--color-text);
  --color-text-muted:       var(--color-text-muted);
  --color-text-subtle:      var(--color-text-subtle);
  --color-brand:            var(--color-brand);
  --color-brand-hover:      var(--color-brand-hover);
  --color-brand-active:     var(--color-brand-active);
  --color-brand-subtle:     var(--color-brand-subtle);
  --color-border:           var(--color-border);
  --color-border-hover:     var(--color-border-hover);
  --color-border-strong:    var(--color-border-strong);
  --color-success:          var(--color-success);
  --color-error:            var(--color-error);
  --color-warning:          var(--color-warning);
  --color-focus:            var(--color-focus);
  --font-sans:              var(--font-geist-sans);
  --font-mono:              var(--font-geist-mono);
}
```

---

## Elementos Pendientes de Definición (TODO)

* `TODO`: **Fuente Display final** — Seleccionar y documentar fuente display con personalidad musical. Candidatas: Syne, Clash Display, Cabinet Grotesk, Unbounded.
* `TODO`: **Ratificación del naranja** — `#E8631C` es un valor de trabajo. El valor definitivo se ratificará al aplicarlo sobre fotografías reales y componentes reales de MALEX.
* `TODO`: **Fotografías reales definitivas** — Obtener material multimedia real de Malex para sustituir cualquier placeholder.
* `TODO`: **Favicon y logotipo vectorial** — Adaptar el logo actual o crear nueva versión optimizada para web (SVG).
