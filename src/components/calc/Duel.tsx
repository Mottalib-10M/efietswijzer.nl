/** Duel van twee of drie modellen : foto's tegenover elkaar, kort oordeel, tabel, « voor wie ». Dezelfde weergave in de
 *  geschreven duels (statisch) en in het eigen duel (browser). */
import type { Model } from '../../lib/engine/params';
import type { Locale } from '../../i18n/routes';
import { naam } from '../../lib/engine/fiets';
import { rijen, winnaars, voorWie, zonderOordeel, kg, NP } from '../../lib/vergelijk';
import { formatMoney, formatNumber } from '../../lib/format';
type P = { ms: Model[]; lang: Locale; hrefs: Record<string, string> };

export function Tegenover({ ms, lang, hrefs, eager = false }: P & { eager?: boolean }) {
  const nl = lang === 'nl';
  const fig = (m: Model) => (
    <figure key={m.id}>
      <img src={`/fotos/${m.foto.bestand}`} width={900} height={675} alt={`${naam(m)}, ${m.foto.toont[lang]}`} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <a href={hrefs[m.id]} className="duel-naam">{naam(m)}</a>
      <span className="duel-cijfers"><span><b>{formatMoney(m.prijs, 0, lang)}</b>{m.aanbieding ? (nl ? 'aanbieding' : 'offer') : nl ? 'vanaf' : 'from'}</span><span><b>{m.wh[0] ? `${formatNumber(m.wh[0], 0, lang)} Wh` : '–'}</b>{nl ? 'accu' : 'battery'}</span><span><b>{m.gewicht ? kg(m.gewicht, lang) : '–'}</b>{nl ? 'gewicht' : 'weight'}</span></span>
      <figcaption className="mt-1 text-xs text-navy-600">{nl ? 'Foto' : 'Photo'}: <a href={m.foto.pagina} target="_blank" rel="nofollow noopener" className="underline">{m.foto.auteur}</a>, <a href={m.foto.licentie_url} target="_blank" rel="license nofollow noopener" className="underline">{m.foto.licentie}</a></figcaption>
    </figure>
  );
  return ms.length === 2
    ? <div className="duel">{fig(ms[0])}<div className="duel-of" aria-hidden="true">{nl ? 'of' : 'or'}</div>{fig(ms[1])}</div>
    : <div className="duel drie">{ms.map(fig)}</div>;
}
export function KortOordeel({ ms, lang }: Omit<P, 'hrefs'>) {
  return <div className="cijferblok oordeel"><dl>{winnaars(ms, lang).map((w) => <div key={w.titel}><dt>{w.titel}</dt><dd>{w.wie}<small>{w.detail}</small></dd></div>)}</dl></div>;
}
/** Symmetrisch : bij twee fietsen staat het gegeven in het midden, met een fiets aan elke kant ; op de telefoon en bij drie
 *  fietsen staat het gecentreerd boven de waarden (.vgl in global.css). Het blijft een echte tabel voor schermlezers. */
export function Tabel({ ms, lang }: Omit<P, 'hrefs'>) {
  return (
    <table role="table" className={`vgl ${ms.length === 3 ? 'drie' : 'twee'}`} data-vergelijk-tabel data-pas-de-fiches="">
      <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col"><span className="sr-only">{lang === 'nl' ? 'Gegeven' : 'Item'}</span></th>{ms.map((m) => <th key={m.id} role="columnheader" scope="col">{naam(m)}</th>)}</tr></thead>
      <tbody role="rowgroup">{rijen(ms, lang).map(([k, ...w]) => <tr key={k} role="row"><th role="rowheader" scope="row">{k}</th>{w.map((x, i) => <td key={i} role="cell" className={x === NP[lang] ? 'np' : undefined}>{x}</td>)}</tr>)}</tbody>
    </table>
  );
}
/** `wie` : de zinnen van een uitgeschreven duel ; zonder (eigen duel) geldt de regel uit de cijfers. */
export function VoorWie({ ms, lang, hrefs, wie }: P & { wie?: string[] }) {
  const zinnen = wie ? ms.map((m, i) => ({ m, tekst: wie[i] })) : voorWie(ms, lang);
  return (
    <>
      <ul className={`voor-wie ${ms.length === 3 ? 'drie' : ''}`}>{zinnen.map(({ m, tekst }) => <li key={m.id}><a href={hrefs[m.id]} className="font-semibold text-accent-600 underline">{naam(m)}</a> {tekst}</li>)}</ul>
      {!wie && zonderOordeel(ms, lang).map((z) => <p key={z} className="mt-2 text-sm text-navy-700">{z}</p>)}
    </>
  );
}
