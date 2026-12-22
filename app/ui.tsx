"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, UserRound, BriefcaseBusiness, FolderOpen, CodeXml, Mail, Sun, Moon, Github, Download, Linkedin, Palette, ArrowUpRight, ChevronRight, ExternalLink, PanelsTopLeft, Search, PenTool, CheckCircle2, RefreshCcw, Database, Wrench, Monitor, GraduationCap, MapPin, CircleCheck, Menu, X } from "lucide-react";
import { projects, type Project } from "./projects";
import { englishProject } from "./projects-en";
import { choose, homePath, casePath, type Locale } from "./i18n";
const nav=[
 {id:"inicio",label:"Inicio",icon:House},{id:"perfil",label:"Perfil",icon:UserRound},{id:"proyectos",label:"Proyectos",icon:FolderOpen},{id:"experiencia",label:"Experiencia",icon:BriefcaseBusiness},{id:"stack",label:"Stack",icon:CodeXml},{id:"contacto",label:"Contacto",icon:Mail}
];
export function ThemeToggle({locale="es"}:{locale?:Locale}){
 const t=(es:string,en:string)=>choose(locale,es,en);
 const [dark,setDark]=useState(false);
 useEffect(()=>{const t=localStorage.getItem("pz-theme")==="dark";setDark(t);document.documentElement.dataset.theme=t?"dark":"light"},[]);
 return <button className="icon-button theme-button" title={dark?t("Activar modo claro","Enable light mode"):t("Activar modo oscuro","Enable dark mode")} aria-label={dark?t("Activar modo claro","Enable light mode"):t("Activar modo oscuro","Enable dark mode")} aria-pressed={dark} onClick={()=>{const t=!dark;setDark(t);document.documentElement.dataset.theme=t?"dark":"light";localStorage.setItem("pz-theme",t?"dark":"light")}}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button>
}
export function Header({locale="es"}:{locale?:Locale}){
 const t=(es:string,en:string)=>choose(locale,es,en);
 const pathname=usePathname();
 const slug=pathname.match(/\/(?:proyectos|projects)\/([^/]+)/)?.[1];
 const alternate=locale==="en"?"es":"en";
 useEffect(()=>{document.documentElement.lang=locale},[locale]);
 useEffect(()=>{if(!window.location.hash)window.scrollTo({top:0,behavior:"instant"})},[pathname]);
 return <><a href="#main-content" className="skip-link">{t("Saltar al contenido","Skip to content")}</a><header className="topbar" lang={locale}><div className="wrap header-inner"><Link href={homePath(locale)} className="wordmark" aria-label={t("Paulina Zúñiga, inicio","Paulina Zúñiga, home")}><span className="logo">P<span>Z</span></span><span className="wordmark-text">PAULINA ZÚÑIGA<small>{t("DISEÑO & DESARROLLO","DESIGN & DEVELOPMENT")}</small></span></Link><div className="header-actions"><Link className="language-toggle" href={slug?casePath(alternate,slug):homePath(alternate)} hrefLang={alternate} aria-label={t("Ver versión en inglés","View Spanish version")} title={t("English","Español")}>{alternate.toUpperCase()}</Link><ThemeToggle locale={locale}/><a href="https://github.com/pauzunigaa" target="_blank" rel="noreferrer" className="icon-button github-top" title="GitHub" aria-label="GitHub"><Github size={20}/></a><a className="button button-dark header-cv" href="/recursos/Paulina_Zuniga_CV.pdf" download><Download size={16}/> {t("Descargar CV","CV (Spanish)")}</a></div></div></header></>
}
export function Dock({home=true,locale="es"}:{home?:boolean;locale?:Locale}){
 const [active,setActive]=useState("inicio");
 useEffect(()=>{
   if(!home)return;
   const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)setActive(e.target.id)},{rootMargin:"-15% 0px -60% 0px",threshold:0});
   nav.forEach(n=>{const el=document.getElementById(n.id);if(el)io.observe(el)});
   return()=>io.disconnect();
 },[home]);
 return <nav aria-label={choose(locale,"Navegación principal","Main navigation")} className="dock">{nav.map(({id,label,icon:Icon},i)=><Link href={home?"#"+id:homePath(locale)+"#"+id} key={id} aria-current={home&&active===id?"location":undefined} onClick={()=>setActive(id)} className={home&&active===id?"dock-item active":"dock-item"}><Icon size={21} strokeWidth={1.8}/><span>{locale==="en"?["Home","About","Projects","Experience","Stack","Contact"][i]:label}</span></Link>)}</nav>
}
const filters=["Todos","Desarrollo web","Diseño gráfico","UX/UI"];
export function ProjectGallery({locale="es"}:{locale?:Locale}){
 const t=(es:string,en:string)=>choose(locale,es,en);
 const [filter,setFilter]=useState("Todos");
 useEffect(()=>{if(new URLSearchParams(window.location.search).get("categoria")==="desarrollo")setFilter("Desarrollo web")},[]);
 const selected=projects.filter(p=>filter==="Todos"||(filter==="Desarrollo web"&&p.category.includes("Desarrollo"))||(filter==="Diseño gráfico"&&p.category==="Diseño gráfico")||(filter==="UX/UI"&&(p.category==="Diseño y UX/UI"||p.category==="Diseño y desarrollo")));
 return <section id="proyectos" className="section wrap"><div className="section-heading"><div><span className="eyebrow">{t("PORTAFOLIO","PORTFOLIO")}</span><h2>{t("Trabajo seleccionado","Selected work")}<span className="dot-text">.</span></h2></div><p>{t("Una selección de proyectos que conectan tecnología, experiencia de usuario y comunicación visual.","A selection of projects connecting technology, user experience and visual communication.")}</p></div>
 <div className="filter-bar" aria-label={t("Filtrar proyectos","Filter projects")}>{filters.map((f,i)=><button key={f} aria-pressed={filter===f} className={filter===f?"filter selected":"filter"} onClick={()=>setFilter(f)}>{locale==="en"?["All","Web development","Graphic design","UX/UI"][i]:f}</button>)}</div>
 <div className="projects-grid">{selected.map(p=><ProjectCard key={p.slug} p={locale==="en"?englishProject(p):p} locale={locale}/>)}</div></section>
}
function ProjectCard({p,locale}:{p:Project;locale:Locale}){
 return <Link href={casePath(locale,p.slug)} className="project-card">
 <div className={"project-image "+(p.coverStyle??(!p.cover?"aqua-cover":""))}>{p.cover?<img src={p.cover} alt={p.coverAlt} loading="lazy"/>:<div className="aqua-art"><span className="aqua-word">Aqua<span>Bus</span></span><span className="aqua-caption">Prototipo UX/UI · Presentación en video</span><div className="wave one"/><div className="wave two"/></div>}</div>
 <div className="project-info"><div className="project-meta"><span>{locale==="en"?({"Desarrollo":"Development","Diseño y desarrollo":"Design & development","Diseño y UX/UI":"Design & UX/UI","Diseño gráfico":"Graphic design"})[p.category]:p.category}</span>{p.year&&<span>{p.year}</span>}</div><div className="project-title"><h3>{p.title}</h3><span className="circle-link"><ChevronRight size={20}/></span></div><p>{p.summary}</p><div className="chips">{p.stack.slice(0,4).map(s=><span key={s}>{s}</span>)}</div></div></Link>
}
export function ProjectMedia({p,locale="es"}:{p:Project;locale?:Locale}){
 const t=(es:string,en:string)=>choose(locale,es,en);
 const trigger=useRef<HTMLButtonElement|null>(null);
 const close=useRef<HTMLButtonElement|null>(null);
 const [lightbox,setLightbox]=useState<{src:string;alt:string}|null>(null);
 useEffect(()=>{if(!lightbox)return; const f=(e:KeyboardEvent)=>{if(e.key==="Escape")setLightbox(null);if(e.key==="Tab"){e.preventDefault();close.current?.focus()}};window.addEventListener("keydown",f); const previous=document.body.style.overflow;document.body.style.overflow="hidden";close.current?.focus(); return()=>{window.removeEventListener("keydown",f);document.body.style.overflow=previous;trigger.current?.focus()}},[lightbox]);
 return <>{p.video&&<section className="case-section"><h2>{t("Demostración","Demo")}</h2><video controls playsInline preload="metadata" poster={p.video.poster} src={p.video.src} className="project-video"/><p className="media-caption">{p.video.caption}</p></section>}{p.externalVideo&&<section className="case-section"><h2>{t("Video de presentación","Presentation video")}</h2><div className="video-embed"><iframe src={p.externalVideo.embedUrl} title={p.externalVideo.title} allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"/></div><p className="media-caption">{p.externalVideo.caption} <a href={p.externalVideo.href} target="_blank" rel="noreferrer">{t("Ver en Vimeo","Watch on Vimeo")} <ExternalLink size={14}/></a></p></section>}{p.gallery.length>0&&<section className="case-section"><h2>{p.galleryTitle??t("Galería","Gallery")}</h2><div className={"gallery "+(p.slug==="senor-de-los-completos"?"logo-gallery":"")}>{p.gallery.map(item=><figure key={item.src} className={item.wide?"gallery-wide":undefined}><button type="button" className="gallery-image" onClick={e=>{trigger.current=e.currentTarget;setLightbox(item)}} aria-label={t("Ampliar ","Enlarge ")+item.caption}><img src={item.src} alt={item.alt} loading="lazy"/></button><figcaption>{item.caption}</figcaption></figure>)}</div></section>}
 {lightbox&&<div className="lightbox" role="dialog" aria-modal="true" aria-label={t("Imagen ampliada","Enlarged image")} onClick={()=>setLightbox(null)}><button ref={close} autoFocus aria-label={t("Cerrar imagen","Close image")} title={t("Cerrar","Close")} className="close" onClick={()=>setLightbox(null)}><X/></button><img src={lightbox.src} alt={lightbox.alt} onClick={e=>e.stopPropagation()}/></div>}</>
}
