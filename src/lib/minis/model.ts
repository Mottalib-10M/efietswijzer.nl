/** Fiche modèle : coût par an de CE modèle (prix et consommation du fabricant), modèle donné par la page. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { kostenJaar, modelNr, naam, whPerKm, mediaanWhKm, accu, waardeNa } from '../engine/fiets';
import { T, datum, eur, num, km, fModel, fKm, fVerzekering, fOnderhoud, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost dit model u per jaar?', 'What does this model cost you a year?'),
  cta: T(l, 'Vergelijk met een ander model', 'Compare with another model'),
  exemple: (v) => T(l, `Voorbeeld met ${num(v.km, l)} km per jaar en ${eur(v.verz, l)} verzekering per maand`, `Example with ${num(v.km, l)} km a year and ${eur(v.verz, l)} insurance a month`),
  memeEnsuite: 'Le coût d’un modèle appelle toujours la même étape : le comparer à un autre.',
  ensuite: { texte: T(l, 'Zet dit model naast een ander: prijs, accu, gewicht en kosten per jaar.', 'Set this model beside another: price, battery, weight and yearly cost.'), lien: T(l, ['Modellen vergelijken', '/nl/elektrische-fiets-vergelijken/'], ['Compare models', '/en/compare-electric-bikes/']) as [string, string] },
  inputs: [fModel(l), fKm(l), fVerzekering(l), fOnderhoud(l)],
  run: (v) => {
    if (!v.m) return { head: ['', ''], rows: [], vide: true };
    const m = modelNr(v.m), eigen = whPerKm(m), wk = eigen ?? mediaanWhKm();
    const k = kostenJaar({ prijs: m.prijs, km: v.km, whkm: wk, onderhoud: v.onderhoud, verzekeringMaand: v.verz });
    const mw = m.wh.length ? m.wh[m.wh.length - 1] : null, a = accu(mw ?? 0, wk);
    return {
      head: [T(l, `Kosten per jaar bij ${num(v.km, l)} km, de eerste drie jaar`, `Cost a year at ${num(v.km, l)} km, first three years`), eur(k.totaal, l)],
      alert: T(l, `${eur(k.totaal, l)} = ${eur(k.totaal - k.afschrijving, l)} uit eigen zak (stroom, accu, verzekering, onderhoud) + ${eur(k.afschrijving, l)} waardeverlies: wat de fiets elk jaar minder waard wordt. Na drie jaar is hij nog ± ${eur(waardeNa(m.prijs, 3), l)} waard.`, `${eur(k.totaal, l)} = ${eur(k.totaal - k.afschrijving, l)} out of pocket (electricity, battery, insurance, maintenance) + ${eur(k.afschrijving, l)} loss of value: what the bike loses in value each year. After three years it is still worth about ${eur(waardeNa(m.prijs, 3), l)}.`),
      rows: [
        [T(l, 'Uit eigen zak per jaar: stroom, accu, verzekering, onderhoud', 'Out of pocket a year: electricity, battery, insurance, maintenance'), eur(k.totaal - k.afschrijving, l)],
        [T(l, 'Waardeverlies per jaar (de aankoop, verdeeld)', 'Loss of value a year (the purchase, spread)'), eur(k.afschrijving, l)],
        [T(l, 'Per maand, alles samen', 'A month, everything together'), eur(k.perMaand, l)],
      ],
      details: [
        [T(l, 'Stroom per jaar', 'Electricity a year'), eur(k.stroom, l)],
        [T(l, 'Een volle accu laden', 'One full charge'), mw ? eur(a.laadKosten, l, 2) : T(l, 'accu niet opgegeven', 'battery not stated')],
        [T(l, `Bereik per lading (midden van wat ${m.merk} opgeeft)`, `Range per charge (middle of ${m.merk}’s figures)`), eigen && mw ? km(a.bereik, l) : T(l, 'fabrikant noemt geen bereik', 'manufacturer gives no range')],
        [T(l, 'Opzij voor een nieuwe accu, per jaar', 'Set aside for a new battery, a year'), eur(k.accu, l)],
        [T(l, 'Verzekering en onderhoud per jaar', 'Insurance and maintenance a year'), eur(k.verzekering + k.onderhoud, l)],
      ],
      note: T(l, `Berekend met de goedkoopste uitvoering (${eur(m.prijs, l)}). Adviesprijs en accu: ${m.merk}, gelezen op ${datum(m.gelezen, l)}. Waardeverlies volgens de ANWB (${P.kosten.afschrijving_pct.join(', ')}% in jaar 1 tot 3).${eigen ? '' : ' Verbruik: het midden van de modellen op deze site.'} Schatting.`, `Worked out with the cheapest version (${eur(m.prijs, l)}). Price and battery: ${m.merk}, read on ${datum(m.gelezen, l)}. Loss of value as the ANWB gives it (${P.kosten.afschrijving_pct.join(', ')}% in years 1 to 3).${eigen ? '' : ' Consumption: the median of the models on this site.'} An estimate.`),
    };
  },
});
