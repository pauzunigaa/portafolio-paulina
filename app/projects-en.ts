import type { Project } from "./projects";
type Translation = Pick<Project,"subtitle"|"type"|"coverAlt"|"summary"|"challenge"|"solution"|"role"|"contributions"> & { captions:string[]; labels:string[]; coverCaption?:string; galleryTitle?:string; note?:string; videoCaption?:string };
const translations:Record<string,Translation>={
"walo":{
 subtitle:"An e-commerce platform for small entrepreneurs",type:"Duoc UC capstone · Team project",coverAlt:"WALO platform home screen",
 summary:"A SaaS platform with independent stores, public catalogues, payments and subscriptions. I contributed as a full-stack developer on the team.",
 challenge:"Help small businesses go digital with online stores that can be managed without technical knowledge.",
 solution:"The team built a multi-tenant platform with authentication, independent stores, products and categories, public storefronts, carts, WhatsApp orders, Khipu payments, subscription plans, analytics and moderation.",
 role:"Full-stack developer · Duoc UC capstone team",
 contributions:["Product management: creation, listing, editing and visibility states.","Categories, product relationships and images stored on Cloudflare R2.","Subscription plans and usage limits; data modelling with Prisma.","Store moderation, acceptance of terms and onboarding improvements.","Vitest tests, dashboard improvements and guided tours using Driver.js.","13 pull requests merged into the original team repository."],
 captions:["Product administration","Category management","Subscription plans and limits","Guided onboarding","The team's shopping experience (identifying information covered)"],labels:["Team repository","Evidence of my contributions"],
 videoCaption:"Product creation demo (16 seconds). Anonymised local excerpt, with no payment data or audio.",
 note:"This was a collaborative team project. My contributions are described above; the demo does not establish that a payment transaction was completed."
},
"ingelinf":{
 subtitle:"Corporate website for security and automation services",type:"Client project · Corporate website",coverAlt:"Ingelinf corporate landing page and quote form",
 summary:"Visual design and development of a responsive landing page to present services and facilitate commercial enquiries.",
 challenge:"Clearly communicate Ingelinf's services and help potential clients get in touch from any device.",
 solution:"A responsive corporate page with sections for services, benefits and conversion, reusable components, WhatsApp calls to action and a front-end contact form.",
 role:"Visual design · UX/UI · Frontend development",
 contributions:["Content structure and visual hierarchy.","Interface design and responsive implementation with Bootstrap.","Reusable Next.js components.","Basic technical SEO: metadata, robots and sitemap.","Calls to action, WhatsApp integration and Vercel deployment."],
 captions:["Services and calls to action"],labels:["Visit website","Case study"],
 note:"Only authorised screenshots of the public interface are shown. The form was implemented on the front end; lead persistence was planned and is not presented as completed."
},
"bosque-antiguo":{
 subtitle:"Online plant nursery with a microservices architecture",type:"Duoc UC academic project · Team project",coverAlt:"Bosque Antiguo product catalogue",
 summary:"An e-commerce project with a React shopping interface and Java/Spring Boot backend services. My focus was the product microservice.",
 challenge:"Design and develop a nursery web store with separation between the shopping interface and backend services.",
 solution:"The team integrated catalogue, product detail, cart and administration interfaces with product, user and sales microservices.",
 role:"Full-stack development · Product microservice focus",
 contributions:["Contributed to the product microservice using Java and Spring Boot.","REST API integration and Oracle persistence.","Collaborated on the web interface and responsive design.","Applied separation of concerns and version control practices."],
 captions:["Home page","Product details","Shopping cart flow"],labels:["Frontend code","Backend code","Case study"],
 videoCaption:"Navigation from the catalogue to the cart (13 seconds).",
 note:"The recording shows a more complete local version of the team's work than certain public repository branches."
},
"urbano-coca-cola":{
 subtitle:"Point-of-sale branding and retail graphics in Concón",type:"Commercial project · Concón, Chile",coverAlt:"Circular Urbano Minimarket logo",coverCaption:"Urbano Minimarket visual identity.",
 summary:"Retail graphic adaptations for the Urbano shop in Concón, including windows, signage, displays and promotional materials for brands in the Coca-Cola portfolio.",
 challenge:"Coordinate several brands in one retail space while respecting their identities, surface dimensions and readability.",
 solution:"I prepared exterior graphics, window artwork, interior signage, display headers and side panels, and promotional communication. The proposals were placed in context to help clients review them and prepare for production.",
 role:"Graphic design · Campaign adaptation · Point-of-sale graphics",
 contributions:["Adapted Coca-Cola, Del Valle and other campaign assets to the retail environment.","Designed window, display and promotional side-panel layouts.","Established visual hierarchy for products, promotions and signage.","Prepared photo mockups and proposals for the available formats."],
 captions:["Window artwork · Coca-Cola Zero Caffeine campaign adaptation","Exterior signage · proposal documentation","Brand application on an interior display","Promotional header · savings zone","Vertical display artwork"],labels:["Project post on Instagram"],
 note:"This is professional adaptation and composition work. The original brands and campaigns belong to their respective owners. The local images are from the design presentation, not verified installation photos."
},
"savory-papudo":{
 subtitle:"Brand identity applied to a lifeguard tower",type:"Commercial project · Papudo, Chile",coverAlt:"Side-view digital mockup of Savory graphics on a lifeguard tower in Papudo",coverCaption:"Side-view digital mockup of the proposed tower cladding.",
 summary:"Large-format exterior graphics for a lifeguard tower in Papudo, combining Savory branding, summer elements and safety signage.",
 challenge:"Adapt the brand identity and campaign messages to a lifeguard tower while keeping its safety function easy to identify.",
 solution:"I developed cladding proposals for different sides of the tower using tensioned PVC, aquatic visual elements, summer icons and a high-contrast lifeguard strip.",
 role:"Graphic design · Brand adaptation · Large-format mockups",
 contributions:["Layouts for the sides and rear of the tower.","Integration of brand, summer identity and campaign assets.","Prioritised the lifeguard message using contrast and scale.","Digital mockups and adaptation to the structure's format."],
 captions:["Rear view · Digital mockup"],labels:["Project post on Instagram"],
 note:"Gallery images show the design mockups delivered for the project. Savory and Nestlé are trademarks of their respective owners; my contribution was graphic adaptation."
},
"senor-de-los-completos":{
 subtitle:"Logo restoration and commercial signage",type:"Commercial project · Visual identity restoration",coverAlt:"Restored logo of El Señor de los Completos on a black background",coverCaption:"Restored logo prepared for commercial graphics.",
 summary:"Redrawing a low-resolution logo and applying the restored identity to a front sign and a circular projecting sign.",
 challenge:"Restore a low-resolution logo while preserving its identity and characters, and adapt it to readable commercial signage.",
 solution:"I redrew the existing brand elements, including illustrations, outlines, lettering and composition. I used the restored artwork to design a large-format front sign and a circular projecting-sign mockup.",
 role:"Graphic design · Logo redrawing · Commercial signage",
 contributions:["Analysed the received reference and its identity elements.","Redrew illustrations and refined outlines.","Restored colour, definition and lettering readability.","Prepared clearer artwork for brand applications.","Designed the front sign with brand identity and commercial information.","Adapted the artwork for a circular projecting sign and prepared a digital mockup."],
 galleryTitle:"Process and applications",captions:["Before · Original low-quality reference","After · Reconstructed logo","Brand application · Circular sign mockup","Brand application · Front sign artwork"],labels:["Project post on Instagram"],
 note:"Redrawing and restoration of a pre-existing identity; not the original creation of the logo or characters. The applications show artwork and mockups rather than verified installations."
},
"skyway":{
 subtitle:"Corporate signage for a commercial storefront",type:"Commercial project · Storefront and signage",coverAlt:"Mockup of the proposed Skyway sign on the storefront",coverCaption:"Digital mockup over a photograph of the storefront.",
 summary:"Design and adaptation of exterior graphics for Skyway, a corporate and workwear specialist, including large-format signage and storefront mockups.",
 challenge:"Communicate Skyway's brand and services on a horizontal sign that is easy to read from the street, using both front and side surfaces.",
 solution:"I created a layout combining corporate identity, service categories and contact information, using brand colours and legible typography. A digital mockup visualised the proposal in context.",
 role:"Graphic design · Sign layout · Digital mockups",
 contributions:["Adapted the corporate identity to the storefront.","Organised information in a large-format layout.","Prepared front-sign artwork and adapted it to the side.","Placed the proposal on a storefront photograph."],
 captions:["Front sign artwork · Layout and visual hierarchy"],labels:["Project result on Instagram"],
 note:"The provided mockup and artwork are shown. The installation is referenced through the project post; the mockup is not presented as a final photograph."
},
"aquabus":{
 subtitle:"Sustainable water transport prototype",type:"Duoc UC academic project",coverAlt:"AquaBus logo with a boat and sun above waves",coverCaption:"AquaBus project visual identity.",
 summary:"A digital experience proposal promoting sustainable water transport, including interface design, prototyping and agile management.",
 challenge:"Design a water transport solution with a clear, accessible and user-centred interface.",
 solution:"A digital experience prototype in Figma, focused on conceptualisation, planning, design and presentation rather than a deployed application.",
 role:"Project management · UX/UI design",
 contributions:["Project planning and coordination through Scrum.","Interface design using UX/UI principles.","Interactive Figma prototyping and proposal presentation."],
 captions:[],labels:["Watch presentation on Vimeo"],videoCaption:"Academic project presentation video.",
 note:"Academic design and prototyping project; not a production application."
}
};
const skills:Record<string,string>={"Gráfica comercial":"Commercial graphics","Señalética":"Signage","Montaje digital":"Digital mockups","Adaptación de marca":"Brand adaptation","Gran formato":"Large format","Gráfica exterior":"Outdoor graphics","Comunicación visual":"Visual communication","PVC tensado":"Tensioned PVC","Redibujo":"Redrawing","Identidad visual":"Visual identity","Ilustración":"Illustration","Señalética corporativa":"Corporate signage","Composición":"Composition","Prototipado":"Prototyping"};
export function englishProject(p:Project):Project{
 const e=translations[p.slug];
 if(!e)return p;
 const {captions,labels,videoCaption,...copy}=e;
 return {...p,...copy,stack:p.stack.map(s=>skills[s]??s),gallery:p.gallery.map((g,i)=>({...g,caption:captions[i]??g.caption,alt:captions[i]??g.alt})),links:p.links.map((l,i)=>({...l,label:labels[i]??l.label})),video:p.video?{...p.video,caption:videoCaption??p.video.caption}:undefined,externalVideo:p.externalVideo?{...p.externalVideo,title:"AquaBus — Project presentation",caption:videoCaption??p.externalVideo.caption}:undefined};
}
