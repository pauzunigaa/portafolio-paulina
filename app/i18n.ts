export type Locale = "es" | "en";
export const homePath = (locale: Locale) => locale === "en" ? "/en/" : "/";
export const casePath = (locale: Locale, slug: string) => locale === "en" ? "/en/projects/" + slug + "/" : "/proyectos/" + slug + "/";
export const choose = (locale: Locale, es: string, en: string) => locale === "en" ? en : es;
