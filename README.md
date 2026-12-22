# Paulina Zúñiga · Diseño & Desarrollo

Soy Analista Programador titulada en Duoc UC y Diseñadora Gráfica, con 8 años de experiencia laboral en diseño gráfico y un diplomado en Aplicaciones de Diseño y Desarrollo Web.

En este portafolio presento una selección de trabajos representativos de mi trayectoria profesional en diseño gráfico y de los proyectos de desarrollo web en los que he participado. Mi objetivo es combinar ambas áreas para crear soluciones digitales funcionales, con una identidad visual coherente y una buena experiencia de usuario.

**[Ver mi portafolio](https://paulina-zuniga.vercel.app/)** · [English version](https://paulina-zuniga.vercel.app/en/) · [LinkedIn](https://www.linkedin.com/in/paulina-zuniga/) · [GitHub](https://github.com/pauzunigaa)

![Vista previa de mi portafolio](public/recursos/portada-portafolio.jpg)

## Mis proyectos

### Desarrollo web y UX/UI

- **[WALO](https://paulina-zuniga.vercel.app/proyectos/walo/):** proyecto de título colaborativo. Participé en el desarrollo Full Stack de una plataforma de comercio electrónico para microemprendedores, principalmente en la gestión de productos, imágenes y planes de suscripción.
- **[Ingelinf](https://paulina-zuniga.vercel.app/proyectos/ingelinf/):** diseño y desarrollo frontend de una web corporativa de seguridad y automatización.
- **[Bosque Antiguo](https://paulina-zuniga.vercel.app/proyectos/bosque-antiguo/):** tienda online desarrollada en equipo con una arquitectura de microservicios. Mi participación se centró en el servicio de productos.
- **[AquaBus](https://paulina-zuniga.vercel.app/proyectos/aquabus/):** propuesta de transporte acuático sostenible, con foco en el diseño UX/UI, prototipado y gestión del proyecto.

### Diseño gráfico

- **[Urbano × Coca-Cola](https://paulina-zuniga.vercel.app/proyectos/urbano-coca-cola/):** gráfica comercial y adaptación de marca para un punto de venta en Concón.
- **[Savory · Papudo](https://paulina-zuniga.vercel.app/proyectos/savory-papudo/):** aplicación gráfica de marca en una torre de salvavidas.
- **[El Señor de los Completos](https://paulina-zuniga.vercel.app/proyectos/senor-de-los-completos/):** redibujo de logotipo y diseño de señalética comercial.
- **[Skyway](https://paulina-zuniga.vercel.app/proyectos/skyway/):** diseño de señalética corporativa y montaje de fachada.

## Tecnologías del portafolio

- **Next.js y React:** estructura del sitio, componentes y páginas de proyectos.
- **TypeScript:** tipado y organización del código.
- **CSS:** diseño responsive, identidad visual y modos claro y oscuro.
- **Lucide React:** iconografía de la interfaz.
- **GitHub y Vercel:** control de versiones y despliegue automático desde la rama `main`.

El sitio cuenta con versiones en español e inglés, filtros por tipo de proyecto, galerías de imágenes, videos, casos de estudio con diagramas de arquitectura y acceso a mi currículum en español. Su arquitectura es estática, por lo que no requiere una base de datos ni un servidor propio.

## Ejecutar el proyecto localmente

Para revisar el código o ejecutar el portafolio en un entorno local:

```bash
git clone https://github.com/pauzunigaa/portafolio-paulina.git
cd portafolio-paulina
npm ci
npm run dev
```

El sitio estará disponible en [http://localhost:3000](http://localhost:3000).

## Verificación y compilación

```bash
npm run check
```

Este comando verifica el tipado de TypeScript, genera la versión de producción en `out/` y ejecuta las pruebas de las páginas exportadas, los recursos y los enlaces internos.

## Estructura del proyecto

| Ruta | Contenido |
| --- | --- |
| `app/home.tsx` | Página principal compartida por ambos idiomas |
| `app/en/` | Rutas de la versión en inglés |
| `app/projects.ts` y `app/projects-en.ts` | Información y traducciones de los proyectos |
| `app/architecture.tsx` | Diagramas funcionales de los proyectos técnicos |
| `app/proyectos/[slug]/page.tsx` | Páginas de los casos de estudio |
| `app/ui.tsx` | Componentes de navegación, tema visual, filtros y galerías |
| `app/globals.css` | Estilos, identidad visual y diseño responsive |
| `public/` | CV, imágenes, videos y tipografías |
| `tests/` | Comprobaciones de la versión compilada |

## Créditos y consideraciones

Los trabajos gráficos y digitales de este portafolio forman parte de mi trayectoria profesional y académica.

En los proyectos colaborativos, detallo mi participación y mis principales contribuciones, reconociendo el trabajo de cada equipo.

Las marcas y piezas gráficas pertenecientes a clientes se presentan únicamente con fines de portafolio profesional. Las tipografías utilizadas cuentan con sus respectivas licencias OFL, disponibles en `public/fonts/`.

## Contacto

Estoy abierta a nuevas oportunidades laborales y proyectos en los que pueda aportar desde el desarrollo de software y el diseño.

- [LinkedIn](https://www.linkedin.com/in/paulina-zuniga/)
- [Mi portafolio](https://paulina-zuniga.vercel.app/)
- [Descargar mi CV](https://paulina-zuniga.vercel.app/recursos/Paulina_Zuniga_CV.pdf)

