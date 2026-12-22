import type { Project } from "./projects";
export const filters=["Todos","Desarrollo web","Diseño gráfico","UX/UI"] as const;
export type ProjectFilter=(typeof filters)[number];
export function matchesFilter(p:Pick<Project,"category">,filter:ProjectFilter){
 return filter==="Todos"||(filter==="Desarrollo web"&&(p.category==="Desarrollo"||p.category==="Diseño y desarrollo"))||(filter==="Diseño gráfico"&&p.category==="Diseño gráfico")||(filter==="UX/UI"&&(p.category==="Diseño y UX/UI"||p.category==="Diseño y desarrollo"));
}
