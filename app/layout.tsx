import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://paulina-zuniga.vercel.app"),
  title: { default:"Paulina Zúñiga | Diseño gráfico y desarrollo web",template:"%s | Paulina Zúñiga"},
  description: "Analista Programador titulada y Diseñadora Gráfica. Explora proyectos de desarrollo web, Full Stack, UX/UI y diseño visual.",
  keywords:["Paulina Zúñiga","Analista Programador","Diseñadora Gráfica","React","Next.js","Java","UX/UI","Chile"],
  icons: { icon: "/icon.svg" },
  openGraph: {
    title:"Paulina Zúñiga — Diseño & Desarrollo",
    description:"Portafolio profesional de Analista Programador y Diseñadora Gráfica: desarrollo web, Full Stack, UX/UI y diseño visual.",
    type:"website",
    locale:"es_CL",
    siteName:"Paulina Zúñiga | Portafolio",
    images:[{
      url:"/recursos/portada-portafolio.jpg",
      width:1280,
      height:670,
      type:"image/jpeg",
      alt:"Portada del portafolio de Paulina Zúñiga con su monograma PZ e identidad visual de diseño y desarrollo web."
    }]
  },
  twitter:{
    card:"summary_large_image",
    title:"Paulina Zúñiga — Diseño & Desarrollo",
    description:"Portafolio profesional de desarrollo web, UX/UI y diseño gráfico.",
    images:[{url:"/recursos/portada-portafolio.jpg",alt:"Portada del portafolio profesional de Paulina Zúñiga"}]
  },
};
export default function RootLayout({children}:{children: React.ReactNode}){
return <html lang="es" suppressHydrationWarning><body>{children}</body></html>
}
