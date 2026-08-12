# Arquitectura UX y Navegación — MALEX MUSIC

Especificación completa de la experiencia de usuario, estructura del sitio, flujos de conversión y navegación para la web oficial de **MALEX MUSIC**.

---

## 1. Visión y Posicionamiento UX

El sitio web de **MALEX MUSIC** se diseña bajo un objetivo claro:

> Presentar a Malex como un **artista profesional en activo que además enseña música**, marcando una distancia rotunda respecto a la estética y lenguaje de una academia tradicional o genérica.

### Principios de Experiencia
1. **Comprensión Inmediata**: En menos de 3 segundos, el usuario debe entender qué ofrece el sitio (clases de batería, cajón y servicios de música/estudio).
2. **Impacto Visual Cinematográfico**: Fondos oscuros, fotografía real de alta calidad y tipografía de gran escala.
3. **Confianza y Autoridad**: Demostración de trayectoria real, vídeos tocando y opiniones auténticas de alumnos.
4. **Conversión Fluida y Fricción Cero**: Acceso directo e inmediato al canal de contacto primario (reserva de clase de prueba / WhatsApp).

---

## 2. Mapa del Sitio (Sitemap)

```text
/ (Homepage)
├── /clases                             (Hub general de formación)
│   ├── /clases/bateria                 (Landing específica de clases de batería)
│   └── /clases/cajon                   (Landing específica de clases de cajón)
│
├── /produccion-musical                 (Servicio de producción musical en estudio)
├── /grabacion-percusion                (Servicio de grabación de percusiones en estudio/remoto)
├── /malex                              (Storytelling y trayectoria del artista)
├── /galeria                            (Galería visual categorizada: Conciertos, Clases, Estudio)
├── /contacto                           (Página de contacto rápido y reserva)
│
└── /legal                              (Páginas legales mandatorias)
    ├── /legal/aviso-legal
    ├── /legal/privacidad
    └── /legal/cookies
```

---

## 3. Flujo y Objetivos de Conversión

### Acciones de Conversión Definidas

| Tipo | Acción | Canal Principal | Destino |
|---|---|---|---|
| **CTA Primario** | `Quiero probar una clase` | Formulario / WhatsApp | `/contacto` o Modal de reserva |
| **CTA Secundario** | `Hablar con Malex` | WhatsApp Directo | API WhatsApp Web / App |
| **CTA Servicio** | `Solicitar presupuesto de producción/grabación` | Formulario / WhatsApp | `/contacto` |

### Flujo Ideal del Usuario (User Journey)

1. **Entrada (Hero / Landing)**: Impacto visual + mensaje claro de propuesta de valor.
2. **Validación de Confianza**: Vídeo o fotos de Malex tocando + cifras de trayectoria (+20 años).
3. **Exploración de Oferta**: Selección de la disciplina (Batería o Cajón) o servicio de producción.
4. **Prueba Social & Metodología**: Lectura de testimonios y comprensión del método práctico.
5. **Conversión**: Clic en CTA primario -> Elección de modalidad o mensaje directo por WhatsApp para fijar fecha de clase de prueba.

---

## 4. Sistema de Navegación

### 4.1 Navegación Desktop

* **Header Sticky**: Fondo transparente que aplica un desenfoque sutil (`backdrop-filter: blur(12px)`) al hacer scroll.
* **Logo**: `MALEX MUSIC` alineado a la izquierda (enlace a `/`).
* **Enlaces Principales**:
  * `Clases` (con sub-menú desplegable a `/clases/bateria` y `/clases/cajon`).
  * `Producción Musical` (`/produccion-musical`).
  * `Grabación de Percusión` (`/grabacion-percusion`).
  * `Sobre Malex` (`/malex`).
  * `Galería` (`/galeria`).
* **Acciones Persistentes a la Derecha**:
  * Botón directo a WhatsApp (icono discreto + texto).
  * Botón primario destacable: **`Probar una clase`** (estilo Primary Button en `--color-brand`).

### 4.2 Navegación Mobile

* **Header Compacto**: Logo + Botón `WhatsApp` o CTA compacto + Menú hamburguesa accesible.
* **Menú Full-Screen**: Al pulsar el botón hamburguesa, despliega un menú inmersivo a pantalla completa.
  * Jerarquía clara con tipografía de gran tamaño.
  * Botón primario **`Probar una clase`** fijado en la parte inferior del menú.
* **Sticky Bar Inferior (Opcional en móvil)**: Barra fija sutil en el borde inferior de la pantalla en vista móvil:
  * `[ 💬 WhatsApp Directo ]` | `[ 🥁 Probar una clase ]`

---

## 5. Arquitectura UX de la Homepage (`/`)

Secuencia coordinada de secciones orientada a la narrativa de marca y conversión:

1. **Hero**:
   * *Objetivo*: Captar atención e impacto inmediato.
   * *Contenido*: Título editorial + Subtítulo claro + Vídeo/foto de Malex en acción.
   * *CTA*: Primario: `Probar una clase` | Secundario: `Ver clases`.
2. **Barra de Credibilidad / Autoridad**:
   * *Objetivo*: Generar confianza instantánea.
   * *Contenido*: Cifras clave (+20 años de experiencia, escenarios, estudio, alumnos).
3. **Hub de Clases (Batería & Cajón)**:
   * *Objetivo*: Presentar la oferta educativa principal.
   * *Contenido*: 2 tarjetas principales contrastadas para Batería y Cajón con acceso a sus landings.
4. **Propuesta de Valor / Filosofía**:
   * *Objetivo*: Explicar por qué aprender con un artista en activo marca la diferencia frente a una escuela convencional.
5. **Metodología**:
   * *Objetivo*: Romper el miedo a empezar y mostrar un aprendizaje práctico y musical desde el primer día.
6. **Servicios de Estudio (Producción & Grabación)**:
   * *Objetivo*: Dar visibilidad a los servicios profesionales de producción musical y grabación de percusión.
7. **Teaser Storytelling "Sobre Malex"**:
   * *Objetivo*: Conectar emocionalmente a través de su historia (piano, batería, cajón, escenarios).
8. **Prueba Social (Testimonios)**:
   * *Objetivo*: Validar la experiencia con opiniones reales de alumnos.
9. **Teaser de Galería Visual & Vídeo**:
   * *Objetivo*: Demostrar en imágenes reales la energía en el escenario, clases y estudio.
10. **CTA Final Inmersivo**:
    * *Objetivo*: Cierre comercial para impulsar la reserva de la clase de prueba.
11. **Contacto Rápido & Ubicación**:
    * *Objetivo*: Facilitar la comunicación por WhatsApp, teléfono o mapa.
12. **Footer**:
    * *Objetivo*: Navegación secundaria, copyright, enlaces legales y redes sociales.

---

## 6. Estructura UX de Páginas Interiores

### 6.1 Hub de Clases (`/clases`)
* Visión general de la docencia.
* Diferenciación por instrumento: Batería vs. Cajón.
* Niveles cubiertos: principiantes, intermedios y avanzados.
* Enfoque adaptado tanto a adultos como a jóvenes/niños.

### 6.2 Landing Clases de Batería (`/clases/bateria`)
* Hero con vídeo/foto de batería.
* ¿Para quién es? (Desde quienes nunca han tocado hasta baterías que buscan técnica y groove).
* Ámbitos de aprendizaje: Independencia, técnica de baquetas, estilos (rock, pop, funk, latin), afinación y sonido.
* CTA dedicado a agendar clase de prueba de batería.

### 6.3 Landing Clases de Cajón (`/clases/cajon`)
* Hero con vídeo/foto de cajón flamenco/percusión.
* ¿Para quién es? (Apasionados del ritmo, flamencos, acompañamiento acústico).
* Ámbitos de aprendizaje: Técnica de manos, sonidos graves/agudos, patrones rítmicos, acompañamiento de guitarra/voz.
* CTA dedicado a agendar clase de prueba de cajón.

### 6.4 Producción Musical (`/produccion-musical`)
* Enfoque: Arreglos, dirección musical, producción de temas y proyectos musicales.
* Muestra de trabajos o estilo de producción.
* CTA de contacto directo para proyectos.

### 6.5 Grabación de Percusión (`/grabacion-percusion`)
* Enfoque: Grabación de baterías, cajón y percusión en estudio o envío de pistas a distancia (online).
* Equipamiento y acústica de estudio (`TODO`: detalles del equipo).
* CTA para solicitar presupuesto o enviar maqueta.

### 6.6 Storytelling "Sobre Malex" (`/malex`)
* Narrativa continua: Origen clásico (piano) -> Descubrimiento del ritmo y la batería -> Inmersión en el cajón flamenco -> Proyección en Granada y escenarios -> Pasión por transmitir la música.
* Enfoque humano e inspirador.

### 6.7 Galería Narrativa (`/galeria`)
* Filtros o bloques narrativos: *Conciertos & Escenario*, *Clases & Alumnos*, *Estudio & Producción*, *Backstage*.
* Imágenes en alta calidad con lightbox accesible.

---

## 7. Optimización Mobile UX

* **Priorización de Velocidad**: Carga prioritaria de texto e imágenes comprimidas (`WebP`/`AVIF`).
* **Botones Táctiles**: Zonas de clic de al menos `44px × 44px` con margen de separación.
* **Sticky Call-To-Action**: Acceso constante al botón de WhatsApp y Reserva sin necesidad de scroll excesivo.
* **Videos**: Autoplay deshabilitado en datos móviles si el usuario lo requiere, reemplazado por posters atractivos.

---

## 8. Elementos y Decisiones Pendientes (`TODO`)

* `TODO`: Confirmación exacta de modalidades de clase (físicas en local propio vs. a domicilio / online).
* `TODO`: Ubicación geográfica exacta de las clases presenciales (ciudad/dirección para SEO local).
* `TODO`: Selección de testimonios reales de alumnos con nombre e instrumento.
* `TODO`: Ficha técnica de estudio para las páginas de Producción y Grabación.
