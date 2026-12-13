/** Moteur du site : fonctions pures, toutes les valeurs viennent de params-2026.json, prijzen.json et modellen.json. */
import { P, PRIJZEN, MODELLEN, type Model, type Categorie } from './params';
export { MODELLEN };

const R = P.regels, K = P.kosten, F = P.fiscaal;
export const stroomPrijs = () => PRIJZEN.stroom.per_kwh;
export const mediaan = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); const n = s.length; return n === 0 ? 0 : n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };

/* ---------- modèles ---------- */
export const naam = (m: Model) => `${m.merk} ${m.model}`;
export const model = (id: string) => { const m = MODELLEN.find((x) => x.id === id); if (!m) throw new Error(`model onbekend: ${id}`); return m; };
export const modelNr = (i: number) => MODELLEN[Math.min(Math.max(Math.round(i), 1), MODELLEN.length) - 1];
export const nrVan = (id: string) => MODELLEN.findIndex((m) => m.id === id) + 1;
export const vanCategorie = (c: Categorie) => MODELLEN.filter((m) => m.categorie === c);
/** Laagste gewone prijs van een groep, en iedereen die hem deelt ; een aanbieding telt niet mee. */
export const goedkoopste = (l: Model[]) => { const g = l.filter((m) => !m.aanbieding), p = Math.min(...g.map((m) => m.prijs)); return { prijs: p, wie: g.filter((m) => m.prijs === p) }; };
/** Wh par km d'après l'accu et l'autonomie annoncées par le fabricant (milieu de la fourchette, plus grande accu). */
/** Plus grande accu annoncée, null si le fabricant n'en publie pas. */
export const maxWh = (m: Model): number | null => (m.wh.length ? m.wh[m.wh.length - 1] : null);
export const whPerKm = (m: Model): number | null => (m.bereik_min && m.bereik_max && m.wh.length ? m.wh[m.wh.length - 1] / ((m.bereik_min + m.bereik_max) / 2) : null);
/** Verbruik médian des modèles qui publient accu et autonomie : c'est l'exemple quand le lecteur n'a pas de modèle. */
export const mediaanWhKm = () => mediaan(MODELLEN.map(whPerKm).filter((x): x is number => x !== null));

/* ---------- coût par an (ANWB, CBS) ---------- */
/** Valeur résiduelle selon la décote ANWB : −30 % la 1re année, −20 % la 2e et la 3e. Au-delà de 3 ans, pas de source : on s'arrête à 3. */
export function waardeNa(prijs: number, jaren: number) {
  let w = prijs; const n = Math.min(Math.max(Math.floor(jaren), 0), K.afschrijving_pct.length);
  for (let i = 0; i < n; i++) w *= 1 - K.afschrijving_pct[i] / 100;
  return w;
}
export const accuReserveJaar = () => ((K.accu_vervangen_min + K.accu_vervangen_max) / 2) / ((K.accu_jaren_min + K.accu_jaren_max) / 2);
export function kostenJaar(i: { prijs: number; km: number; whkm: number; onderhoud: number; verzekeringMaand: number }) {
  const afschrijving = (i.prijs - waardeNa(i.prijs, 3)) / 3;
  const stroom = (i.km * i.whkm) / 1000 * stroomPrijs();
  const accu = accuReserveJaar();
  const verzekering = i.verzekeringMaand * 12;
  const totaal = afschrijving + stroom + accu + i.onderhoud + verzekering;
  return { afschrijving, stroom, accu, onderhoud: i.onderhoud, verzekering, totaal, perMaand: totaal / 12, perKm: i.km > 0 ? totaal / i.km : null };
}

/* ---------- accu ---------- */
export function accu(wh: number, whkm: number) {
  return { bereik: whkm > 0 ? wh / whkm : 0, laadKosten: (wh / 1000) * stroomPrijs(), per100: (whkm * 100) / 1000 * stroomPrijs() };
}

/* ---------- catégorie juridique (Rijksoverheid, règlement UE 168/2013) ---------- */
export type Soort = 'ebike' | 'speed' | 'bromfiets';
export function categorie(i: { ondersteuningKmh: number; watt: number; gashendelKmh: number }): Soort {
  if (i.ondersteuningKmh <= R.ebike_max_kmh && i.watt <= R.ebike_max_w && i.gashendelKmh <= R.gashendel_max_kmh) return 'ebike';
  if (i.ondersteuningKmh <= R.speed_max_kmh && i.watt <= R.speed_max_w && i.gashendelKmh <= R.gashendel_max_kmh) return 'speed';
  return 'bromfiets';
}

/* ---------- casque à partir du 1er septembre 2027 (projet de loi du 13-11-2026) ---------- */
const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
/** Né en `mois`/`annee` (jour inconnu : on prend le 1er, cas le plus court). Plicht si moins de 18 ans le jour du départ. */
export function helm(annee: number, mois: number) {
  const start = R.helm_start; const [sy, sm] = start.split('-').map(Number);
  const achttien = iso(annee + R.helm_plicht_tot, mois, 1);
  const plichtig = achttien > start;
  const leeftijdBijStart = sy - annee - (sm < mois ? 1 : 0);
  return { plichtig, vanaf: start, tot: achttien, leeftijdBijStart };
}
/** Âge minimum annoncé pour le fatbike (14 ans) : a-t-on l'âge à une date donnée ? */
export const oudGenoegFatbike = (annee: number, mois: number, peil: string) => iso(annee + R.fatbike_min_leeftijd, mois, 1) <= peil;

/* ---------- vélo de l'employeur (Belastingdienst) ---------- */
export type Jaar = '2026' | '2027';
export function belasting(inkomen: number, jaar: Jaar) {
  const t = F.tarieven[jaar]; let rest = Math.max(0, inkomen), onder = 0, tax = 0;
  const grenzen = [...t.grenzen, Infinity];
  for (let i = 0; i < grenzen.length; i++) { const deel = Math.min(rest, grenzen[i] - onder); tax += deel * t.pct[i] / 100; rest -= deel; onder = grenzen[i]; if (rest <= 0) break; }
  return tax;
}
export const marginaal = (inkomen: number, jaar: Jaar) => { const t = F.tarieven[jaar]; return t.pct[t.grenzen.filter((g) => inkomen > g).length]; };
export function bijtelling(i: { prijs: number; loon: number; eigenBijdrageJaar: number; jaar: Jaar }) {
  const bruto = (i.prijs * F.bijtelling_pct) / 100;
  const netto = Math.max(0, bruto - i.eigenBijdrageJaar);
  const extraBelasting = belasting(i.loon + netto, i.jaar) - belasting(i.loon, i.jaar);
  return { bruto, netto, extraBelasting, perMaand: extraBelasting / 12, tarief: marginaal(i.loon + netto, i.jaar) };
}

/* ---------- speed pedelec : temps de trajet aux vitesses maximales (Rijksoverheid) ---------- */
export function reistijd(afstand: number, binnenPct: number) {
  const b = Math.min(Math.max(binnenPct, 0), 100) / 100;
  const speed = (afstand * b) / R.speed_kmh_fietspad_binnen + (afstand * (1 - b)) / R.speed_kmh_fietspad_buiten;
  const ebike = afstand / R.ebike_max_kmh;
  return { speedMin: speed * 60, ebikeMin: ebike * 60, winstMin: (ebike - speed) * 60 };
}

/* ---------- vouwfiets dans le train (NS) ---------- */
export function vouwGratis(maten: number[]) {
  const a = [...maten].sort((x, y) => x - y), g = [...P.trein.vouw_max_cm].sort((x, y) => x - y);
  return a.every((x, i) => x > 0 && x <= g[i]);
}

/* ---------- lease ou achat ---------- */
export function lease(i: { prijs: number; leaseMaand: number; maanden: number; onderhoud: number; verzekeringMaand: number }) {
  const jaren = i.maanden / 12;
  const restwaarde = waardeNa(i.prijs, jaren);
  const koop = i.prijs - restwaarde + (i.onderhoud + i.verzekeringMaand * 12) * jaren;
  const lease = i.leaseMaand * i.maanden;
  return { koop, lease, verschil: lease - koop, restwaarde, jaren };
}

/* ---------- assurance ---------- */
export function verzekering(i: { prijs: number; premieMaand: number; jaar: number }) {
  const waarde = waardeNa(i.prijs, i.jaar - 1);
  const premie = i.premieMaand * 12;
  return { waarde, premie, aandeel: waarde > 0 ? premie / waarde : 0 };
}

/* ---------- occasion ---------- */
export function tweedehands(i: { nieuwprijs: number; leeftijd: number; vraagprijs: number }) {
  const waarde = waardeNa(i.nieuwprijs, i.leeftijd);
  const accuJarenOver = Math.max(0, K.accu_jaren_min - i.leeftijd);
  return { waarde, verschil: i.vraagprijs - waarde, accuJarenOver, buitenBron: i.leeftijd > K.afschrijving_pct.length };
}

/* ---------- op afbetaling : annuïté, le taux annoncé est un taux annuel effectif (JKP) ---------- */
export function afbetaling(i: { prijs: number; aanbetaling: number; rente: number; maanden: number }) {
  const n = Math.max(1, Math.round(i.maanden)), geleend = Math.max(0, i.prijs - i.aanbetaling), r = (1 + Math.max(0, i.rente) / 100) ** (1 / 12) - 1;
  const perMaand = r === 0 ? geleend / n : (geleend * r) / (1 - (1 + r) ** -n);
  return { geleend, perMaand, totaal: perMaand * n + Math.min(i.aanbetaling, i.prijs), rentekosten: perMaand * n - geleend, teHoog: i.rente > P.krediet.max_rente_pct };
}

/* ---------- gemeentelijke steun (Eindhoven, Utrecht) ; nergens een subsidie zonder voorwaarde ---------- */
export type Gemeente = 'eindhoven' | 'utrecht' | 'anders';
export function steun(i: { gemeente: Gemeente; sloop: boolean; prijs: number }) {
  const S = P.steun;
  if (!i.sloop || i.gemeente === 'anders') return { fiets: 0, sloopMin: 0, sloopMax: 0 };
  return i.gemeente === 'eindhoven'
    ? { fiets: Math.min(S.eindhoven_max, (i.prijs * S.eindhoven_pct) / 100), sloopMin: S.eindhoven_sloop, sloopMax: S.eindhoven_sloop_laag }
    : { fiets: 0, sloopMin: S.utrecht_e3, sloopMax: S.utrecht_e4 };
}
