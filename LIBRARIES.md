# Dependencias y uso

## Base
- **React 19 + Vite (rolldown)**: app principal.
- **Tailwind CSS 3.4 + PostCSS + Autoprefixer**: utilidades y estilos.
- **tailwindcss-animate**: animaciones utilitarias para componentes shadcn.
- **Alias `@` -> `src`**: definido en `vite.config.ts`.

## UI y componentes
- **shadcn/ui** (estilo New York, color Neutral, iconos Lucide): se añaden componentes con `npx shadcn@latest add <componente>`. Instalados: `button`, `card`, `input`.
- **Radix (incluido vía shadcn)**: primitives accesibles usadas por los componentes.
- **Magic UI CLI**: `@magicuidesign/cli` para añadir piezas/animaciones con `npx magicui add` cuando se necesiten.
- **clsx + tailwind-merge + class-variance-authority**: composición y variantes de clases (CVA usada en botones shadcn).
- **lucide-react**: iconos.

## Animaciones
- **Framer Motion**: se usa en `App.tsx` para transiciones de secciones.

## Formularios
- **react-hook-form + zod + @hookform/resolvers**: validación tipada en el formulario de contacto demo (email + mensaje) en `App.tsx`.

## Cómo añadir más componentes
- shadcn/ui: `npx shadcn@latest add <componente>` (ej. `button`, `card`, `input`, `accordion`, `dialog`, `sheet`).
- Magic UI: `npx magicui add` y elegir la pieza deseada.

## Pendiente / extensible
- Conectar el formulario a un servicio de envío (Formspree/Getform/EmailJS) si se quiere recibir correos reales.
- Limpiar `App.css` si no se usa.
