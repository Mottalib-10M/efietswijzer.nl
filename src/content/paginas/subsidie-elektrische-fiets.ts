import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const S = (h: Helpers) => h.P.steun, X = (h: Helpers) => h.P.exemple.valeurs;
const netto = (h: Helpers) => h.eur(h.M.bijtelling({ prijs: X(h).prijs, loon: X(h).loon, eigenBijdrageJaar: 0, jaar: '2026' }).perMaand, 2);
/** Alle regelingen die wij op 13-12-2026 bij de officiële bron lazen ; één rij per regeling, ook de gesloten deuren. */
const tabel = (h: Helpers, nl: boolean) => h.table(nl ? ['Regeling', 'Voor wie', 'Wat u krijgt', 'Stand'] : ['Scheme', 'For whom', 'What you get', 'Status'], nl ? [
  ['Landelijke aankoopsubsidie', 'Particulieren', h.eur(0), 'Bestaat niet'],
  [h.a('fiets-van-de-zaak', 'Fiets van de zaak'), 'Werknemers, als de werkgever meedoet', `Fiets betaald; u betaalt belasting over ${h.P.fiscaal.bijtelling_pct}% van de prijs`, 'Open'],
  ['Renteloze lening van de werkgever', 'Werknemers die zelf een fiets kopen', `U leent zonder rente; aflossen kan met de onbelaste vergoeding tot ${h.eur(h.P.fiscaal.km_vergoeding, 2)} per kilometer`, 'Open in 2026'],
  ['Eindhoven, sloop en overstap', 'Inwoners binnen de Ring die een vervuilende auto laten slopen', `Tot ${h.eur(S(h).eindhoven_max)} voor een fiets of bakfiets, meestal ${S(h).eindhoven_pct}% van de kosten`, 'Open sinds 2026'],
  ['Utrecht, sloop dieselauto', 'Inwoners met een diesel van emissieklasse 4 of lager', `${h.eur(S(h).utrecht_e3)} of ${h.eur(S(h).utrecht_e4)}, met U-pas ${h.eur(S(h).utrecht_upas)} extra; de regeling vraagt niet wat u erna koopt`, 'Verlengd tot eind 2027'],
  ['Heerlen, fiets naar school', 'Ouders met recht op leerlingenvervoer die voor de fiets kiezen', `Eenmalig ${h.eur(S(h).heerlen_school)} in 2024, sindsdien geïndexeerd; e-bike mag`, 'Van kracht'],
  ['Wmo, gemeente', 'Wie door een beperking niet gewoon kan fietsen', 'Hulp op maat, soms een budget voor een e-bike', 'Per persoon beoordeeld'],
  ['Nieuwegein, maaltijdbezorging', 'Restaurants en bezorgers', `${S(h).nieuwegein_pct}%, tot ${h.eur(S(h).nieuwegein_max)} per fiets`, 'Stopt op 31 december 2026'],
  ['Milieu-investeringsaftrek (MIA)', 'Ondernemers met een bakfiets vanaf 75 kilo leeg', `${S(h).mia_pct}% aftrek over ${S(h).mia_deel_pct}% van de investering`, 'Milieulijst 2026; die voor 2027 niet gevonden'],
] : [
  ['National purchase subsidy', 'Private buyers', h.eur(0), 'Does not exist'],
  [h.a('fiets-van-de-zaak', 'Company bike'), 'Employees, if the employer takes part', `Bike paid for; you pay tax on ${h.P.fiscaal.bijtelling_pct}% of the price`, 'Open'],
  ['Interest-free loan from the employer', 'Employees who buy their own bike', `You borrow without interest; repay it with the untaxed allowance of up to ${h.eur(h.P.fiscaal.km_vergoeding, 2)} a kilometre`, 'Open in 2026'],
  ['Eindhoven, scrap and switch', 'Residents inside the Ring who scrap a polluting car', `Up to ${h.eur(S(h).eindhoven_max)} for a bike or cargo bike, usually ${S(h).eindhoven_pct}% of the cost`, 'Open since 2026'],
  ['Utrecht, diesel scrappage', 'Residents with a diesel of emission class 4 or lower', `${h.eur(S(h).utrecht_e3)} or ${h.eur(S(h).utrecht_e4)}, ${h.eur(S(h).utrecht_upas)} more with a U-pas; the rules do not ask what you buy next`, 'Extended to the end of 2027'],
  ['Heerlen, cycling to school', 'Parents entitled to school transport who choose the bike', `One-off ${h.eur(S(h).heerlen_school)} in 2024, indexed since; e-bikes allowed`, 'In force'],
  ['Wmo, city council', 'People who cannot cycle normally because of a disability', 'Tailored help, sometimes a budget for an e-bike', 'Judged case by case'],
  ['Nieuwegein, meal delivery', 'Restaurants and delivery firms', `${S(h).nieuwegein_pct}%, up to ${h.eur(S(h).nieuwegein_max)} a bike`, 'Ends 31 December 2026'],
  ['Environmental investment allowance (MIA)', 'Businesses with a cargo bike of at least 75 kg empty', `${S(h).mia_pct}% allowance on ${S(h).mia_deel_pct}% of the investment`, '2026 list; none found for 2027'],
], nl ? 'Steun voor een elektrische fiets, gelezen bij de officiële bron op 13 december 2026' : 'Support for an electric bike, read at the official source on 13 December 2026');
export default definePage({
  id: 'subsidie-elektrische-fiets', group: 'kosten', order: 0.5, mini: 'steun', related: ['fiets-van-de-zaak', 'elektrische-bakfiets', 'elektrische-fiets-tweedehands'], sources: ['rvoElektrisch', 'bdFietsplan', 'eindhoven', 'utrecht', 'utrechtTot', 'heerlen', 'nieuwegein', 'rvoMia', 'crvb', 'crvb2'],
  nl: {
    slug: 'subsidie-elektrische-fiets', nav: 'Subsidie elektrische fiets', menu: 'Subsidie: wat bestaat er?', card: 'Landelijk niets, in enkele gemeenten wel: alle regelingen.',
    title: 'Subsidie elektrische fiets 2026: wat er echt bestaat',
    description: 'Subsidie elektrische fiets in 2026: landelijk is er geen. Welke gemeenten wel iets geven, wat de werkgever en de Wmo doen, en wat ondernemers mogen aftrekken.',
    h1: 'Subsidie elektrische fiets: wie geeft er nog geld?',
    intro: 'Een landelijke subsidie op een elektrische fiets bestaat in 2026 niet. Zie hier wat er wel is: bij enkele gemeenten, via uw werkgever of via de Wmo.',
    resume: (h) => `Er is geen landelijke subsidie op een elektrische fiets voor particulieren. Het overzicht van de rijksdienst RVO noemt voor particulieren alleen regelingen voor elektrische auto’s en laadpunten. Op internet circuleren lijsten met gemeenten die honderden euro’s zouden geven, maar bij de officiële bron vonden wij daar weinig van terug. Wat er op 13 december 2026 wel was: Eindhoven geeft tot ${h.eur(S(h).eindhoven_max)} voor een fiets of bakfiets aan inwoners binnen de Ring die een oude auto laten slopen, en Utrecht betaalt ${h.eur(S(h).utrecht_e3)} tot ${h.eur(S(h).utrecht_e4)} voor een gesloopte diesel; die regeling stelt geen voorwaarde over wat u daarna koopt. In beide steden krijgt u dus niets zonder auto die weggaat. Voor de meeste mensen is de werkgever de echte subsidie. <!--ex-->Een fiets van de zaak van ${h.eur(X(h).prijs)} kost bij ${h.eur(X(h).loon)} bruto per jaar ongeveer ${netto(h)} netto per maand.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Geeft mijn gemeente subsidie op een elektrische fiets?', a: 'Waarschijnlijk niet, maar controleer het. Zoek op de site van uw gemeente op ‘subsidie fiets’, of in de databank lokaleregelgeving.overheid.nl, waar gemeenten hun regels moeten publiceren. Daar vonden wij geen enkele geldende regeling met ‘elektrische fiets’ in de titel. Een regeling kan een andere naam hebben, bijvoorbeeld sloopregeling of minimaregeling, dus bel bij twijfel het loket.' },
      { q: 'Vergoedt de Wmo een elektrische fiets?', a: `Soms. De hoogste rechter hierover, de Centrale Raad van Beroep, oordeelde op 3 juli 2024 dat een gemeente een aanvraag niet mag afwijzen met het argument dat een elektrische fiets ‘algemeen gebruikelijk’ is. In een van die zaken kreeg iemand een budget van ${h.eur(S(h).pgb_crvb)}. Dat geeft geen automatisch recht: de gemeente onderzoekt eerst of u door een beperking echt niet anders kunt.` },
      { q: 'Is er subsidie voor een elektrische bakfiets voor zzp’ers?', a: `Geen subsidie maar een aftrekpost: de milieu-investeringsaftrek. Die geldt voor bakfietsen met trapondersteuning die leeg minstens ${S(h).mia_min_kg} kilo wegen, en de meeste gezinsbakfietsen zijn lichter. In ons overzicht haalt alleen de Cube Trike Family Hybrid die grens, volgens het gewicht van het merk. Laat RVO of uw boekhouder bevestigen dat uw model meetelt voordat u koopt.` },
      { q: 'Kan ik subsidie en een fiets van de zaak combineren?', a: 'Reken er niet op. Bij een fiets van de zaak koopt of leaset uw werkgever de fiets, en een gemeente betaalt aan de inwoner die zelf de rekening heeft. Vraag het de gemeente schriftelijk voordat u iets tekent. Een renteloze lening van uw werkgever voor een fiets op uw eigen naam ligt anders, want dan staat de factuur op uw naam.' },
    ],
    body: (h) => `
<h2>Subsidie elektrische fiets: alle regelingen op een rij</h2>
${tabel(h, true)}
<h2>Wat u uw werkgever kunt vragen</h2>
<p>‘Ik wil graag een elektrische fiets van ongeveer ${h.eur(X(h).prijs)}. Hebben wij een fietsplan, of een lening zonder rente? Moet ik zelf elke maand iets betalen? Zitten onderhoud en verzekering erin? En van wie is de fiets als ik uit dienst ga?’ Werkt uw werkgever niet mee, kijk dan bij ${h.a('goedkope-elektrische-fiets', 'fietsen tot € 2.500')} of bij ${h.a('elektrische-fiets-tweedehands', 'tweedehands')}.</p>
<!--open-->
<h2>Eindhoven en Utrecht: alleen als er een auto weggaat</h2>
<p>In Eindhoven moet u binnen de Ring wonen en een dieselauto met emissieklasse 4 of lager, of een benzine- of gasauto met klasse 3 of lager laten slopen. Daarvoor krijgt u ${h.eur(S(h).eindhoven_sloop)}, met een lager inkomen tot ${h.eur(S(h).eindhoven_sloop_laag)}. Tegelijk vraagt u de extra bijdrage aan voor een gewone of elektrische fiets, een bakfiets, een deelauto of het openbaar vervoer. In Utrecht is er geen aparte bijdrage voor een fiets. ${h.src('utrecht', 'De toelichting bij de regeling')} noemt de elektrische fiets wel als een van de schonere alternatieven waarop de stad u wil laten overstappen. Let op de volgorde: in Eindhoven sloopt u eerst en vraagt u daarna aan, in Utrecht wacht u op het besluit en sloopt u dan binnen drie maanden. U moet de auto er bovendien minstens sinds 1 juli 2025 bezitten. De potten zijn niet oneindig. Vraag voor u sloopt of er nog geld is en welke papieren u nodig hebt.</p>
<h2>Wat u leest over Rotterdam, Den Haag en Amsterdam</h2>
<p>Winkelsites noemen voor deze steden bedragen tot vijftienhonderd euro. Wij konden daar geen geldende regeling bij vinden voor particulieren die een e-bike kopen. Dat bewijst niet dat er niets is, wel dat u niet op die bedragen kunt rekenen. Koop dus nooit eerst een fiets in de hoop dat de subsidie volgt: bij veel regelingen moet de aanvraag er vóór de aankoop liggen, of net andersom.</p>
<h2>Wat er in 2027 verandert</h2>
<p>De regeling van Nieuwegein voor bezorgers stopt op 31 december 2026. Utrecht loopt door tot eind 2027. De lijst voor de milieu-investeringsaftrek verschijnt elk jaar opnieuw; die van 2027 vonden wij op 13 december 2026 nog niet. Over een landelijke aankoopsubsidie is niets aangekondigd op de pagina’s die wij lazen. Deze site is onafhankelijk: u kunt hier niets aanvragen, en wij vragen geen gegevens.</p>`,
  },
  en: {
    slug: 'e-bike-subsidy', nav: 'E-bike subsidy', menu: 'Subsidy: what exists?', card: 'Nothing national, a little in some cities: every scheme.',
    title: 'E-bike subsidy Netherlands 2026: what really exists',
    description: 'E-bike subsidy in the Netherlands 2026: there is no national one. Which cities pay something, what employers and the Wmo do, and what businesses may deduct.',
    h1: 'E-bike subsidy in the Netherlands: who still pays something?',
    intro: 'There is no national e-bike subsidy in the Netherlands in 2026. See what does exist: in a few cities, through your employer or under the Wmo care act.',
    resume: (h) => `The Netherlands has no national subsidy for private buyers of an electric bike. The overview of RVO, the government agency, lists only electric cars and charging points for private individuals. Lists on the internet mention cities that would hand out hundreds of euros, but at the official source we found little of it. What did exist on 13 December 2026: Eindhoven pays up to ${h.eur(S(h).eindhoven_max)} towards a bike or cargo bike to residents inside the Ring who scrap an old car, and Utrecht pays ${h.eur(S(h).utrecht_e3)} to ${h.eur(S(h).utrecht_e4)} for a scrapped diesel; those rules set no condition on what you buy next. In both cities you get nothing unless a car goes. For most people, the employer is the real subsidy. <!--ex-->A ${h.eur(X(h).prijs)} company bike costs about ${netto(h)} net a month on a gross salary of ${h.eur(X(h).loon)} a year.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Does my Dutch city subsidise e-bikes?', a: 'Probably not, but check. Search your city’s website for ‘subsidie fiets’, or use lokaleregelgeving.overheid.nl, the database where Dutch cities must publish their rules. There we found no scheme in force with ‘elektrische fiets’ in its title. A scheme may go by another name, such as a car scrappage or low-income scheme, so if in doubt call the city’s desk.' },
      { q: 'Does the Wmo pay for an electric bike?', a: `Sometimes. The Wmo is the Dutch act under which cities help people with a disability. On 3 July 2024 the highest court in these cases ruled that a city may not reject a request just by saying that an electric bike is something everyone owns. In one case the person received ${h.eur(S(h).pgb_crvb)}. It is not an automatic right: the city first examines whether you have no other way to get around.` },
      { q: 'Is there support for a cargo bike if I am self-employed?', a: `Not a subsidy but a tax allowance, the MIA. It covers cargo bikes with pedal assistance that weigh at least ${S(h).mia_min_kg} kg empty, and most family cargo bikes are lighter. In our overview only the Cube Trike Family Hybrid reaches that limit, going by the maker’s weight. Have RVO or your accountant confirm your model before you buy.` },
    ],
    body: (h) => `
<h2>E-bike subsidy: every scheme side by side</h2>
${tabel(h, false)}
<h2>What to ask your employer</h2>
<p>‘I would like an electric bike of about ${h.eur(X(h).prijs)}. Do we have a bike scheme (fietsplan), or an interest-free loan? Do I pay something myself each month? Are maintenance and insurance included? And who owns the bike if I leave?’ If your employer does not take part, look at ${h.a('elektrische-fiets-tweedehands', 'second-hand bikes')}.</p>
<!--open-->
<h2>Eindhoven and Utrecht: only if a car goes</h2>
<p>In Eindhoven you must live inside the Ring and scrap a diesel car of emission class 4 or lower, or a petrol or gas car of class 3 or lower. That earns you ${h.eur(S(h).eindhoven_sloop)}, up to ${h.eur(S(h).eindhoven_sloop_laag)} on a lower income. In the same form you ask for the extra amount for a bike, electric or not, a cargo bike, a shared car or public transport. Utrecht has no separate amount for a bike. ${h.src('utrecht', 'The explanatory notes to the rules')} do name the electric bike among the cleaner alternatives the city wants you to switch to. Mind the order: in Eindhoven you scrap first and apply afterwards; in Utrecht you wait for the decision and then scrap within three months. You must also have owned the car since at least 1 July 2025. Budgets are limited. Ask whether money is left, and which papers you need, before you scrap the car.</p>
<h2>What you read about Rotterdam, The Hague and Amsterdam</h2>
<p>Shop websites mention amounts of up to fifteen hundred euros for these cities. We found no scheme in force for private buyers of an e-bike to match. That does not prove there is nothing, but you cannot count on those amounts. So never buy first and hope the subsidy follows: some schemes want the request before the purchase, others after it.</p>
<h2>What changes in 2027</h2>
<p>Nieuwegein’s scheme for delivery firms ends on 31 December 2026. Utrecht’s runs until the end of 2027. The list for the environmental allowance is renewed each year; we had not found the 2027 one by 13 December 2026. The pages we read announce no national purchase subsidy. This site is independent: you cannot apply for anything here and we ask for no details.</p>`,
  },
});
