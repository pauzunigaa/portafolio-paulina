"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, UserRound, BriefcaseBusiness, FolderOpen, CodeXml, Mail, Sun, Moon, Github, Download, Linkedin, Palette, ArrowUpRight, ChevronRight, ExternalLink, PanelsTopLeft, Search, PenTool, CheckCircle2, RefreshCcw, Database, Wrench, Monitor, GraduationCap, MapPin, CircleCheck, Menu, X } from "lucide-react";
import { projects, groups, type Project } from "./projects";
const nav=[
 {id:"inicio",label:"Inicio",icon:House},{id:"perfil",label:"Perfil",icon:UserRound},{id:"proyectos",label:"Proyectos",icon:FolderOpen},{id:"experiencia",label:"Experiencia",icon:BriefcaseBusiness},{id:"stack",label:"Stack",icon:CodeXml},{id:"contacto",label:"Contacto",icon:Mail}
];
export function ThemeToggle(){
 const [dark,setDark]=useState(false);
 useEffect(()=>{const t=localStorage.getItem("pz-theme")==="dark";setDark(t);document.documentElement.dataset.theme=t?"dark":"light"},[]);
 return <button className="icon-button theme-button" title={dark?"Activar modo claro":"Activar modo oscuro"} aria-label={dark?"Activar modo claro":"Activar modo oscuro"} aria-pressed={dark} onClick={()=>{const t=!dark;setDark(t);document.documentElement.dataset.theme=t?"dark":"light";localStorage.setItem("pz-theme",t?"dark":"light")}}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button>
}
export function Header(){
 const pathname=usePathname();
 useEffect(()=>{if(!window.location.hash)window.scrollTo({top:0,behavior:"instant"})},[pathname]);
 return <header className="topbar"><div className="wrap header-inner"><Link href="/" className="wordmark" aria-label="Paulina Zúñiga, inicio"><span className="logo">P<span>Z</span></span><span className="wordmark-text">PAULINA ZÚÑIGA<small>DISEÑO & DESARROLLO</small></span></Link><div className="header-actions"><ThemeToggle/><a href="https://github.com/pauzunigaa" target="_blank" rel="noreferrer" className="icon-button github-top" title="GitHub" aria-label="GitHub"><Github size={20}/></a><a className="button button-dark header-cv" href="/recursos/Paulina_Zuniga_CV.pdf" download><Download size={16}/> Descargar CV</a></div></div></header>
}
export function Dock({home=true}:{home?:boolean}){
 const [active,setActive]=useState("inicio");
 useEffect(()=>{
   if(!home)return;
   const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)setActive(e.target.id)},{rootMargin:"-15% 0px -60% 0px",threshold:0});
   nav.forEach(n=>{const el=document.getElementById(n.id);if(el)io.observe(el)});
   return()=>io.disconnect();
 },[home]);
 return <nav aria-label="Navegación principal" className="dock">{nav.map(({id,label,icon:Icon})=><Link href={home?"#"+id:"/#"+id} key={id} aria-current={home&&active===id?"location":undefined} onClick={()=>setActive(id)} className={home&&active===id?"dock-item active":"dock-item"}><Icon size={21} strokeWidth={1.8}/><span>{label}</span></Link>)}</nav>
}
const filters=["Todos","Desarrollo web","Diseño gráfico","UX/UI"];
export function ProjectGallery(){
 const [filter,setFilter]=useState("Todos");
 const selected=projects.filter(p=>filter==="Todos"||(filter==="Desarrollo web"&&p.category.includes("Desarrollo"))||(filter==="Diseño gráfico"&&p.category==="Diseño gráfico")||(filter==="UX/UI"&&(p.category==="Diseño y UX/UI"||p.category==="Diseño y desarrollo")));
 return <section id="proyectos" className="section wrap"><div className="section-heading"><div><span className="eyebrow">PORTAFOLIO</span><h2>Trabajo seleccionado<span className="dot-text">.</span></h2></div><p>Proyectos que conectan tecnología, experiencia de usuario y comunicación visual.</p></div>
 <div className="filter-bar" aria-label="Filtrar proyectos">{filters.map(f=><button key={f} aria-pressed={filter===f} className={filter===f?"filter selected":"filter"} onClick={()=>setFilter(f)}>{f}</button>)}</div>
 <div className="projects-grid">{selected.map(p=><ProjectCard key={p.slug} p={p}/>)}</div></section>
}
function ProjectCard({p}:{p:Project}){
 return <Link href={"/proyectos/"+p.slug+"/"} className="project-card">
 <div className={"project-image "+(p.coverStyle??(!p.cover?"aqua-cover":""))}>{p.cover?<img src={p.cover} alt={p.coverAlt} loading="lazy"/>:<div className="aqua-art"><span className="aqua-word">Aqua<span>Bus</span></span><span className="aqua-caption">Prototipo UX/UI · Presentación en video</span><div className="wave one"/><div className="wave two"/></div>}</div>
 <div className="project-info"><div className="project-meta"><span>{p.category}</span>{p.year&&<span>{p.year}</span>}</div><div className="project-title"><h3>{p.title}</h3><span className="circle-link"><ChevronRight size={20}/></span></div><p>{p.summary}</p><div className="chips">{p.stack.slice(0,4).map(s=><span key={s}>{s}</span>)}</div></div></Link>
}
export function ProjectMedia({p}:{p:Project}){
 const [lightbox,setLightbox]=useState<{src:string;alt:string}|null>(null);
 useEffect(()=>{if(!lightbox)return; const f=(e:KeyboardEvent)=>{if(e.key==="Escape")setLightbox(null)};window.addEventListener("keydown",f); const previous=document.body.style.overflow;document.body.style.overflow="hidden"; return()=>{window.removeEventListener("keydown",f);document.body.style.overflow=previous}},[lightbox]);
 return <>{p.video&&<section className="case-section"><h2>Demostración</h2><video controls playsInline preload="metadata" poster={p.video.poster} src={p.video.src} className="project-video"/><p className="media-caption">{p.video.caption}</p></section>}{p.externalVideo&&<section className="case-section"><h2>Video de presentación</h2><div className="video-embed"><iframe src={p.externalVideo.embedUrl} title={p.externalVideo.title} allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"/></div><p className="media-caption">{p.externalVideo.caption} <a href={p.externalVideo.href} target="_blank" rel="noreferrer">Ver en Vimeo <ExternalLink size={14}/></a></p></section>}{p.gallery.length>0&&<section className="case-section"><h2>{p.galleryTitle??"Galería"}</h2><div className={"gallery "+(p.slug==="senor-de-los-completos"?"logo-gallery":"")}>{p.gallery.map(item=><figure key={item.src} className={item.wide?"gallery-wide":undefined}><button type="button" className="gallery-image" onClick={()=>setLightbox(item)} aria-label={"Ampliar "+item.caption}><img src={item.src} alt={item.alt} loading="lazy"/></button><figcaption>{item.caption}</figcaption></figure>)}</div></section>}
 {lightbox&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Imagen ampliada" onClick={()=>setLightbox(null)}><button autoFocus aria-label="Cerrar imagen" title="Cerrar" className="close" onClick={()=>setLightbox(null)}><X/></button><img src={lightbox.src} alt={lightbox.alt} onClick={e=>e.stopPropagation()}/></div>}</>
}
