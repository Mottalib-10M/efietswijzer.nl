/** Vergelijking van twee of drie modellen : tabel, oordeel uit de cijfers, « voor wie ». Dezelfde functies voor de geschreven
 *  duels (build) en voor het eigen duel (browser). Ontbreekt een waarde, dan staat er « niet gepubliceerd » en valt er voor
 *  dat punt geen oordeel ; gewichten met en zonder accu worden niet met elkaar vergeleken. */
import type { Model } from './engine/params';
import { P } from './engine/params';
import { naam, kostenJaar, whPerKm, mediaanWhKm, maxWh } from './engine/fiets';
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
export const bereikTekst = (m: Model, l: L) => (m.bereik_max ? (m.bereik_min ? `${num(m.bereik_min, l)}–${num(m.bereik_max, l)} km` : `${l === 'nl' ? 'tot' : 'up to'} ${num(m.bereik_max, l)} km`) : NP[l]);

/** Motornaam in de taal van de pagina : de data zijn Nederlands, alleen de soortnamen worden vertaald. */
export const motorTekst = (m: Model, l: L) => (l === 'nl' ? m.motor : m.motor.replace('achterwielmotor', 'rear hub motor').replace('voorwielmotor', 'front hub motor').replace('middenmotor', 'mid-drive motor').replace(' of ', ' or '));
/** Rijen van de tabel : [gegeven, waarde per model]. */
export function rijen(ms: Model[], l: L): Array<[string, ...string[]]> {
  const nl = l === 'nl', r = (k: string, f: (m: Model) => string): [string, ...string[]] => [k, ...ms.map(f)];
  return [
    r(nl ? 'Adviesprijs vanaf' : 'Recommended price from', (m) => eur(m.prijs, l)),
    r(nl ? 'Duurste uitvoering' : 'Dearest version', (m) => eur(m.prijs_max, l)),
    r(nl ? 'Soort' : 'Type', (m) => SOORTEN[m.categorie].kort[l]),
    r(nl ? 'Accu’s' : 'Batteries', (m) => (m.wh.length ? `${m.wh.map((w) => num(w, l)).join(' / ')} Wh` : NP[l])),
    r(nl ? 'Bereik volgens de fabrikant' : 'Range the maker states', (m) => bereikTekst(m, l)),
    r('Motor', (m) => motorTekst(m, l) || NP[l]),
    r(nl ? 'Koppel' : 'Torque', (m) => (m.nm ? `${num(m.nm, l)} Nm` : NP[l])),
    r(nl ? 'Versnellingen' : 'Gears', (m) => m.versnelling[l]),
    r(nl ? 'Gewicht' : 'Weight', (m) => (m.gewicht ? `${kg(m.gewicht, l)} (${m.gewicht_toelichting[l]})` : NP[l])),
    r(nl ? 'Kinderen volgens de fabrikant' : 'Children, as the maker states', (m) => (m.kinderen ? num(m.kinderen, l) : NP[l])),
    r(nl ? 'Ondersteuning tot' : 'Assistance up to', (m) => `${m.kmh} km/h`),
    r(nl ? `Kosten per jaar bij ${num(X.km, l)} km (berekend)` : `Cost a year at ${num(X.km, l)} km (calculated)`, (m) => eur(perJaar(m), l)),
    ...(ms.some((m) => m.noot) ? [r(nl ? 'Let op' : 'Please note', (m) => m.noot?.[l] ?? '–')] : []),
  ];
}

type KritId = 'prijs' | 'accu' | 'bereik' | 'koppel' | 'gewicht' | 'kinderen';
type Krit = { id: KritId; wert: (m: Model) => number | null; klein: boolean };
const KRIT: Krit[] = [
  { id: 'prijs', wert: (m) => m.prijs, klein: true },
  { id: 'bereik', wert: (m) => m.bereik_max, klein: false },
  { id: 'accu', wert: maxWh, klein: false },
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
const TITEL: Record<KritId, { nl: string; en: string }> = {
  prijs: { nl: 'Goedkoper', en: 'Cheaper' }, bereik: { nl: 'Verder', en: 'Goes further' }, accu: { nl: 'Grotere accu', en: 'Bigger battery' },
  koppel: { nl: 'Meer koppel', en: 'More torque' }, gewicht: { nl: 'Lichter', en: 'Lighter' }, kinderen: { nl: 'Meer kinderen', en: 'More children' },
};
/** Kort oordeel als tegels : per punt het model dat vooraan staat en het verschil. */
export function winnaars(ms: Model[], l: L): Array<{ titel: string; m: Model; detail: string }> {
  const nl = l === 'nl';
  return KRIT.flatMap(({ id }) => {
    const w = winnaar(ms, id); if (!w) return [];
    const m = w.m, t = w.tweede;
    const d = { prijs: () => `${eur(w.verschil, l)} ${nl ? 'minder' : 'less'}`, bereik: () => `${num(m.bereik_max!, l)} ${nl ? 'tegen' : 'against'} ${num(t.bereik_max!, l)} km`, accu: () => `${num(maxWh(m)!, l)} ${nl ? 'tegen' : 'against'} ${num(maxWh(t)!, l)} Wh`, koppel: () => `${num(m.nm!, l)} ${nl ? 'tegen' : 'against'} ${num(t.nm!, l)} Nm`, gewicht: () => `${kg(w.verschil, l)} ${nl ? 'minder' : 'less'}`, kinderen: () => `${num(m.kinderen!, l)} ${nl ? 'tegen' : 'against'} ${num(t.kinderen!, l)}` }[id]();
    return [{ titel: TITEL[id][l], m, detail: d }];
  });
}
const PROFIEL: Record<KritId, { nl: string; en: string }> = {
  prijs: { nl: 'de aankoopprijs het zwaarst weegt', en: 'the purchase price weighs most' },
  bereik: { nl: 'u ver rijdt zonder tussendoor te laden', en: 'you ride far without charging in between' },
  accu: { nl: 'u weinig wilt laden', en: 'you want to charge less often' },
  koppel: { nl: 'u vaak beladen of bergop wegrijdt', en: 'you often pull away loaded or uphill' },
  gewicht: { nl: 'u de fiets moet tillen of in een krappe stalling duwt', en: 'you have to lift the bike or push it into a tight shed' },
  kinderen: { nl: 'er meer kinderen mee moeten', en: 'more children have to come along' },
};
/** « Voor wie » : elk model met de punten waarop het vooraan staat. */
export function voorWie(ms: Model[], l: L): Array<{ m: Model; tekst: string }> {
  const en = l === 'en';
  return ms.map((m) => {
    const p = KRIT.filter((k) => winnaar(ms, k.id)?.m.id === m.id).map((k) => PROFIEL[k.id][l]);
    return { m, tekst: p.length
      ? `${en ? 'fits better if' : 'past beter als'} ${p.length > 1 ? `${p.slice(0, -1).join(', ')} ${en ? 'and' : 'en'} ${p[p.length - 1]}` : p[0]}.`
      : (en ? 'leads on none of these figures; equipment, a test ride and the dealer nearby then decide.' : 'staat op geen van deze cijfers vooraan; dan beslissen uitrusting, proefrit en een dealer in de buurt.') };
  });
}
/** Waar geen oordeel mogelijk is, en waarom. */
export function zonderOordeel(ms: Model[], l: L): string[] {
  const nl = l === 'nl', N: Record<KritId, string> = nl ? { prijs: 'prijs', bereik: 'bereik', accu: 'accu', koppel: 'koppel', gewicht: 'gewicht', kinderen: 'aantal kinderen' } : { prijs: 'price', bereik: 'range', accu: 'battery', koppel: 'torque', gewicht: 'weight', kinderen: 'number of children' };
  return KRIT.flatMap((k) => {
    const mist = ms.filter((m) => k.wert(m) === null);
    if (k.id === 'kinderen' && mist.length === ms.length) return [];
    if (mist.length) return [nl ? `Geen oordeel over ${N[k.id]}: ${mist.map(naam).join(' en ')} ${mist.length > 1 ? 'publiceren' : 'publiceert'} dat niet.` : `No verdict on ${N[k.id]}: not published for the ${mist.map(naam).join(' and the ')}.`];
    if (k.id === 'gewicht' && new Set(ms.map(zonderAccu)).size > 1) return [nl ? 'Geen oordeel over gewicht: het ene merk weegt met accu of zegt het niet, het andere zonder.' : 'No verdict on weight: one brand weighs with the battery or does not say, the other without.'];
    return [];
  });
}

/** Sterke en zwakke punten : plaats onder de fietsen van dezelfde soort (minstens drie met een waarde). */
export function punten(m: Model, alle: Model[], l: L): Array<{ plus: boolean; tekst: string }> {
  const nl = l === 'nl', groep = alle.filter((o) => o.categorie === m.categorie), soort = SOORTEN[m.categorie].meer[l];
  const F: Record<KritId, (x: Model) => string> = {
    prijs: (x) => `${nl ? 'Prijs: vanaf' : 'Price: from'} ${eur(x.prijs, l)}`, bereik: (x) => `${nl ? 'Bereik: tot' : 'Range: up to'} ${num(x.bereik_max!, l)} km`, accu: (x) => `${nl ? 'Accu: tot' : 'Battery: up to'} ${num(maxWh(x)!, l)} Wh`,
    koppel: (x) => `${nl ? 'Koppel' : 'Torque'}: ${num(x.nm!, l)} Nm`, gewicht: (x) => `${nl ? 'Gewicht' : 'Weight'}: ${kg(x.gewicht!, l)}`, kinderen: (x) => `${nl ? 'Kinderen' : 'Children'}: ${num(x.kinderen!, l)}`,
  };
  return KRIT.flatMap((k): Array<{ plus: boolean; tekst: string }> => {
    const v = k.wert(m); if (v === null) return [];
    const w = groep.filter((o) => k.id !== 'gewicht' || zonderAccu(o) === zonderAccu(m)).map(k.wert).filter((x): x is number => x !== null);
    if (w.length < 3) return [];
    const beter = w.filter((x) => (k.klein ? x < v : x > v)).length, slechter = w.filter((x) => (k.klein ? x > v : x < v)).length;
    const derde = Math.ceil(w.length / 3);
    if (beter < derde && slechter > 0) return [{ plus: true, tekst: `${F[k.id](m)}, ${nl ? `plaats ${beter + 1} van ${w.length} ${soort}` : `rank ${beter + 1} of ${w.length} ${soort}`}` }];
    if (slechter < derde && beter > 0) return [{ plus: false, tekst: `${F[k.id](m)}, ${nl ? `plaats ${beter + 1} van ${w.length} ${soort}` : `rank ${beter + 1} of ${w.length} ${soort}`}` }];
    return [];
  });
}
