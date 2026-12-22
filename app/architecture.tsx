import { Monitor, CodeXml, Database, Cloud, ArrowRight, CreditCard, MessageCircle } from "lucide-react";
import { choose, type Locale } from "./i18n";
export function Architecture({slug,locale}:{slug:string;locale:Locale}){
 const t=(es:string,en:string)=>choose(locale,es,en);
 const config=slug==="walo"?{
 nodes:[{icon:Monitor,title:t("Vitrina y panel","Storefront and dashboard"),detail:"Next.js · React · TypeScript"},{icon:CodeXml,title:t("Aplicación y lógica","Application and logic"),detail:t("Auth.js · tiendas · productos · planes","Auth.js · stores · products · plans")},{icon:Database,title:t("Persistencia","Persistence"),detail:"Prisma · PostgreSQL"}],
 integrations:[{icon:Cloud,title:t("Imágenes","Images"),detail:"Cloudflare R2"},{icon:CreditCard,title:t("Pagos","Payments"),detail:"Khipu"}],
 evidence:t("13 pull requests integrados en el repositorio del equipo. Mis aportes incluyen productos, imágenes, planes y pruebas.","13 pull requests merged into the team repository. My contributions cover products, images, plans and tests."),
 note:t("Esquema funcional del proyecto colaborativo; no representa cada componente ni una transacción real.","Functional overview of the team project; it does not depict every component or a real transaction.")
 }:slug==="bosque-antiguo"?{
 nodes:[{icon:Monitor,title:t("Interfaz de compra","Shopping interface"),detail:"React · Bootstrap"},{icon:CodeXml,title:t("API de productos","Product API"),detail:"Java · Spring Boot · REST"},{icon:Database,title:t("Persistencia","Persistence"),detail:"Oracle"}],integrations:[],
 evidence:t("El microservicio de productos y la interfaz están publicados en repositorios separados. La demostración muestra el flujo del catálogo al carrito.","The product microservice and interface are published in separate repositories. The demo shows the catalogue-to-cart flow."),
 note:t("Esquema del módulo de productos; el proyecto colaborativo también contempla usuarios y ventas.","Overview of the product module; the team project also covers users and sales.")
 }:slug==="ingelinf"?{
 nodes:[{icon:Monitor,title:t("Sitio público","Public website"),detail:"Next.js · React"},{icon:CodeXml,title:t("Interfaz responsive","Responsive interface"),detail:"Bootstrap · CSS"},{icon:MessageCircle,title:t("Contacto comercial","Commercial contact"),detail:"WhatsApp · CTA"}],integrations:[],
 evidence:t("Sitio publicado en Vercel con diseño responsive y llamadas a la acción.","Website deployed on Vercel with responsive design and calls to action."),
 note:t("El formulario pertenece a la interfaz; no se representa un backend de persistencia de contactos.","The contact form is a front-end feature; no lead-persistence backend is shown.")
 }:null;
 if(!config)return null;
 return <section className="case-section"><h2>{t("Arquitectura y evidencia","Architecture and evidence")}</h2><div className="architecture" aria-label={t("Esquema funcional de arquitectura","Functional architecture overview")}><div className="architecture-flow">{config.nodes.map(({icon:Icon,title,detail},index)=><div className="architecture-step" key={title}>{index>0&&<ArrowRight className="architecture-arrow" size={18} aria-hidden="true"/>}<div className="architecture-node"><Icon size={23} strokeWidth={1.5}/><strong>{title}</strong><small>{detail}</small></div></div>)}</div>{config.integrations.length>0&&<div className="architecture-integrations"><span>{t("Integraciones de la aplicación","Application integrations")}</span>{config.integrations.map(({icon:Icon,title,detail})=><div key={title}><Icon size={17} aria-hidden="true"/><b>{title}:</b> {detail}</div>)}</div>}<p className="media-caption">{config.note}</p></div><div className="evidence-card"><strong>{t("Evidencia del proyecto","Project evidence")}</strong><p>{config.evidence}</p></div></section>
}
