/** Bronnenlijst van een pagina : naam, datum van publicatie (of « zonder datum ») en leesdatum (MASTERFACTORY §17.9 punt 7). */
import { P, type SourceKey } from './engine/params';
import { displayDate } from './format';
import { LANG_TAGS } from '../data/site-config';
type Src = { url: string; label: Record<string, string>; published?: string; retrieved_at?: string };
export function bronnen(keys: SourceKey[], lang: 'nl' | 'en') {
  const d = (iso: string) => displayDate(iso, LANG_TAGS[lang]);
  return keys.map((k) => { const s = P.sources[k] as Src; const pub = s.published ? (lang === 'nl' ? `gepubliceerd op ${d(s.published)}` : `published ${d(s.published)}`) : (lang === 'nl' ? 'zonder publicatiedatum' : 'no publication date');
    return { name: `${s.label[lang]} (${pub}, ${lang === 'nl' ? 'gelezen op' : 'read on'} ${d(s.retrieved_at ?? P.retrieved_at)})`, url: s.url }; });
}
