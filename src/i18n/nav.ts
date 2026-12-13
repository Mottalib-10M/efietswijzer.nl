import { route, type Locale } from './routes';
import { PAGES, pageById, tekst } from '../lib/guides';
import { MODELLEN, type Model } from '../lib/engine/params';
import { DUELS } from '../lib/duels';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  nl: { home: 'Start', method: 'Methode en bronnen', about: 'Over ons', widget: 'Rekenhulp insluiten', contact: 'Contact', editorial: 'Redactiebeleid', privacy: 'Privacy', terms: 'Colofon', cookies: 'Cookies' },
  en: { home: 'Home', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
const modelLabel = (id: string) => { const m = MODELLEN.find((x: Model) => `model-${x.id}` === id); return m ? `${m.merk} ${m.model}` : undefined; };
const duelLabel = (id: string) => { const d = DUELS.find((x) => x.id === id); return d && [d.a, d.b].map((x) => modelLabel(`model-${x}`)).join(' of '); };
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? (pageById(id) && tekst(pageById(id)!, lang).nav) ?? modelLabel(id) ?? duelLabel(id) ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
/** Menu par situation du lecteur (trame 2026-11-25) : au plus 5 rubriques ; une rubrique sans page dans la langue disparaît (marques : néerlandais seul). Chaque lien dit la question qu'il règle. */
const SITUATIONS: Record<Locale, Array<{ label: string; sub: string; group: string }>> = {
  nl: [
    { label: 'Fiets kiezen', sub: 'Welke e-bike past bij mij?', group: 'kiezen' },
    { label: 'Soorten', sub: 'Bakfiets, longtail of vouwfiets?', group: 'soorten' },
    { label: 'Merken', sub: 'Wat kost elk model van het merk?', group: 'merken' },
    { label: 'Regels', sub: 'Wat mag ik, met of zonder helm?', group: 'regels' },
    { label: 'Kosten', sub: 'Wat kost hij per jaar of per maand?', group: 'kosten' },
  ],
  en: [
    { label: 'Choose a bike', sub: 'Which e-bike suits me?', group: 'kiezen' },
    { label: 'Types', sub: 'Cargo bike or folding bike?', group: 'soorten' },
    { label: 'Rules', sub: 'What is allowed, helmet or not?', group: 'regels' },
    { label: 'Costs', sub: 'What does it cost a year or a month?', group: 'kosten' },
  ],
};
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUATIONS[lang].map((c) => ({ label: c.label, sub: c.sub,
  links: PAGES.filter((p) => p.group === c.group && p[lang]).map((p) => ({ href: route(p.id, lang), label: tekst(p, lang).menu })) })).filter((c) => c.links.length > 0);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang),
  ...(lang === 'nl' ? [{ label: 'Modellen', links: MODELLEN.filter((m) => m.pagina).map((m) => ({ href: route(`model-${m.id}`, lang), label: `${m.merk} ${m.model}` })) }] : []),
  { label: lang === 'nl' ? 'De site' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
