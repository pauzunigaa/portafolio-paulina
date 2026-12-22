import { Header, Dock, ProjectGallery } from "./ui";
import { CodeXml, PenTool, Eye, UsersRound, BriefcaseBusiness, GraduationCap, Download, Github, Linkedin, Mail, ChevronRight, Database, Wrench, Monitor, Palette, Search, CircleCheck, RefreshCcw, MapPin } from "lucide-react";
import { groups } from "./projects";
const process=[
 {icon:Search,title:"Entiendo",desc:"Requerimientos, contexto y objetivos."},
 {icon:PenTool,title:"Diseño",desc:"Estructura, flujo y lenguaje visual."},
 {icon:CodeXml,title:"Desarrollo",desc:"Componentes, lógica e integración."},
 {icon:CircleCheck,title:"Pruebo",desc:"Valido funcionalidad y experiencia."},
 {icon:RefreshCcw,title:"Mejoro",desc:"Itero con feedback y documentación."}
];
export default function Home(){
 return <><Header/><main>
 <section id="inicio" className="hero wrap">
 <div className="hero-copy">
 <p className="eyebrow hello"><span className="dot"/> HOLA, SOY PAULINA ZÚÑIGA</p>
 <h1>Analista Programador <span className="amp">&</span><br/><em>Diseñadora Gráfica.</em></h1>
 <p className="hero-description">Combino 8 años de experiencia laboral en diseño gráfico con el desarrollo de proyectos web y Full Stack. Diseño interfaces con criterio visual y construyo soluciones funcionales, pensando en las personas.</p>
 <div className="hero-actions"><a className="button button-dark" href="#proyectos">Ver proyectos <ChevronRight size={19}/></a><a className="button button-light" href="/recursos/Paulina_Zuniga_CV.pdf" download><Download size={18}/> Descargar CV</a></div>
 <p className="availability"><span className="dot"/> Abierta a oportunidades en desarrollo de software y diseño digital</p>
 </div>
 <div className="hero-art" aria-label="Identidad visual de Paulina que combina diseño gráfico y desarrollo web">
 <div className="art-backdrop"/><div className="art-grid"/>
 <div className="art-code"><div className="code-head"><span className="code-dots"><i/><i/><i/></span><span>portfolio.ts</span><CodeXml size={17}/></div><pre><span className="code-key">const</span> paulina = {'{'}{'\n'}  design: <span className="code-value">true</span>,{'\n'}  code: <span className="code-value">true</span>,{'\n'}  focus: <span className="code-string">"personas"</span>{'\n'}{'}'};</pre></div>
 <div className="art-image"><img src="/proyectos/ingelinf/portada.jpg" alt="Captura real del proyecto web Ingelinf"/></div>
 <div className="art-monogram"><span className="monogram">P<span>Z</span></span><div className="mono-divider"/><strong>Paulina Zúñiga</strong><small>Diseño & Desarrollo</small></div>
 <div className="art-label design-label"><PenTool size={24} strokeWidth={1.5}/><strong>Diseño visual</strong><small>Identidad · UX/UI</small></div>
 <div className="art-label code-label"><CodeXml size={24} strokeWidth={1.5}/><strong>Desarrollo web</strong><small>Frontend · Backend</small></div>
 <div className="art-swatches" aria-label="Paleta visual"><i/><i/><i/><i/><i/></div>
 </div>
 </section>
 <section id="perfil" className="section wrap profile-section"><div className="profile-copy"><span className="eyebrow">SOBRE MÍ</span><h2>Dos disciplinas,<br/><em>una misma mirada.</em></h2><p>Soy Analista Programador titulada en Duoc UC y Diseñadora Gráfica, con un diplomado en Aplicaciones de Diseño y Desarrollo Web de 190 horas.</p><p>Mi trayectoria creativa me permite entender un problema desde la comunicación y la experiencia de usuario; mi formación técnica me permite convertir esa idea en una solución digital.</p><div className="profile-location"><MapPin size={17}/> Región de Valparaíso, Chile</div></div>
 <div className="profile-bento"><div className="bento-stat"><span>8 años</span><p>de experiencia laboral<br/>en diseño gráfico</p></div><div className="bento-stat bento-second"><span>190 h</span><p>Diplomado en diseño<br/>y desarrollo web</p></div>
 <div className="bento-card"><Eye size={26} strokeWidth={1.5}/><h3>Diseño visual</h3><p>Comunicación, identidad, composición y experiencia de usuario.</p></div>
 <div className="bento-card"><CodeXml size={26} strokeWidth={1.5}/><h3>Desarrollo</h3><p>Interfaces, APIs REST, lógica de negocio y bases de datos.</p></div>
 <div className="bento-card bento-wide"><UsersRound size={26} strokeWidth={1.5}/><div><h3>Trabajo colaborativo</h3><p>Requerimientos, Scrum, Git y soluciones orientadas al cliente.</p></div></div></div></section>
 <ProjectGallery/>
 <section id="experiencia" className="section wrap"><div className="section-heading"><div><span className="eyebrow">TRAYECTORIA</span><h2>Experiencia y formación<span className="dot-text">.</span></h2></div><p>La experiencia profesional en diseño y mi formación en tecnología, en paralelo.</p></div>
 <div className="career-grid"><div className="career-block"><div className="career-head"><BriefcaseBusiness size={24}/><h3>Experiencia laboral</h3></div><div className="timeline">
 <article><span className="timeline-date">2020 — Actualidad</span><h4>Diseñadora Gráfica</h4><p className="institution">Letreros Luminex · Quilpué</p><p>Propuestas visuales, identidad, gráfica comercial, piezas digitales e impresas. Gestión de requerimientos y coordinación con clientes y equipos técnicos.</p></article>
 <article><span className="timeline-date">2019 — 2020</span><h4>Diseñadora Gráfica</h4><p className="institution">Full Impresos · Viña del Mar</p></article>
 <article><span className="timeline-date">2017</span><h4>Serigrafista</h4><p className="institution">Organic Style · Valparaíso</p><p>Producción gráfica y serigrafía.</p></article>
 </div></div><div className="career-block"><div className="career-head"><GraduationCap size={25}/><h3>Formación académica</h3></div><div className="timeline">
 <article><span className="timeline-date">2024 — 2026</span><h4>Analista Programador</h4><p className="institution">Duoc UC · Titulada</p><p>Desarrollo de software, Full Stack, bases de datos, APIs, arquitectura y metodologías ágiles.</p></article>
 <article><span className="timeline-date">190 horas</span><h4>Diplomado en Aplicaciones de Diseño y Desarrollo Web</h4><p className="institution">Duoc UC</p></article>
 <article><span className="timeline-date">2015 — 2018</span><h4>Diseño Gráfico</h4><p className="institution">Duoc UC · Titulada</p></article>
 </div></div></div>
 <div className="certifications"><h3>Formación complementaria</h3><div className="chips"><span>AWS Academy Cloud Foundations</span><span>IA aplicada a la gestión logística · Duoc UC</span><span>Gestión Ágil y Lean · UPLA</span><span>Design Thinking · UPLA</span><span>UX/UI · AIEP</span><span>Python Essentials · Cisco</span><span>HTML5 y CSS · SENCE</span></div></div></section>
 <section id="stack" className="section section-tinted"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">HERRAMIENTAS</span><h2>Mi stack<span className="dot-text">.</span></h2></div><p>Tecnologías y herramientas utilizadas en mis proyectos y trayectoria profesional.</p></div><div className="stack-grid">{groups.map((g,i)=>{const Icon=[Monitor,Database,Palette,Wrench][i];return <article key={g.title} className="stack-card"><Icon size={28} strokeWidth={1.5}/><h3>{g.title}</h3><p>{g.description}</p><div className="chips">{g.skills.map(s=><span key={s}>{s}</span>)}</div></article>})}</div></div></section>
 <section id="proceso" className="section wrap process-section"><div className="section-heading"><div><span className="eyebrow">METODOLOGÍA</span><h2>Cómo trabajo<span className="dot-text">.</span></h2></div></div><div className="process-grid">{process.map(({icon:Icon,title,desc})=><article key={title}><div className="process-icon"><Icon size={26} strokeWidth={1.5}/></div><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
 <section id="contacto" className="wrap section contact-section"><div className="contact-card"><div><span className="eyebrow">CONTACTO</span><h2>¿Hablamos?<br/><em>Creemos algo útil.</em></h2><p>Estoy abierta a nuevas oportunidades laborales y proyectos en los que pueda aportar desde el desarrollo de software y el diseño.</p></div><div className="contact-links"><a href="https://www.linkedin.com/in/paulina-zuniga/" target="_blank" rel="noreferrer"><Linkedin size={23}/><span><strong>LinkedIn</strong><small>Perfil profesional</small></span><ChevronRight size={20}/></a><a href="https://github.com/pauzunigaa" target="_blank" rel="noreferrer"><Github size={23}/><span><strong>GitHub</strong><small>Repositorios y contribuciones</small></span><ChevronRight size={20}/></a><a href="mailto:paulinazuniga.a@gmail.com"><Mail size={23}/><span><strong>Correo</strong><small>paulinazuniga.a@gmail.com</small></span><ChevronRight size={20}/></a><a href="/recursos/Paulina_Zuniga_CV.pdf" download><Download size={23}/><span><strong>Descargar CV</strong><small>Currículum en PDF</small></span><ChevronRight size={20}/></a></div></div></section>
 </main><footer className="wrap footer"><span>© 2026 Paulina Zúñiga</span><span>Diseño & desarrollo web · Chile</span></footer><Dock/></>
}
