import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const F = (h: Helpers) => h.P.fiscaal;
const ex = (h: Helpers, j: '2026' | '2027') => h.M.bijtelling({ prijs: h.P.exemple.valeurs.prijs, loon: h.P.exemple.valeurs.loon, eigenBijdrageJaar: 0, jaar: j });
const tabel = (h: Helpers, nl: boolean) => h.table(nl ? ['Adviesprijs', 'Bijtelling per jaar', 'Netto per maand 2026', 'Netto per maand 2027'] : ['Recommended price', 'Addition a year', 'Net a month 2026', 'Net a month 2027'],
  [1500, 2500, 3500, 5000, 7500].map((p) => { const a = h.M.bijtelling({ prijs: p, loon: h.P.exemple.valeurs.loon, eigenBijdrageJaar: 0, jaar: '2026' }), b = h.M.bijtelling({ prijs: p, loon: h.P.exemple.valeurs.loon, eigenBijdrageJaar: 0, jaar: '2027' }); return [h.eur(p), h.eur(a.bruto), h.eur(a.perMaand, 2), h.eur(b.perMaand, 2)]; }),
  nl ? `Bij een bruto jaarloon van ${h.eur(h.P.exemple.valeurs.loon)}, zonder eigen bijdrage` : `At a gross salary of ${h.eur(h.P.exemple.valeurs.loon)}, no own contribution`);
const schijven = (h: Helpers, j: '2026' | '2027') => { const t = F(h).tarieven[j]; return `${h.num(t.pct[0], 2)}% tot ${h.eur(t.grenzen[0])}, ${h.num(t.pct[1], 2)}% tot ${h.eur(t.grenzen[1])} en ${h.num(t.pct[2], 2)}%`; };
const schijvenEn = (h: Helpers, j: '2026' | '2027') => { const t = F(h).tarieven[j]; return `${h.num(t.pct[0], 2)}% up to ${h.eur(t.grenzen[0])}, ${h.num(t.pct[1], 2)}% up to ${h.eur(t.grenzen[1])} and ${h.num(t.pct[2], 2)}%`; };
export default definePage({
  id: 'fiets-van-de-zaak', group: 'kosten', order: 1, mini: 'bijtelling', related: ['elektrische-fiets-lease', 'subsidie-elektrische-fiets', 'speed-pedelec', 'elektrische-fiets-verzekering'], sources: ['bdFietsplan', 'bdTarief2026', 'bdTarief2027'],
  nl: {
    slug: 'fiets-van-de-zaak', nav: 'Fiets van de zaak: bijtelling', menu: 'Fiets van de zaak', card: '7% bijtelling: wat het u netto per maand kost, in 2026 en 2027.',
    title: 'Fiets van de zaak 2026-2027: bijtelling 7% netto berekend',
    description: 'Fiets van de zaak 2026 en 2027: 7% van de adviesprijs telt bij uw loon. Bereken wat de bijtelling netto per maand kost, met de schijven van beide jaren.',
    h1: 'Fiets van de zaak: wat kost de bijtelling u netto per maand?',
    intro: 'Bij een fiets van de zaak betaalt uw werkgever de fiets en mag u erop rijden; hij is niet van u. U betaalt alleen belasting over een klein bedrag, de bijtelling. Reken uit hoeveel.',
    resume: (h) => { const a = ex(h, '2026'); return `Mag u een fiets van uw werkgever ook privé gebruiken, dan telt de Belastingdienst elk jaar ${F(h).bijtelling_pct}% van de adviesprijs bij uw loon. Dat geldt ook voor een elektrische fiets en een leasefiets. U betaalt over dat bedrag loonbelasting tegen uw eigen tarief, dus de fiets kost u netto een klein bedrag per maand; de lease zelf betaalt de werkgever. Een eigen bijdrage die u uit uw nettoloon betaalt, gaat van de bijtelling af, maar de bijtelling wordt nooit negatief. Accessoires bij een fiets die u privé mag gebruiken zijn onbelast. Een fiets voor woon-werkverkeer telt voor de belasting ook als privé. Wie de fiets alleen voor zakelijke ritten mag gebruiken, of hem bijna nooit thuis stalt (zoals een deelfiets), heeft geen bijtelling. Wij rekenen met de schijven van 2026 (${schijven(h, '2026')}) en die van de voorlopige aanslag 2027 (${schijven(h, '2027')}). <!--ex-->Een fiets van ${h.eur(h.P.exemple.valeurs.prijs)} bij ${h.eur(h.P.exemple.valeurs.loon)} bruto geeft ${h.eur(a.bruto)} bijtelling per jaar en kost netto ${h.eur(a.perMaand, 2)} per maand.<!--/ex-->`; },
    faqs: (h) => [
      { q: 'Telt de bijtelling ook bij een speed pedelec van de zaak?', a: `De Belastingdienst noemt de elektrische fiets, de leasefiets en de pedelec; de speed pedelec staat er niet apart bij, maar is ook een fiets met trapondersteuning. Werkgevers en leasemaatschappijen passen de ${F(h).bijtelling_pct}% er in de praktijk op toe. Over een duurdere fiets betaalt u natuurlijk meer: bij een adviesprijs van ${h.eur(8000)} is de bijtelling ${h.eur(8000 * F(h).bijtelling_pct / 100)} per jaar.` },
      { q: 'Kan ik ook een vergoeding krijgen voor mijn eigen fiets?', a: `Ja. Uw werkgever mag in 2026 onbelast ${h.eur(F(h).km_vergoeding, 2)} per kilometer vergoeden voor zakelijke ritten met uw eigen fiets, woon-werkverkeer inbegrepen. Een renteloze lening voor een fiets is ook onbelast, en u mag die aflossen met die kilometervergoeding. Bij die twee vormen zijn accessoires wel belast.` },
      { q: 'Wat gebeurt er met de bijtelling als ik de fiets aan het eind overneem?', a: 'De bijtelling stopt op het moment dat de fiets van u is. Koopt u hem over voor minder dan de waarde in het economisch verkeer, dan kan het verschil als loon gelden. Vraag uw werkgever of leasemaatschappij welke overnameprijs zij hanteren en hoe die is bepaald.' },
    ],
    body: (h) => `
<h2>Fiets van de zaak: wat de bijtelling kost per prijsklasse</h2>
<p>De tabel gebruikt het voorbeeldloon en laat zien hoe weinig de prijs van de fiets het nettobedrag verandert. Het verschil tussen 2026 en 2027 komt alleen uit de belastingschijven; het percentage van ${F(h).bijtelling_pct}% blijft gelijk.</p>
${tabel(h, true)}
<h2>Waarom de netto kosten zo laag zijn</h2>
<p>De bijtelling is geen bedrag dat u betaalt, maar een bedrag waarover u belasting betaalt. Bij een fiets van ${h.eur(h.P.exemple.valeurs.prijs)} wordt uw belastbaar loon ${h.eur(ex(h, '2026').bruto)} hoger; daarvan gaat uw marginale tarief naar de Belastingdienst. Voor de werkgever is het plan aantrekkelijk omdat de leasekosten aftrekbaar zijn. Let wel op de voorwaarden van het contract: wie eerder uit dienst gaat, betaalt soms de resterende termijnen.</p>
<h2>Wat de rekenhulp niet meeneemt</h2>
<p>Een hoger belastbaar loon kan uw arbeidskorting en algemene heffingskorting iets verlagen, en het kan inkomensafhankelijke regelingen raken, zoals toeslagen. Bij een bijtelling van een paar honderd euro per jaar is dat effect klein, maar het bestaat. We rekenen zonder kortingen; uw loonstrook is leidend. Vergelijkt u de fiets van de zaak met zelf kopen of privé leasen, kijk dan ook op ${h.a('elektrische-fiets-lease', 'de pagina over leasen of kopen')}.</p>`,
  },
  en: {
    slug: 'company-bike-scheme', nav: 'Company bike: Dutch bijtelling', menu: 'Company bike', card: '7% addition: what it costs you net a month, in 2026 and 2027.',
    title: 'Company bike Netherlands 2026-2027: 7% bijtelling, net cost',
    description: 'Company bike in the Netherlands 2026 and 2027: 7% of the recommended price is added to your salary. Work out the net monthly cost with both years’ tax brackets.',
    h1: 'Company bike in the Netherlands: what does the tax addition cost you net a month?',
    intro: 'A company bike in the Netherlands is taxed through an addition to your salary. Enter the bike’s recommended price and your gross yearly salary. You see the addition (bijtelling) and what it takes off your net pay a month, in 2026 or 2027.',
    resume: (h) => { const a = ex(h, '2026'); return `If you may also use your employer’s bike privately, the Dutch Tax Administration adds ${F(h).bijtelling_pct}% of its recommended price to your salary every year. That also applies to an electric bike and a lease bike. You pay wage tax on that amount at your own rate, so the bike costs you a small net amount a month; your employer pays the lease itself. A contribution you pay from your net salary is deducted from the addition, but the addition never goes below zero. Accessories on a bike you may use privately are tax-free. A bike you may use to commute counts as private use for this tax. If you may use it for business trips only, or almost never keep it at home (like a shared bike), there is no addition. We use the 2026 brackets (${schijvenEn(h, '2026')}) and those of the 2027 provisional assessment (${schijvenEn(h, '2027')}). <!--ex-->A ${h.eur(h.P.exemple.valeurs.prijs)} bike at a gross salary of ${h.eur(h.P.exemple.valeurs.loon)} gives an addition of ${h.eur(a.bruto)} a year and costs ${h.eur(a.perMaand, 2)} net a month.<!--/ex-->`; },
    faqs: (h) => [
      { q: 'Does the addition also apply to a company speed pedelec?', a: `The Tax Administration mentions the electric bike, the lease bike and the pedelec; the speed pedelec is not listed separately but is also a pedal-assisted bike. Employers and lease companies apply the ${F(h).bijtelling_pct}% to it in practice. A dearer bike costs more, of course: at a recommended price of ${h.eur(8000)} the addition is ${h.eur(8000 * F(h).bijtelling_pct / 100)} a year.` },
      { q: 'Can I get an allowance for my own bike instead?', a: `Yes. In 2026 your employer may pay a tax-free ${h.eur(F(h).km_vergoeding, 2)} per kilometre for business trips on your own bike, commuting included. An interest-free loan for a bike is also tax-free, and you may repay it with that mileage allowance. With those two options, accessories are taxed.` },
      { q: 'What happens to the addition if I take over the bike at the end?', a: 'The addition stops once the bike is yours. If you buy it for less than its market value, the difference may count as salary. Ask your employer or lease company which takeover price they use and how it was set.' },
    ],
    body: (h) => `
<h2>Company bike: what the addition costs by price band</h2>
<p>The table uses the example salary and shows how little the bike’s price changes the net amount. The difference between 2026 and 2027 comes only from the tax brackets; the ${F(h).bijtelling_pct}% rate stays the same.</p>
${tabel(h, false)}
<h2>Why the net cost is so low</h2>
<p>The addition is not an amount you pay, but an amount you pay tax on. With a ${h.eur(h.P.exemple.valeurs.prijs)} bike your taxable salary rises by ${h.eur(ex(h, '2026').bruto)}; your marginal rate of that goes to the Tax Administration. For the employer the scheme is attractive because lease costs are deductible. Do read the contract terms: if you leave early, you sometimes pay the remaining instalments.</p>
<h2>What the calculator leaves out</h2>
<p>A higher taxable salary can slightly reduce your Dutch labour tax credit and general tax credit, and it can affect income-related schemes such as benefits (toeslagen). With an addition of a few hundred euros a year the effect is small, but it exists. We calculate without credits; your payslip prevails. If you are weighing a company bike against buying or private leasing, also see ${h.a('elektrische-fiets-lease', 'the lease or buy page')}.</p>`,
  },
});
