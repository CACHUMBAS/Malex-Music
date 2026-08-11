# Rendimiento — MALEX 2.0

## Objetivos y Criterios
* **Métricas Core Web Vitals**: Maximizar LCP, CLS e INP.
* **Server Components**: Renderizar en el servidor todo el contenido estático para minimizar JavaScript en cliente.
* **Optimización de Imágenes y Vídeo**: Usar `next/image` con formatos modernos (`WebP`/`AVIF`) y lazy loading.
* **Animaciones**: Priorizar animaciones por CSS (`transform`, `opacity`) que no provoquen reflows ni afecten al hilo principal.

## Restricciones
* No sacrificar rendimiento por efectos visuales o animaciones pesadas.
