import type { Metadata } from "next";
import { HomeContent } from "../home";
export const metadata:Metadata={title:"Programmer Analyst & Graphic Designer",description:"Paulina Zúñiga: selected web development, UX/UI and graphic design projects.",alternates:{canonical:"/en/",languages:{"es-CL":"/","en":"/en/"}},openGraph:{title:"Paulina Zúñiga — Design & Development",description:"Selected web development, UX/UI and graphic design projects.",type:"website",locale:"en_US",siteName:"Paulina Zúñiga | Portfolio",images:[{url:"/recursos/portada-portafolio.jpg",width:1280,height:670,alt:"Paulina Zúñiga portfolio cover with the original PZ monogram."}]}};
export default function EnglishHome(){return <HomeContent locale="en"/>}
