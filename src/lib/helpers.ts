/** Schrijfhulpen (`Helpers`) voor de tekst van elke pagina : links, getallen in de taal van de pagina, motor. */
import { route, ROUTES, type Locale } from '../i18n/routes';
import { P, type SourceKey } from './engine/params';
import * as M from './engine/index';
import type { Helpers } from './guide-types';
import { formatMoney, formatNumber, formatPercent, displayDate } from './format';
import { tableHtml } from './tableaux';
import { modelHref } from './catalogus';
import { bereikTekst } from './vergelijk';
import { LANG_TAGS } from '../data/site-config';
export function helpers(lang: Locale): Helpers {
  const eur = (n: number, d = 0) => formatMoney(n, d, lang);
  const num = (n: number, d = 0) => formatNumber(n, d, lang);
  const table: Helpers['table'] = (headers, rows, caption) => `<div class="not-prose my-6">${tableHtml(headers, rows.map((r) => r.map((c) => (typeof c === 'number' ? num(c) : c))), { caption, html: true })}</div>`;
  const nl = lang === 'nl';
  const fiche: Helpers['fiche'] = (m, text) => `<a href="${modelHref(m, lang)}">${text ?? M.naam(m)}</a>`;
  return {
    lang, P, M, eur, num, table, naam: M.naam, fiche,
    a: (id, text) => (ROUTES.some((r) => r.id === id) ? `<a href="${route(id, lang)}">${text}</a>` : text),
    pct: (x, d = 0) => formatPercent(x / 100, d, lang),
    date: (iso) => displayDate(iso, LANG_TAGS[lang]),
    maand: (ym) => new Date(`${ym}-01T12:00:00Z`).toLocaleDateString(LANG_TAGS[lang], { month: 'long', year: 'numeric', timeZone: 'UTC' }),
    src: (key: SourceKey, text?: string) => `<a href="${P.sources[key].url}" target="_blank" rel="nofollow noopener noreferrer">${text ?? P.sources[key].label[lang]}</a>`,
    modellen: (lijst, caption) => table(
      nl ? ['Model', 'Adviesprijs vanaf', 'Accu', 'Gewicht', 'Bereik (fabrikant)'] : ['Model', 'Price from', 'Battery', 'Weight', 'Range (manufacturer)'],
      lijst.map((m) => [fiche(m), `${eur(m.prijs)}${m.aanbieding ? (nl ? ' (aanbieding)' : ' (offer)') : ''}`, m.wh.length ? `${m.wh.map((w) => num(w)).join(' / ')} Wh` : '–', m.gewicht ? `${num(m.gewicht, m.gewicht % 1 ? 1 : 0)} kg` : '–', m.bereik_max ? bereikTekst(m, lang) : '–']), caption),
  };
}
