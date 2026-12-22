# Paulina Zúñiga · Diseño & Desarrollo

Portafolio profesional de Paulina Zúñiga, Analista Programador titulada y Diseñadora Gráfica con más de ocho años de experiencia en diseño. Una selección de proyectos web y gráficos, con casos de estudio, tecnologías y contribuciones.

**[Ver portafolio en línea](https://paulina-zuniga.vercel.app/)** · [LinkedIn](https://www.linkedin.com/in/paulina-zuniga/) · [GitHub](https://github.com/pauzunigaa)

![Vista previa del portafolio](public/recursos/portada-portafolio.jpg)

## Stack

- Next.js (App Router), React y TypeScript.
- CSS responsive, temas claro y oscuro, navegación y galerías.
- Exportación estática: sin servidor, base de datos ni variables de entorno necesarias.

## Desarrollo local

```bash
npm ci
npm run dev
```

Abre http://localhost:3000.

## Verificación y compilación

```bash
npm run typecheck
npm run build
```

El proyecto genera una exportación estática en `out/`. Para desplegar en Vercel, usa el preset de Next.js y el comando `npm run build`.

## Organización

| Ruta | Contenido |
| --- | --- |
| `app/page.tsx` | Página principal |
| `app/projects.ts` | Proyectos, contribuciones, tecnologías y recursos |
| `app/proyectos/[slug]/page.tsx` | Casos de estudio |
| `app/ui.tsx` | Navegación, tema, filtros y galería |
| `app/globals.css` | Identidad visual y diseño responsive |
| `public/` | CV, imágenes, vídeos y fuentes |

## Créditos y recursos

Los trabajos gráficos, marcas y materiales de clientes se muestran como ejemplos del trabajo profesional realizado; no se otorga licencia para su reutilización. Los proyectos colaborativos identifican las contribuciones de Paulina. Las fuentes incluyen sus licencias OFL en `public/fonts/`.

El repositorio no contiene claves, archivos de entorno ni dependencias instaladas.
