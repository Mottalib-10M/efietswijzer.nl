/** Eigen duel : twee of drie modellen kiezen, dezelfde tabel en hetzelfde oordeel als de geschreven duels. De keuze staat in
 *  de adresregel (?a=…&b=…&c=…) en is zo te delen ; de canonical blijft zonder parameters, dus geen pagina per paar. */
import { useEffect, useState } from 'react';
import { MODELLEN } from '../../lib/engine/params';
import { naam } from '../../lib/engine/fiets';
import type { Locale } from '../../i18n/routes';
import { Tegenover, KortOordeel, Tabel, VoorWie } from './Duel';

const OPTIES = [...MODELLEN].sort((a, b) => naam(a).localeCompare(naam(b), 'nl'));
const vind = (id: string | null) => MODELLEN.find((m) => m.id === id);
export default function EigenDuel({ lang, start, hrefs, geschreven }: { lang: Locale; start: [string, string]; hrefs: Record<string, string>; geschreven: Record<string, [string, string]> }) {
  const nl = lang === 'nl';
  const [ids, setIds] = useState<string[]>(start);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const u = [...new Set(['a', 'b', 'c'].map((k) => q.get(k)).filter((x): x is string => !!vind(x)))];
    if (!u.length) return;
    // Eén model gekozen : zet er het goedkoopste andere model van dezelfde soort naast, anders het eerste andere model.
    if (u.length === 1) { const m = vind(u[0])!; const r = [...MODELLEN].filter((x) => x.id !== m.id).sort((x, y) => Number(y.categorie === m.categorie) - Number(x.categorie === m.categorie) || x.prijs - y.prijs); u.push(r[0].id); }
    setIds(u);
  }, []);
  const kies = (i: number, id: string) => {
    const n = [...ids]; if (id) n[i] = id; else n.splice(i, 1);
    const u = [...new Set(n)]; setIds(u);
    const q = new URLSearchParams(); u.forEach((x, j) => q.set('abc'[j], x));
    history.replaceState(null, '', `${location.pathname}?${q}`);
  };
  const ms = ids.map((x) => vind(x)!), los = geschreven[[...ids].sort().join('|')];
  return (
    <div>
      <form className="grid gap-3 sm:grid-cols-3" onSubmit={(e) => e.preventDefault()} aria-label={nl ? 'Modellen kiezen' : 'Choose models'}>
        {[0, 1, 2].map((i) => (
          <label key={i} className="block text-sm font-semibold text-navy-900">
            {i < 2 ? `Model ${i + 1}` : nl ? 'Derde model (mag leeg)' : 'Third model (optional)'}
            <select value={ids[i] ?? ''} onChange={(e) => kies(i, e.currentTarget.value)} className="keuzelijst mt-1 block w-full rounded-lg border border-navy-300 bg-white px-3 py-2.5 text-base font-normal text-navy-900">
              {i === 2 && <option value="">{nl ? 'Geen derde model' : 'No third model'}</option>}
              {OPTIES.map((m) => <option key={m.id} value={m.id} disabled={ids.includes(m.id) && ids[i] !== m.id}>{naam(m)}</option>)}
            </select>
          </label>
        ))}
      </form>
      <div data-resultat aria-live="polite" className="mt-5">
        <Tegenover ms={ms} lang={lang} hrefs={hrefs} eager />
        <h2 className="mb-2 mt-6 text-xl font-bold text-navy-900">{nl ? 'Wat de cijfers zeggen' : 'What the figures say'}</h2>
        <KortOordeel ms={ms} lang={lang} />
        {los && <p className="mt-3 text-sm text-navy-900">{nl ? 'Over dit duel schreven we een aparte pagina:' : 'We wrote a separate page about this pair:'} <a href={los[1]} className="font-semibold text-accent-600 underline">{los[0]}</a></p>}
      </div>
      <div className="mt-6"><Tabel ms={ms} lang={lang} /></div>
      <h2 className="mb-2 mt-6 text-xl font-bold text-navy-900">{nl ? 'Voor wie welk model' : 'Which model for whom'}</h2>
      <VoorWie ms={ms} lang={lang} hrefs={hrefs} />
      <p className="mt-3 text-sm text-navy-700">{nl ? 'Uw keuze staat in het adres van deze pagina: kopieer het om het duel te delen.' : 'Your choice is in this page’s address: copy it to share the comparison.'}</p>
    </div>
  );
}
