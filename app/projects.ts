export type Project = {
 slug:string;title:string;subtitle:string;category:"Desarrollo"|"Diseño y desarrollo"|"Diseño y UX/UI"|"Diseño gráfico";type:string;
 year?:string;cover:string;coverAlt:string;coverCaption?:string;galleryTitle?:string;coverStyle?:"brand"|"brand-dark";summary:string;challenge:string;solution:string;role:string;
 contributions:string[];stack:string[];gallery:{src:string;alt:string;caption:string;wide?:boolean}[];
 links:{label:string;href:string}[]; externalVideo?:{embedUrl:string;href:string;title:string;caption:string}; video?:{src:string;poster:string;caption:string};note?:string
};
export const projects:Project[]=[
{
slug:"walo",title:"WALO",subtitle:"Una plataforma de comercio electrónico para microemprendedores",category:"Desarrollo",type:"Proyecto de título · Duoc UC · Colaborativo",year:"2026",
cover:"/proyectos/walo/portada.jpg",coverAlt:"Pantalla inicial de la plataforma WALO",
summary:"Una plataforma SaaS con tiendas independientes, catálogos públicos, pagos y suscripciones. Participé como desarrolladora Full Stack en el equipo.",
challenge:"Facilitar la digitalización de pequeños negocios, con una tienda online administrable sin conocimientos técnicos.",
solution:"El equipo desarrolló una plataforma multitenant: autenticación, tiendas independientes, productos y categorías, vitrina pública, carrito, pedidos vía WhatsApp, pagos Khipu, planes y suscripciones, analítica y moderación.",
role:"Desarrolladora Full Stack · equipo de título de Duoc UC",
contributions:["Gestión de productos: creación, listado, edición y estados de visibilidad.","Categorías, relaciones con productos e imágenes almacenadas en Cloudflare R2.","Planes de suscripción y límites de uso; modelado de datos con Prisma.","Moderación de tiendas, aceptación de términos y mejoras en onboarding.","Pruebas con Vitest, mejoras del panel y recorridos guiados con Driver.js.","13 pull requests integrados en el repositorio original del equipo."],
stack:["Next.js","React","TypeScript","Tailwind CSS","Node.js","Auth.js","PostgreSQL","Prisma","Docker","Cloudflare R2","Khipu","Vitest","GitHub Actions"],
gallery:[{src:"/proyectos/walo/productos.jpg",alt:"Listado de productos de WALO",caption:"Administración de productos"},{src:"/proyectos/walo/categorias.jpg",alt:"Vista de categorías",caption:"Gestión de categorías"},{src:"/proyectos/walo/planes.jpg",alt:"Detalle del plan y límites",caption:"Planes y límites de suscripción"},{src:"/proyectos/walo/recorrido.jpg",alt:"Recorrido guiado en la interfaz",caption:"Experiencia guiada"},{src:"/proyectos/walo/carrito.jpg",alt:"Carrito de la vitrina pública con datos identificatorios cubiertos",caption:"Experiencia de compra del equipo"}],
links:[{label:"Repositorio del equipo",href:"https://github.com/cocontador/walo-saas"},{label:"Evidencia de mis contribuciones",href:"https://github.com/pauzunigaa/pauzunigaa/blob/main/proyectos/walo.md"}],
video:{src:"/proyectos/walo/demo-productos.mp4",poster:"/proyectos/walo/productos.jpg",caption:"Demostración de creación de producto (16 segundos). Fragmento local anonimizado, sin datos de pago ni audio."},
note:"El proyecto corresponde al trabajo colaborativo del equipo. Mis aportes están delimitados arriba; la demostración no acredita una transacción de pago completada."
},
{
slug:"ingelinf",title:"Ingelinf",subtitle:"Web corporativa de servicios de seguridad y automatización",category:"Diseño y desarrollo",type:"Proyecto para cliente · Web corporativa",year:"2026",
cover:"/proyectos/ingelinf/portada.jpg",coverAlt:"Portada de la web corporativa Ingelinf y formulario de cotización",summary:"Diseño visual y desarrollo de una landing page responsive orientada a presentar servicios y facilitar el contacto comercial.",
challenge:"Comunicar de manera clara los servicios de Ingelinf y facilitar el contacto de potenciales clientes en cualquier dispositivo.",
solution:"Una página corporativa responsive con secciones orientadas a servicios, beneficios y conversión; componentes reutilizables, CTAs de WhatsApp y formulario de contacto a nivel de interfaz.",
role:"Diseño visual · UX/UI · desarrollo frontend",
contributions:["Estructura de contenidos y jerarquía visual.","Diseño de interfaz y adaptación responsive con Bootstrap.","Implementación de componentes reutilizables en Next.js.","SEO técnico básico: metadata, robots y sitemap.","Llamadas a la acción, integración de WhatsApp y despliegue en Vercel."],
stack:["Next.js","React","JavaScript","Bootstrap","CSS","SEO","Vercel","Git"],
gallery:[{src:"/proyectos/ingelinf/servicios.jpg",alt:"Secciones de servicios de Ingelinf",caption:"Servicios y llamadas a la acción"}],
links:[{label:"Visitar sitio",href:"https://ingelinf.vercel.app/"},{label:"Caso de estudio",href:"https://github.com/pauzunigaa/pauzunigaa/blob/main/proyectos/ingelinf.md"}],
note:"Se muestran únicamente capturas autorizadas de la interfaz pública. El formulario se implementó a nivel de interfaz; la persistencia de leads fue planificada, no se presenta como terminada."
},
{
slug:"bosque-antiguo",title:"Bosque Antiguo",subtitle:"Tienda online de un vivero con arquitectura de microservicios",category:"Desarrollo",type:"Proyecto académico · Duoc UC · Colaborativo",year:"2025",
cover:"/proyectos/bosque/catalogo.jpg",coverAlt:"Catálogo de productos de Bosque Antiguo",summary:"E-commerce con experiencia de catálogo y compra en React, y servicios backend en Java y Spring Boot. Mi foco fue el microservicio de productos.",
challenge:"Diseñar y desarrollar una tienda web para vivero con separación entre la interfaz de compra y servicios backend.",
solution:"La solución del equipo integra catálogo, detalle de productos, carrito e interfaces de gestión, con microservicios de productos, usuarios y ventas.",
role:"Desarrollo Full Stack · foco en microservicio de productos",
contributions:["Participación en el desarrollo del microservicio de productos con Java y Spring Boot.","Integración de APIs REST y persistencia con Oracle.","Colaboración en la interfaz web y diseño responsive.","Aplicación de buenas prácticas de separación de responsabilidades y control de versiones."],
stack:["React","JavaScript","Bootstrap","Java 17","Spring Boot","Oracle","Maven","REST","Git"],
gallery:[{src:"/proyectos/bosque/inicio.jpg",alt:"Inicio del vivero",caption:"Página de inicio"},{src:"/proyectos/bosque/detalle.jpg",alt:"Detalle de producto",caption:"Detalle de producto"},{src:"/proyectos/bosque/carrito.jpg",alt:"Carrito de compras de la tienda",caption:"Flujo de carrito"}],
links:[{label:"Código frontend",href:"https://github.com/pauzunigaa/bosque-antiguo-react"},{label:"Código backend",href:"https://github.com/pauzunigaa/bosque-antiguo-producto"},{label:"Caso de estudio",href:"https://github.com/pauzunigaa/pauzunigaa/blob/main/proyectos/bosque-antiguo.md"}],
video:{src:"/proyectos/bosque/demo.mp4",poster:"/proyectos/bosque/catalogo.jpg",caption:"Navegación desde el catálogo hasta el carrito (13 segundos)."},
note:"La grabación muestra el trabajo del equipo en una versión local más completa que determinadas ramas públicas del repositorio."
},
{
slug:"urbano-coca-cola",title:"Urbano × Coca-Cola",subtitle:"Imagen de punto de venta y gráfica comercial en Concón",category:"Diseño gráfico",type:"Proyecto comercial · Concón, Chile",year:"2026",
cover:"/proyectos/urbano/logo.webp",coverAlt:"Logotipo de Urbano Minimarket en formato circular",coverStyle:"brand",coverCaption:"Identidad visual de Urbano Minimarket.",
summary:"Adaptación gráfica integral para el local Urbano en Concón: vitrina, señalética, exhibidores y piezas promocionales de diversas marcas del portafolio Coca-Cola.",
challenge:"Coordinar la comunicación visual de varias marcas en un punto de venta, respetando sus identidades y las dimensiones de cada superficie, sin perder legibilidad.",
solution:"Preparé propuestas que integran gráfica exterior, vitrinas, señalética interior, cabeceras y laterales de exhibición y comunicación de promociones. Las piezas se presentaron en contexto para facilitar la revisión visual y su preparación para producción.",
role:"Diseño gráfico · adaptación de campañas · gráfica de punto de venta",
contributions:["Adaptación de recursos de las marcas Coca-Cola, Del Valle y otras campañas al entorno del local.","Composición de gráfica para vitrinas, exhibidores y laterales de promoción.","Jerarquía visual de producto, mensaje comercial y señalización.","Montajes en fotografías y preparación de propuestas ajustadas a los formatos del espacio."],
stack:["Gráfica comercial","Retail / POP","Señalética","Montaje digital","Adaptación de marca"],
gallery:[{src:"/proyectos/urbano/vitrina.jpg",alt:"Arte de gran formato para la vitrina de Urbano con la campaña Coca-Cola Zero Cafeína",caption:"Arte de vitrina · adaptación de campaña Coca-Cola Zero Cafeína"},{src:"/proyectos/urbano/fachada.jpg",alt:"Fachada de Urbano con gráfica Coca-Cola y señalética comercial",caption:"Fachada y comunicación exterior · documentación de la propuesta"},{src:"/proyectos/urbano/exhibidor.jpg",alt:"Exhibidor de madera con adaptación gráfica de Del Valle",caption:"Aplicación de marca en exhibidor interior"},{src:"/proyectos/urbano/zona-ahorro.jpg",alt:"Exhibidor del local con cabecera de zona ahorro",caption:"Cabecera promocional · zona de ahorro"},{src:"/proyectos/urbano/lateral.jpg",alt:"Arte vertical Zona Ahorro Coca-Cola",caption:"Pieza gráfica vertical para exhibidor"}],
links:[{label:"Ver publicación del proyecto en Instagram",href:"https://www.instagram.com/p/DezUhubkcaw/?img_index=1"}],
note:"Trabajos de adaptación y composición realizados en el contexto profesional de gráfica comercial. Las marcas y campañas originales pertenecen a sus titulares. Las imágenes locales provienen de la presentación de diseño, no de una verificación de la instalación final; la publicación del proyecto se enlaza por separado."
},
{
slug:"savory-papudo",title:"Savory · Papudo",subtitle:"Identidad de marca aplicada a una torre de salvavidas",category:"Diseño gráfico",type:"Proyecto comercial · Papudo, Chile",
cover:"/proyectos/savory/montaje-lateral.webp",coverAlt:"Montaje lateral de gráfica Savory sobre torre de salvavidas en la playa de Papudo",coverCaption:"Montaje digital lateral de la propuesta de revestimiento de la torre.",
summary:"Proyecto de gráfica exterior de gran formato para una torre de salvavidas en Papudo, combinando identidad Savory, elementos estivales y señalética de seguridad.",
challenge:"Adaptar la identidad visual y los mensajes de campaña a la estructura de una torre de salvavidas, priorizando el reconocimiento de la función de seguridad en el entorno de playa.",
solution:"Desarrollé una propuesta para distintos lados de la estructura con gráfica de PVC tensada sobre bastidores, un sistema visual acuático e iconografía de verano, y una franja de alto contraste para identificar a salvavidas.",
role:"Diseño gráfico · adaptación de marca · montaje de gran formato",
contributions:["Composición de las gráficas para superficies laterales y posteriores de la torre.","Integración de la marca, la identidad estival y los elementos gráficos de campaña.","Jerarquización del mensaje de salvavidas mediante contraste y tamaño.","Montajes digitales de las vistas de la estructura y adaptación al formato del soporte."],
stack:["Gran formato","Gráfica exterior","Comunicación visual","PVC tensado","Montaje digital"],
gallery:[{src:"/proyectos/savory/montaje-posterior.webp",alt:"Montaje posterior de torre de salvavidas con revestimiento Savory",caption:"Vista posterior · montaje digital"}],
links:[{label:"Ver publicación del proyecto en Instagram",href:"https://www.instagram.com/p/DUYl9KJkV6E/?img_index=1"}],
note:"Las imágenes de la galería son los montajes de diseño entregados para el proyecto. Savory y Nestlé son marcas de sus respectivos titulares; la participación corresponde a la adaptación gráfica en el entorno."
},
{
slug:"senor-de-los-completos",title:"El Señor de los Completos",subtitle:"Recuperación de logotipo y diseño de señalética comercial",category:"Diseño gráfico",type:"Proyecto comercial · Recuperación de identidad visual",
cover:"/proyectos/senor-completos/logo-portada.webp",coverAlt:"Logotipo final de El Señor de los Completos sobre fondo negro",coverStyle:"brand-dark",coverCaption:"Logotipo recuperado y preparado para gráfica comercial.",
summary:"Redibujo de un logotipo recibido en baja calidad y aplicación de la identidad recuperada al letrero frontal y a un letrero circular tipo botón.",
challenge:"Recuperar un logotipo recibido en baja resolución, manteniendo su identidad y sus personajes, y adaptarlo a soportes de señalética comercial con buena legibilidad.",
solution:"Redibujé los elementos de la marca existente: ilustraciones, contornos, tipografía y composición. A partir del arte recuperado, preparé el diseño del letrero frontal de gran formato y un montaje del letrero circular tipo botón, manteniendo la coherencia visual de la marca.",
role:"Diseño gráfico · redibujo de logotipo · señalética comercial",
contributions:["Análisis de la referencia recibida y sus elementos de identidad.","Redibujo de las ilustraciones y limpieza de contornos.","Recuperación de color, definición y legibilidad de los elementos tipográficos.","Preparación de un arte de mejor calidad para aplicaciones de la marca.","Diseño y composición del letrero frontal con identidad y comunicación comercial.","Adaptación de la gráfica a un letrero circular tipo botón y presentación del montaje digital."],
stack:["Redibujo","Identidad visual","Ilustración","Señalética","Gran formato","Montaje digital"],
galleryTitle:"Proceso y aplicaciones",
gallery:[{src:"/proyectos/senor-completos/logo-original.webp",alt:"Referencia original del logotipo de El Señor de los Completos, con baja resolución",caption:"Antes · referencia original en baja calidad"},{src:"/proyectos/senor-completos/logo-redibujado.webp",alt:"Versión redibujada del logotipo, con contornos y colores definidos",caption:"Después · logotipo reconstruido"},{src:"/proyectos/senor-completos/boton-montaje.webp",alt:"Montaje del letrero circular tipo botón con el logotipo recuperado",caption:"Aplicación de marca · montaje de letrero tipo botón"},{src:"/proyectos/senor-completos/letrero-frontal.webp",alt:"Arte horizontal del letrero frontal de El Señor de los Completos",caption:"Aplicación de marca · arte del letrero frontal",wide:true}],
links:[{label:"Ver publicación del proyecto en Instagram",href:"https://www.instagram.com/p/CzuA5C9vK1O/?img_index=1"}],
note:"Redibujo y recuperación de una identidad preexistente; no se atribuye la creación original del logotipo o sus personajes. Las aplicaciones muestran el arte y el montaje de señalética comercial, no una verificación de su instalación."
},
{
slug:"skyway",title:"Skyway",subtitle:"Señalética corporativa para fachada de local comercial",category:"Diseño gráfico",type:"Proyecto comercial · Fachada y señalética",
cover:"/proyectos/skyway/montaje.webp",coverAlt:"Montaje de la propuesta de letrero Skyway sobre la fachada del local",coverCaption:"Montaje digital de la propuesta sobre la fotografía de la fachada.",
summary:"Diseño y adaptación de la gráfica exterior de Skyway, especializada en vestuario corporativo y de trabajo, con señalética de gran formato y montaje sobre la fachada.",
challenge:"Comunicar la marca y los servicios de Skyway en un letrero de formato horizontal, manteniendo una lectura clara desde la vía pública y aprovechando las superficies frontal y lateral.",
solution:"Preparé una composición que integra la identidad de la empresa, categorías de servicio y datos de contacto, combinando los colores corporativos y una tipografía de alta legibilidad. El montaje digital permitió visualizar la propuesta en el espacio.",
role:"Diseño gráfico · composición de señalética · montaje digital",
contributions:["Adaptación de la identidad corporativa a una fachada comercial.","Composición y jerarquía de la información en gran formato.","Preparación de artes para el letrero frontal y adaptación al lateral.","Montaje de la propuesta sobre la fotografía del local."],
stack:["Señalética corporativa","Gran formato","Composición","Montaje digital"],
gallery:[{src:"/proyectos/skyway/letrero-frontal.webp",alt:"Arte final propuesto del letrero frontal Skyway",caption:"Arte de letrero frontal · composición y jerarquía visual"}],
links:[{label:"Ver publicación del resultado en Instagram",href:"https://www.instagram.com/p/DfVNQS3n5zF/?img_index=1"}],
note:"Se muestra el montaje y el arte proporcionados. La instalación final está referenciada mediante el enlace a la publicación del proyecto; no se ha presentado el montaje como una fotografía final."
},
{
slug:"aquabus",title:"AquaBus",subtitle:"Prototipo de transporte acuático sostenible",category:"Diseño y UX/UI",type:"Proyecto académico · Duoc UC",year:"2024",cover:"/proyectos/aquabus/logo.webp",coverAlt:"Logotipo de AquaBus con un barco y un sol sobre ondas de agua",coverStyle:"brand",coverCaption:"Identidad visual del proyecto AquaBus.",
summary:"Propuesta de experiencia digital para promover el transporte acuático sostenible, con diseño de interfaz, prototipado y gestión ágil.",
challenge:"Diseñar una solución de transporte acuático con una interfaz clara y accesible, orientada a las personas usuarias.",
solution:"Prototipo de experiencia digital en Figma. El trabajo se enfocó en conceptualización, planificación, diseño y presentación; no se presenta como una aplicación desplegada.",
role:"Gestión de proyecto · Diseño UX/UI",
contributions:["Planificación y coordinación del proyecto mediante Scrum.","Diseño de la interfaz completa con principios de UX/UI.","Prototipado interactivo en Figma y presentación de la propuesta."],
stack:["Figma","UX/UI","Prototipado","Scrum","Design Thinking"],gallery:[],links:[{label:"Ver presentación en Vimeo",href:"https://vimeo.com/1038450241/1e6ae3abdb?fl=pl&fe=sh"}],
externalVideo:{embedUrl:"https://player.vimeo.com/video/1038450241?h=1e6ae3abdb&title=0&byline=0&portrait=0&dnt=1",href:"https://vimeo.com/1038450241/1e6ae3abdb?fl=pl&fe=sh",title:"AquaBus — Presentación del proyecto",caption:"Video de presentación del proyecto académico."},
note:"Proyecto académico de diseño y prototipado; no corresponde a una aplicación en producción."
}
];
export const groups=[
 {title:"Frontend",description:"Interfaces web",skills:["React","Next.js","TypeScript","JavaScript","HTML5","CSS3","Tailwind CSS","Bootstrap"]},
 {title:"Backend y datos",description:"Lógica y persistencia",skills:["Java","Spring Boot","Node.js","Python","APIs REST","PostgreSQL","Prisma","Oracle","SQL","MySQL"]},
 {title:"Diseño y UX/UI",description:"Identidad y experiencia",skills:["Figma","Illustrator","Photoshop","InDesign","Diseño visual","Prototipado","Design Thinking"]},
 {title:"Herramientas y calidad",description:"Desarrollo colaborativo",skills:["Git","GitHub","Docker","Vitest","GitHub Actions","Postman","Jira","Confluence","Scrum","AWS EC2"]}
];
