# Arquitectura SEO — MALEX MUSIC

Estrategia de posicionamiento en motores de búsqueda (SEO) y estructura de palabras clave para **MALEX MUSIC**.

---

## 1. Estrategia de Intenciones de Búsqueda (Search Intent)

Cada ruta del sitio responde a una intención de búsqueda específica (transaccional, informativa o local):

| Ruta | Intención de Búsqueda | Tipo de Búsqueda | Palabras Clave Objetivo |
|---|---|---|---|
| `/` | Marca + Servicios generales | Comercial / Local | `Malex Music`, `Clases de música`, `Profesor de batería y cajón` |
| `/clases` | Formación musical en percusión | Comercial / Local | `Clases de percusión`, `Aprender batería y cajón` |
| `/clases/bateria` | Formación específica en batería | Transaccional / Local | `Clases de batería`, `Profesor de batería`, `Aprender batería desde cero` |
| `/clases/cajon` | Formación específica en cajón | Transaccional / Local | `Clases de cajón flamenco`, `Profesor de cajón`, `Aprender cajón` |
| `/produccion-musical` | Servicio de producción de audio | Transaccional | `Producción musical`, `Productor musical`, `Arreglos musicales` |
| `/grabacion-percusion` | Grabación de percusión en estudio | Transaccional | `Grabación de batería`, `Grabación de cajón`, `Percusión para canciones` |
| `/malex` | Información sobre el artista | Informativa / Marca | `Malex percusionista`, `Biografía Malex` |
| `/galeria` | Portafolio visual y actuaciones | Informativa | `Malex vídeos`, `Malex fotos conciertos` |
| `/contacto` | Contacto directo y ubicación | Transaccional / Local | `Contacto Malex Music`, `Reservar clase batería` |

---

## 2. Configuración de Metadatos por Ruta

```typescript
// Estructura de referencia para Metadata en Next.js App Router

// / (Homepage)
export const metadata = {
  title: "MALEX MUSIC | Clases de Batería, Cajón y Producción Musical",
  description: "Aprende batería y cajón con Malex, percusionista profesional con más de 20 años de experiencia. Clases para todos los niveles y servicios de producción musical.",
};

// /clases/bateria
export const metadataBateria = {
  title: "Clases de Batería | Aprende a Tu Ritmo con Malex Music",
  description: "Clases de batería personalizadas para principiantes, intermedios y avanzados. Desarrolla tu técnica, independencia y groove con un profesor profesional.",
};

// /clases/cajon
export const metadataCajon = {
  title: "Clases de Cajón Flamenco y Percusión | Malex Music",
  description: "Aprende a tocar el cajón flamenco y percusión acústica. Técnica de manos, ritmo y acompañamiento desde cero hasta nivel avanzado.",
};

// /produccion-musical
export const metadataProduccion = {
  title: "Producción Musical Profesional | Malex Music",
  description: "Servicios de producción musical, arreglos y dirección sonora para tus temas y proyectos discográficos.",
};

// /grabacion-percusion
export const metadataGrabacion = {
  title: "Grabación de Batería y Percusión en Estudio | Malex Music",
  description: "Pistas de batería y percusión real grabadas en estudio para tus proyectos musicales. Grabación presencial u online.",
};
```

---

## 3. SEO Local y Schema.org (JSON-LD)

Para captar alumnos de la zona geográfica local, se implementará el esquema `EducationalOrganization` / `MusicSchool` / `LocalBusiness`:

```json
{
  "@context": "https://schema.org",
  "@type": "MusicSchool",
  "name": "MALEX MUSIC",
  "image": "https://malexmusic.com/og-image.jpg",
  "@id": "https://malexmusic.com",
  "url": "https://malexmusic.com",
  "telephone": "TODO: Teléfono de contacto",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "TODO: Ciudad",
    "addressRegion": "TODO: Provincia",
    "addressCountry": "ES"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "10:00",
    "closes": "20:00"
  },
  "sameAs": [
    "https://www.instagram.com/malexdiaz_",
    "https://www.youtube.com/@malexdiaz80"
  ]
}
```

---

## 4. Requisitos SEO Pendientes (`TODO`)

* `TODO`: Confirmación de la ciudad/provincia exacta para incluir la ubicación geográfica en las etiquetas de título y meta descripciones (ej: "Clases de batería en [Ciudad]").
* `TODO`: Creación y optimización del perfil de Google Business Profile.
* `TODO`: Configuración de imágenes `og-image.jpg` optimizadas para compartir en redes sociales.
