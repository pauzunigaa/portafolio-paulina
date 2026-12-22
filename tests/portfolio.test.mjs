import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const out="out";
const slugs=["walo","ingelinf","bosque-antiguo","urbano-coca-cola","savory-papudo","senor-de-los-completos","skyway","aquabus"];
const paths=["index.html","en/index.html",...slugs.flatMap(slug=>["proyectos/"+slug+"/index.html","en/projects/"+slug+"/index.html"])];
const page=path=>readFileSync(join(out,path),"utf8");
for(const path of paths){
 test("Exported page: "+path,()=>{
  const html=page(path);
  assert.match(html,/<h1[\s>]/);
  assert.match(html,/id="main-content"/);
  assert.match(html,/class="language-toggle"/);
  assert.match(html,/hreflang="en"/i);
  for(const [,value] of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)){
   if(!value.startsWith("/")||value.startsWith("//"))continue;
   const url=new URL(value,"https://example.invalid"),name=decodeURIComponent(url.pathname);
   const target=join(out,name);
   assert.ok(existsSync(target)||existsSync(join(target,"index.html")),path+" → "+name);
  }
  for(const image of html.matchAll(/<img\b[^>]*>/g))assert.match(image[0],/\balt="[^"]+"/,image[0]);
 });
}
test("Both homepages offer a development filter",()=>{
 for(const path of paths.slice(0,2))assert.match(page(path),/\?categoria=desarrollo#proyectos/);
});
test("Architecture and contribution evidence for technical projects",()=>{
 for(const slug of slugs.slice(0,3))for(const path of ["proyectos/"+slug+"/index.html","en/projects/"+slug+"/index.html"])assert.match(page(path),/class="architecture-flow"/);
 assert.match(page("proyectos/walo/index.html"),/13 pull requests/);
});
test("Brand restoration before and after retained",()=>{
 const html=page("proyectos/senor-de-los-completos/index.html");
 assert.match(html,/logo-original\.webp/);
 assert.match(html,/logo-redibujado\.webp/);
 assert.match(html,/boton-montaje\.webp/);
 assert.match(html,/letrero-frontal\.webp/);
});
test("CV and preview image present",()=>{
 for(const name of ["Paulina_Zuniga_CV.pdf","portada-portafolio.jpg"])assert.ok(existsSync(join(out,"recursos",name)));
});
