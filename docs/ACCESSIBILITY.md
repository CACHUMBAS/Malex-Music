# Accesibilidad — MALEX 2.0

## Nivel Objetivo
* **WCAG 2.1 AA** como referencia mínima obligatoria.

## Criterios Mandatorios

### Contraste
* **Texto normal** sobre fondo: mínimo **4.5:1** (WCAG AA).
* **Texto grande** (≥ 24px o ≥ 19px bold): mínimo **3:1** (WCAG AA).
* **Componentes UI** (bordes de inputs, iconos informativos): mínimo **3:1**.
* Validar el contraste del naranja de marca sobre cada fondo donde se utilice.

### Focus Visible
* Todos los elementos interactivos deben mostrar un **anillo de foco visible** (`outline`) de `2px` en `--color-focus` con `offset: 2px`.
* Nunca eliminar `outline` sin proporcionar un indicador visual equivalente.

### Navegación por Teclado
* Orden de tabulación lógico y predecible.
* Todos los elementos interactivos accesibles con `Enter` y `Space`.
* Menú hamburger con trap de foco al abrirse.

### Touch Targets
* **Tamaño mínimo**: `44px × 44px` para todos los elementos interactivos en dispositivos táctiles.
* Separación mínima entre targets: `8px`.

### Reduced Motion
* Respetar siempre `prefers-reduced-motion` deshabilitando o simplificando animaciones.
* En Motion (`motion`): usar `useReducedMotion()` para condicionar animaciones.
* Ver implementación detallada en `docs/DESIGN_SYSTEM.md` → Sección 8.4.

### Texto sobre Imágenes
* Siempre usar overlay oscuro con opacidad suficiente para garantizar contraste del texto.
* Considerar `text-shadow` sutil o fondo semitransparente como fallback adicional.
* Verificar contraste sobre la zona más clara de la imagen, no sobre la media.

### Formularios
* Labels visibles y asociados al input con `htmlFor` / `id`.
* Mensajes de error descriptivos, no comunicar errores solo por color.
* Uso de `aria-describedby` para instrucciones o mensajes contextuales.
* Atributos `autocomplete` correctos en campos de contacto.

### Etiquetas ARIA y Atributos Alt
* Alternativas de texto claras para fotografías de contenido relevante.
* Iconos decorativos con `aria-hidden="true"`.
* Iconos informativos con `aria-label` o texto asociado.
