import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const r = (h: Helpers) => h.P.regels;
const tabel = (h: Helpers, nl: boolean) => {
  const jaren = [2008, 2009, 2010, 2012, 2014, 2016, 2018, 2020];
  return h.table(nl ? ['Geboren in juni', 'Leeftijd op 1-9-2027', 'Helm verplicht tot (18e verjaardag)'] : ['Born in June', 'Age on 1 Sep 2027', 'Helmet required until (18th birthday)'],
    jaren.map((j) => { const x = h.M.helm(j, 6); return [String(j), String(x.leeftijdBijStart), x.plichtig ? (nl ? 'juni ' : 'June ') + x.tot.slice(0, 4) : (nl ? 'geen plicht' : 'not required')]; }),
    nl ? 'Helmplicht per geboortejaar, volgens het voorstel van 13 november 2026' : 'Helmet rule by year of birth, under the proposal of 13 November 2026');
};
export default definePage({
  id: 'helmplicht-e-bike-2027', group: 'regels', order: 3, mini: 'helm', related: ['fatbike', 'elektrische-bakfiets', 'elektrische-fiets-regels'], sources: ['rvoHelm', 'rvoAanpak', 'rvoRegels'],
  nl: {
    slug: 'helmplicht-e-bike-2027', nav: 'Helmplicht e-bike 2027', menu: 'Helmplicht vanaf 2027', card: 'Wie onder de 18 straks een helm draagt, en tot welke datum.',
    title: 'Helmplicht e-bike 2027: wie onder de 18 en tot wanneer',
    description: 'Helmplicht e-bike vanaf 1 september 2027: iedereen onder de 18 op e-bike, fatbike, e-step en in de elektrische bakfiets. Zie tot welke datum uw kind hem draagt.',
    h1: 'Helmplicht op de e-bike vanaf 2027: geldt hij voor uw kind?',
    intro: 'Vul geboortejaar en -maand in. U ziet of de helmplicht uit het voorstel uw kind raakt, vanaf wanneer en tot welke dag.',
    resume: (h) => `Het kabinet stuurde op 13 november 2026 een voorstel naar de Tweede Kamer: iedereen jonger dan ${r(h).helm_plicht_tot} jaar moet een helm dragen op een elektrisch voertuig. Dat geldt voor wie zelf rijdt en voor wie meerijdt: op de e-bike, de fatbike, de e-step en ook voor kinderen achterop of in de bak van een elektrische bakfiets. De beoogde ingangsdatum is ${h.date(r(h).helm_start)}, het begin van het schooljaar. Het boetebedrag is nog niet bekend. Voertuigen met extra veiligheidsvoorzieningen, zoals de elektrische busjes van de buitenschoolse opvang, kunnen een uitzondering krijgen als de RDW ze test en aanwijst. Voor zware elektrische bakfietsen in de kinderopvang gaat de minimumleeftijd van de bestuurder van ${r(h).bakfiets_kinderopvang_min_leeftijd_nu} naar ${r(h).bakfiets_kinderopvang_min_leeftijd_straks} jaar. Zolang de regel niet is vastgesteld, is de helm aangeraden maar niet verplicht. <!--ex-->Een kind geboren in juni ${h.P.exemple.valeurs.jaar} draagt de helm tot de 18e verjaardag, in juni ${h.M.helm(h.P.exemple.valeurs.jaar, 6).tot.slice(0, 4)}.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Moet mijn kind ook een helm op als het achterop een e-bike zit?', a: `Ja, volgens het voorstel. De plicht geldt voor iedereen onder de ${r(h).helm_plicht_tot} die rijdt op of meerijdt met een elektrisch voertuig, dus ook een kind in een zitje achterop een elektrische fiets of in de bak van een elektrische bakfiets. Op een gewone fiets zonder motor verandert er niets.` },
      { q: 'Welke helm is straks goed genoeg?', a: 'Het voorstel van november 2026 zoals de Rijksoverheid het samenvat, noemt geen helmnorm. Voor de speed pedelec gelden al de bromfietshelm of de speed-pedelec-helm volgens NTA 8776. Koop voor een kind voorlopig een fietshelm met CE-keurmerk die goed past; zodra de norm in de wet staat, zetten we die hier.' },
      { q: 'Wat als de Tweede Kamer het voorstel verandert?', a: `Dan schuift de uitkomst mee. De datum van ${h.date(r(h).helm_start)} is het doel van het kabinet, geen vaststaand feit. We houden deze pagina bij met elke stap in de Tweede en Eerste Kamer en noemen de datum van de officiële tekst.` },
    ],
    body: (h) => `
<h2>Helmplicht e-bike: tot welke dag per geboortejaar</h2>
<p>De tabel neemt een kind dat in juni jarig is; met de rekenhulp vult u de echte maand in. Als het voorstel doorgaat, eindigt de plicht op de dag dat het kind ${r(h).helm_plicht_tot} wordt.</p>
${tabel(h, true)}
<h2>Waarom de grens bij ${r(h).helm_plicht_tot} jaar ligt</h2>
<p>De minister wijst op het hersenletsel bij jongeren: in 2024 liepen zij zes keer zoveel hersenletsel op als in 2020. Jongeren rijden steeds vaker op zware en snelle elektrische fietsen, en een val bij ${r(h).ebike_max_kmh} km/h is iets anders dan bij fietstempo. In april 2026 stond de helm al in de aanpak voor fatbikes; het voorstel van november trekt hem door naar alle lichte elektrische voertuigen.</p>
<h2>Wat ouders nu al kunnen doen</h2>
<p>Een helm die past, gaat recht op het hoofd, met de rand een vinger boven de wenkbrauwen en de riem strak onder de kin. Bij een groeiend kind past dezelfde helm vaak twee seizoenen. Wie straks met meerdere kinderen in een bakfiets rijdt, heeft per kind een helm nodig; op ${h.a('elektrische-bakfiets', 'de bakfietspagina')} ziet u welke modellen plaats bieden aan hoeveel kinderen. Voor tieners op een fatbike komt er bovendien een minimumleeftijd van ${r(h).fatbike_min_leeftijd} jaar aan: lees ${h.a('fatbike', 'de fatbikeregels')}.</p>`,
  },
  en: {
    slug: 'e-bike-helmet-law-2027', nav: 'E-bike helmet law 2027', menu: 'Helmet law from 2027', card: 'Who under 18 will wear a helmet, and until which date.',
    title: 'E-bike helmet law Netherlands 2027: under 18, until when',
    description: 'Dutch e-bike helmet law from 1 September 2027: everyone under 18 on an e-bike, fat bike, e-scooter or in a cargo bike. See until when your child wears one.',
    h1: 'E-bike helmet law from 2027 in the Netherlands: does it apply to your child?',
    intro: 'The e-bike helmet law planned in the Netherlands covers everyone under 18. Enter the year and month of birth. You see whether the helmet rule in the proposal affects your child, from when and until which day.',
    resume: (h) => `On 13 November 2026 the Dutch cabinet sent a proposal to parliament: everyone under ${r(h).helm_plicht_tot} must wear a helmet on an electric vehicle. That covers riders and passengers alike: on an e-bike, a fat bike, an e-scooter and also children in a seat or in the box of an electric cargo bike. The intended start date is ${h.date(r(h).helm_start)}, the beginning of the school year. The fine has not been set. Vehicles with extra safety features, such as the electric vans used by after-school care, can be exempted if the RDW vehicle authority tests and designates them. For heavy electric cargo bikes in childcare, the minimum age of the rider rises from ${r(h).bakfiets_kinderopvang_min_leeftijd_nu} to ${r(h).bakfiets_kinderopvang_min_leeftijd_straks}. Until the rule is adopted, a helmet is advised but not compulsory. <!--ex-->A child born in June ${h.P.exemple.valeurs.jaar} wears the helmet until the 18th birthday, in June ${h.M.helm(h.P.exemple.valeurs.jaar, 6).tot.slice(0, 4)}.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Does my child need a helmet as a passenger on an e-bike?', a: `Yes, under the proposal. The rule covers everyone under ${r(h).helm_plicht_tot} riding or riding along on an electric vehicle, so also a child in a rear seat on an electric bike or in the box of an electric cargo bike. On an ordinary bicycle without a motor nothing changes.` },
      { q: 'Which helmet will be good enough?', a: 'The November 2026 proposal, as summarised by the Dutch government, names no helmet standard. For speed pedelecs a moped helmet or a speed pedelec helmet to NTA 8776 already applies. For a child, buy a CE-marked cycling helmet that fits well for now; once the standard is in the law, we will add it here.' },
      { q: 'What if parliament changes the proposal?', a: `Then the answer shifts with it. The date of ${h.date(r(h).helm_start)} is the cabinet’s aim, not a settled fact. We keep this page up to date with every step in parliament and give the date of the official text.` },
    ],
    body: (h) => `
<h2>E-bike helmet law: until which day, by year of birth</h2>
<p>The table takes a child with a June birthday; in the calculator you enter the real month. If the proposal goes through, the rule ends on the day the child turns ${r(h).helm_plicht_tot}.</p>
${tabel(h, false)}
<h2>Why the limit is ${r(h).helm_plicht_tot}</h2>
<p>The minister points to brain injuries among young people: in 2024 they suffered six times as many as in 2020. Teenagers increasingly ride heavy, fast electric bikes, and a fall at ${r(h).ebike_max_kmh} km/h is a different matter from one at cycling pace. The helmet was already in the April 2026 fat-bike plan; the November proposal extends it to all light electric vehicles.</p>
<h2>What parents can do now</h2>
<p>A helmet that fits sits level on the head, its rim a finger above the eyebrows and the strap snug under the chin. A growing child often gets two seasons from the same helmet. Anyone carrying several children in a cargo bike will need one helmet per child; ${h.a('elektrische-bakfiets', 'the cargo bike page')} shows which models seat how many children. For teenagers on fat bikes, a minimum age of ${r(h).fatbike_min_leeftijd} is also on its way: read ${h.a('fatbike', 'the fat bike rules')}.</p>`,
  },
});
