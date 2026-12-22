import { test } from "node:test";
import assert from "node:assert/strict";
import { matchesFilter } from "../app/project-filter.ts";
test("Development filter includes both dedicated and hybrid web projects",()=>{
 assert.equal(matchesFilter({category:"Desarrollo"},"Desarrollo web"),true);
 assert.equal(matchesFilter({category:"Diseño y desarrollo"},"Desarrollo web"),true);
 assert.equal(matchesFilter({category:"Diseño gráfico"},"Desarrollo web"),false);
 assert.equal(matchesFilter({category:"Diseño y UX/UI"},"Desarrollo web"),false);
});
test("Design and UX/UI filters retain their intended scope",()=>{
 assert.equal(matchesFilter({category:"Diseño gráfico"},"Diseño gráfico"),true);
 assert.equal(matchesFilter({category:"Diseño y UX/UI"},"UX/UI"),true);
 assert.equal(matchesFilter({category:"Diseño y desarrollo"},"UX/UI"),true);
 assert.equal(matchesFilter({category:"Diseño gráfico"},"UX/UI"),false);
});
