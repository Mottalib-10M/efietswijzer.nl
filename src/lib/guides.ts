/** Register van de reken- en uitlegpagina's : elk bestand in src/content/paginas is één pagina. */
import type { PageDef } from './guide-types';
const mods = import.meta.glob<{ default: PageDef }>('../content/paginas/*.ts', { eager: true });
export const PAGES: PageDef[] = Object.entries(mods)
  .map(([file, m]) => {
    const g = m.default;
    const base = file.split('/').pop()!.replace(/\.ts$/, '');
    if (g.id !== base) throw new Error(`${file}: id « ${g.id} » ≠ bestandsnaam`);
    return g;
  })
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
/** Tekst van een pagina in deze taal ; bestaat die niet, dan de Nederlandse (de link gaat daar dan ook heen). */
export const tekst = (p: PageDef, lang: 'nl' | 'en') => p[lang] ?? p.nl;
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
