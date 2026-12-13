/** Vergelijking van twee of drie modellen : tabel, oordeel uit de cijfers, « voor wie ». Dezelfde functies voor de geschreven
 *  duels (build) en voor het eigen duel (browser). Ontbreekt een waarde, dan staat er « niet gepubliceerd » en valt er voor
 *  dat punt geen oordeel ; gewichten met en zonder accu worden niet met elkaar vergeleken. */
import type { Model } from './engine/params';
import { P } from './engine/params';
import { naam, kostenJaar, whPerKm, mediaanWhKm } from './engine/fiets';
import { SOORTEN } from './soorten';
import { formatMoney, formatNumber } from './format';

export type L = 'nl' | 'en';
export const NP = { nl: 'niet gepubliceerd', en: 'not published' };
const X = P.exemple.valeurs;
const eur = (n: number, l: L) => formatMoney(n, 0, l);
const num = (n: number, l: L, d = 0) => formatNumber(n, d, l);
export const kg = (n: number, l: L) => `${num(n, l, n % 1 ? 1 : 0)} kg`;
/** Kosten per jaar met hetzelfde voorbeeld voor elk model (kilometers, verzekering en onderhoud van de voorbeeldlezer). */
export const perJaar = (m: Model, km: number = X.km) => kostenJaar({ prijs: m.prijs, km, whkm: whPerKm(m) ?? mediaanWhKm(), onderhoud: X.onderhoud, verzekeringMaand: X.verzekering }).totaal;
export const zonderAccu = (m: Model) => /^zonder accu/.test(m.gewicht_toelichting.nl);
export const bereikTekst = (m: Model, l: L) => (m.bereik_max ? (m.bereik_gemiddeld ? `${l === 'nl' ? 'gemiddeld' : 'on average'} ${num(m.bereik_max, l)} km` : m.bereik_min ? `${num(m.bereik_min, l)}–${num(m.bereik_max, l)} km` : `${l === 'nl' ? 'tot' : 'up to'} ${num(m.bereik_max, l)} km`) : NP[l]);

/** Motornaam in de taal van de pagina : de data zijn Nederlands, alleen de soortnamen worden vertaald. */
export const motorTekst = (m: Model, l: L) => (l === 'nl' ? m.motor : m.motor.replace('achterwielmotor', 'rear hub motor').replace('voorwielmotor', 'front hub motor').replace('middenmotor', 'mid-drive motor').replace(' of ', ' or '));
/** Rijen van de tabel : [gegeven, waarde per model]. */
export function rijen(ms: Model[], l: L): Array<[string, ...string[]]> {
  const nl = l === 'nl', r = (k: string, f: (m: Model) => string): [string, ...string[]] => [k, ...ms.map(f)];
  return [
    r(nl ? 'Vanafprijs' : 'Price from', (m) => `${eur(m.prijs, l)}${m.aanbieding ? ` (${nl ? 'aanbieding' : 'offer'})` : ''}`),
    ...(ms.some((m) => m.prijs_max > m.prijs) ? [r(nl ? 'Duurste uitvoering' : 'Dearest version', (m) => (m.prijs_max > m.prijs ? eur(m.prijs_max, l) : '–'))] : []),
    r(nl ? 'Soort' : 'Type', (m) => SOORTEN[m.categorie].kort[l]),
    r(nl ? 'Accu’s' : 'Batteries', (m) => (m.wh.length ? `${m.wh.map((w) => num(w, l)).join(' / ')} Wh` : NP[l])),
    r(nl ? 'Bereik volgens de fabrikant' : 'Range the maker states', (m) => bereikTekst(m, l)),
    r('Motor', (m) => motorTekst(m, l) || NP[l]),
    r(nl ? 'Koppel (trekkracht bij wegrijden)' : 'Torque (pull when starting off)', (m) => (m.nm ? `${num(m.nm, l)} Nm` : NP[l])),
    r(nl ? 'Versnellingen' : 'Gears', (m) => m.versnelling[l]),
    r(nl ? 'Gewicht' : 'Weight', (m) => (m.gewicht ? `${kg(m.gewicht, l)} (${m.gewicht_toelichting[l]})` : NP[l])),
    ...(ms.length === 1 || ms.some((m) => m.kinderen) ? [r(nl ? 'Kinderen volgens de fabrikant' : 'Children, as the maker states', (m) => (m.kinderen ? num(m.kinderen, l) : NP[l]))] : []),
    r(nl ? 'Ondersteuning tot' : 'Assistance up to', (m) => `${m.kmh} km/h`),
    r(nl ? `Per jaar bij ${num(X.km, l)} km: waardeverlies, stroom, accu, onderhoud, verzekering` : `A year at ${num(X.km, l)} km: loss of value, electricity, battery, upkeep, insurance`, (m) => eur(perJaar(m), l)),
    ...(ms.some((m) => m.noot) ? [r(nl ? 'Let op' : 'Please note', (m) => m.noot?.[l] ?? '–')] : []),
  ];
}

type KritId = 'prijs' | 'accu' | 'bereik' | 'koppel' | 'gewicht' | 'kinderen';
type Krit = { id: KritId; wert: (m: Model) => number | null; klein: boolean };
const KRIT: Krit[] = [
  { id: 'prijs', wert: (m) => (m.aanbieding ? null : m.prijs), klein: true },
  { id: 'bereik', wert: (m) => (m.bereik_gemiddeld ? null : m.bereik_max), klein: false },
  { id: 'accu', wert: (m) => m.wh[0] ?? null, klein: false },
  { id: 'koppel', wert: (m) => m.nm, klein: false },
  { id: 'gewicht', wert: (m) => m.gewicht, klein: true },
  { id: 'kinderen', wert: (m) => m.kinderen ?? null, klein: false },
];
/** Winnaar van een punt : alleen als elk model een waarde heeft en één model alleen vooraan staat. */
export function winnaar(ms: Model[], id: KritId): { m: Model; tweede: Model; verschil: number } | null {
  const k = KRIT.find((x) => x.id === id)!;
  if (id === 'gewicht' && new Set(ms.map(zonderAccu)).size > 1) return null;
  const w = ms.map((m) => ({ m, v: k.wert(m) }));
  if (w.some((x) => x.v === null)) return null;
  const s = w.sort((a, b) => (k.klein ? a.v! - b.v! : b.v! - a.v!));
  return s[0].v === s[1].v ? null : { m: s[0].m, tweede: s[1].m, verschil: Math.abs(s[1].v! - s[0].v!) };
}
/** Verschil met de tweede dat nodig is om van een cijfer een raad te maken : 3 % meer bereik maakt geen langeafstandsfiets. */
const AFSTAND: Record<KritId, number> = { prijs: 0.05, bereik: 0.15, accu: 0.15, koppel: 0.15, gewicht: 0.15, kinderen: 0 };
export const duidelijk = (w: { m: Model; tweede: Model }, id: KritId) => { const k = KRIT.find((x) => x.id === id)!, a = k.wert(w.m)!, b = k.wert(w.tweede)!; return Math.abs(a - b) / Math.max(a, b) >= AFSTAND[id]; };
const TITEL: Record<KritId, { nl: string; en: string; gelijk: { nl: string; en: string } }> = {
  prijs: { nl: 'Goedkoper', en: 'Cheaper', gelijk: { nl: 'Prijs', en: 'Price' } }, bereik: { nl: 'Verder', en: 'Goes further', gelijk: { nl: 'Bereik', en: 'Range' } }, accu: { nl: 'Grotere accu', en: 'Bigger battery', gelijk: { nl: 'Accu', en: 'Battery' } },
  koppel: { nl: 'Meer koppel', en: 'More torque', gelijk: { nl: 'Koppel', en: 'Torque' } }, gewicht: { nl: 'Lichter', en: 'Lighter', gelijk: { nl: 'Gewicht', en: 'Weight' } }, kinderen: { nl: 'Meer kinderen', en: 'More children', gelijk: { nl: 'Kinderen', en: 'Children' } },
};
/** Kort oordeel als tegels : per punt het model dat duidelijk vooraan staat, of « bijna gelijk » met beide waarden. */
export function winnaars(ms: Model[], l: L): Array<{ titel: string; wie: string; detail: string }> {
  const nl = l === 'nl';
  return KRIT.flatMap(({ id, wert }) => {
    const w = winnaar(ms, id);
    if (!w) { const v = ms.map(wert); return id !== 'kinderen' && v[0] !== null && new Set(v).size === 1 ? [{ titel: TITEL[id].gelijk[l], wie: nl ? 'gelijk' : 'the same', detail: waarde[id](v[0], l) }] : []; }
    const a = wert(w.m)!, b = wert(w.tweede)!, d = duidelijk(w, id), paar = `${waarde[id](a, l)} ${nl ? 'tegen' : 'against'} ${waarde[id](b, l)}`;
    return [{ titel: d ? TITEL[id][l] : TITEL[id].gelijk[l], wie: d ? naam(w.m) : nl ? 'bijna gelijk' : 'nearly the same', detail: id === 'bereik' ? paar.replace(/\d+ km/g, (x) => `${nl ? 'tot' : 'up to'} ${x}`) : d && id === 'prijs' ? `${eur(w.verschil, l)} ${nl ? 'minder' : 'less'}` : paar }];
  });
}
const waarde: Record<KritId, (n: number, l: L) => string> = { prijs: eur, bereik: (n, l) => `${num(n, l)} km`, accu: (n, l) => `${num(n, l)} Wh`, koppel: (n, l) => `${num(n, l)} Nm`, gewicht: kg, kinderen: (n, l) => num(n, l) };
/** Raad bij een punt. Alleen bij een duidelijk verschil, en in woorden die bij het niveau passen : « ver » pas vanaf 100 km,
 *  « tillen » tot 25 kg, « beladen of bergop » vanaf 60 Nm. Een grotere accu telt alleen als het bereik niet te vergelijken is. */
function raad(ms: Model[], id: KritId, m: Model, l: L): string | null {
  const w = winnaar(ms, id), nl = l === 'nl';
  if (w?.m.id !== m.id || !duidelijk(w, id)) return null;
  if (id === 'prijs') return nl ? 'de aankoopprijs het zwaarst weegt' : 'the purchase price weighs most';
  if (id === 'bereik') return m.bereik_max! >= 100 ? (nl ? 'u ver rijdt zonder tussendoor te laden' : 'you ride far without charging in between') : (nl ? 'u minder vaak wilt laden' : 'you want to charge less often');
  if (id === 'accu') return ms.every((x) => x.bereik_max && !x.bereik_gemiddeld) ? null : (nl ? 'u een grotere accu belangrijk vindt' : 'a larger battery matters to you');
  if (id === 'koppel') return m.nm! >= 60 ? (nl ? 'u vaak beladen of bergop wegrijdt' : 'you often pull away loaded or uphill') : null;
  if (id === 'gewicht') return m.gewicht! <= 20 ? (nl ? 'u de fiets geregeld moet tillen' : 'you regularly have to lift the bike') : (nl ? 'u hem vaak over een drempel of stoep duwt' : 'you often push it over a doorstep or kerb');
  return nl ? 'er meer kinderen mee moeten' : 'more children have to come along';
}
/** « Voor wie » : elk model met de punten waarop het duidelijk vooraan staat. */
export function voorWie(ms: Model[], l: L): Array<{ m: Model; tekst: string }> {
  const en = l === 'en';
  return ms.map((m) => {
    const p = KRIT.map((k) => raad(ms, k.id, m, l)).filter((x): x is string => x !== null);
    return { m, tekst: p.length
      ? `${en ? 'fits better if' : 'past beter als'} ${p.length > 1 ? `${p.slice(0, -1).join(', ')} ${en ? 'and' : 'en'} ${p[p.length - 1]}` : p[0]}.`
      : (en ? 'is not clearly ahead on any of these figures; equipment, a test ride and the dealer nearby then decide.' : 'staat op geen van deze cijfers duidelijk vooraan; dan beslissen uitrusting, proefrit en een dealer in de buurt.') };
  });
}
/** Waar geen oordeel mogelijk is, en waarom. */
export function zonderOordeel(ms: Model[], l: L): string[] {
  const nl = l === 'nl', N: Record<KritId, string> = nl ? { prijs: 'prijs', bereik: 'bereik', accu: 'accu', koppel: 'koppel', gewicht: 'gewicht', kinderen: 'aantal kinderen' } : { prijs: 'price', bereik: 'range', accu: 'battery', koppel: 'torque', gewicht: 'weight', kinderen: 'number of children' };
  return KRIT.flatMap((k) => {
    const mist = ms.filter((m) => k.wert(m) === null);
    if (k.id === 'kinderen' && mist.length === ms.length) return [];
    if (mist.length && k.id === 'prijs') return [nl ? `Geen oordeel over prijs: van de ${mist.map(naam).join(' en de ')} kennen wij alleen een aanbieding.` : `No verdict on price: for the ${mist.map(naam).join(' and the ')} we only have an offer.`];
    if (mist.some((m) => m.bereik_gemiddeld) && k.id === 'bereik') return [nl ? `Geen oordeel over bereik: de ${mist.filter((m) => m.bereik_gemiddeld).map(naam).join(' en ')} noemt een gemiddelde, andere merken een maximum.` : `No verdict on range: the ${mist.filter((m) => m.bereik_gemiddeld).map(naam).join(' and ')} states an average, other brands a maximum.`];
    if (mist.length) return [nl ? `Geen oordeel over ${N[k.id]}: ${mist.map(naam).join(' en ')} ${mist.length > 1 ? 'publiceren' : 'publiceert'} dat niet.` : `No verdict on ${N[k.id]}: not published for the ${mist.map(naam).join(' and the ')}.`];
    if (k.id === 'gewicht' && new Set(ms.map(zonderAccu)).size > 1) return [nl ? 'Geen oordeel over gewicht: het ene merk weegt met accu of zegt het niet, het andere zonder.' : 'No verdict on weight: one brand weighs with the battery or does not say, the other without.'];
    return [];
  });
}

/** Sterke en zwakke punten : plaats onder de fietsen van dezelfde soort (minstens drie met een waarde). */
export function punten(m: Model, alle: Model[], l: L): Array<{ plus: boolean; tekst: string }> {
  const nl = l === 'nl', groep = alle.filter((o) => o.categorie === m.categorie);
  const F: Record<KritId, (x: Model) => string> = {
    prijs: (x) => `${nl ? 'Prijs: vanaf' : 'Price: from'} ${eur(x.prijs, l)}`, bereik: (x) => `${nl ? 'Bereik: tot' : 'Range: up to'} ${num(x.bereik_max!, l)} km`, accu: (x) => `${nl ? 'Accu: vanaf' : 'Battery: from'} ${num(x.wh[0], l)} Wh`,
    koppel: (x) => `${nl ? 'Koppel' : 'Torque'}: ${num(x.nm!, l)} Nm`, gewicht: (x) => `${nl ? 'Gewicht' : 'Weight'}: ${kg(x.gewicht!, l)}`, kinderen: (x) => `${nl ? 'Kinderen' : 'Children'}: ${num(x.kinderen!, l)}`,
  };
  return KRIT.flatMap((k): Array<{ plus: boolean; tekst: string }> => {
    const v = k.wert(m); if (v === null) return [];
    const w = groep.filter((o) => k.id !== 'gewicht' || zonderAccu(o) === zonderAccu(m)).map(k.wert).filter((x): x is number => x !== null);
    if (w.length < 3) return [];
    const beter = w.filter((x) => (k.klein ? x < v : x > v)).length, slechter = w.filter((x) => (k.klein ? x > v : x < v)).length;
    const derde = Math.ceil(w.length / 3), uitleg = k.id === 'prijs' && groep.some((o) => o.aanbieding) ? (nl ? ', actieprijzen niet meegeteld' : ', offers not counted') : '';
    if (beter < derde && slechter > 0) return [{ plus: true, tekst: `${F[k.id](m)}, ${nl ? `${beter + 1}e van ${w.length}` : `no. ${beter + 1} of ${w.length}`}${uitleg}` }];
    if (slechter < derde && beter > 0) return [{ plus: false, tekst: `${F[k.id](m)}, ${nl ? `${beter + 1}e van ${w.length}` : `no. ${beter + 1} of ${w.length}`}${uitleg}` }];
    return [];
  });
}
