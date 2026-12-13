import { definePage } from '../../lib/guide-types';
import { reeks, nu } from '../../lib/merken';
const S = [...reeks('stella-fiets')].sort((a, b) => nu(a) - nu(b)), korting = [...S].sort((a, b) => (b.prijs - nu(b)) - (a.prijs - nu(a)))[0];
export default definePage({
  id: 'stella-fiets', group: 'merken', order: 2, reeks: (r) => r.merk === 'Stella', related: ['goedkope-elektrische-fiets', 'elektrische-fiets-verzekering', 'elektrische-fiets-op-afbetaling'], sources: ['mStella', 'bdFietsplan'],
  nl: {
    slug: 'stella-fiets', nav: 'Stella fiets', menu: 'Stella', card: 'Stella e-bikes: actieprijs en gewone prijs naast elkaar.',
    title: 'Stella fiets 2026: prijzen, acties en modellen vergeleken',
    description: 'Stella fiets 2026: alle elektrische modellen met de actieprijs naast de gewone prijs, wat MDB en FDST betekenen en wat een Stella via uw werkgever netto kost.',
    h1: 'Stella fiets: wat kost hij echt, en welke motor zit erin?',
    intro: 'Een Stella fiets is bijna altijd in de actie. Kies uw budget: u ziet wat elk model op 13 december 2026 kostte en wat de gewone prijs is.',
    resume: (h) => `Stella verkoopt zijn elektrische fietsen zelf, via internet en in eigen winkels. Op 13 december 2026 stonden alle ${S.length} modellen op de site in de actie, van ${h.eur(nu(S[0]))} tot ${h.eur(nu(S[S.length - 1]))}. De grootste korting zat op de ${korting.naam}: ${h.eur(nu(korting))} in plaats van ${h.eur(korting.prijs)}. Zo’n verschil zegt vooral dat u de doorgestreepte prijs niet als maatstaf moet nemen. Vergelijk daarom de actieprijs van een Stella met de gewone prijs van een fiets met dezelfde motor en accu van een ander merk, en bekijk de korting als niet bestaand. De namen zijn lang, maar te ontcijferen: achter de modelnaam staat eerst de uitrusting en dan een code voor de motor en de accu. Die code vertelt u meer over de fiets dan de kleur of de korting, en hij bepaalt hoe de fiets rijdt.`,
    faqs: (h) => [
      { q: 'Wat betekenen MDB en FDST bij Stella?', a: 'Modellen met een code die met MD begint, hebben volgens de site een middenmotor; staat er FDST, dan zit de motor in het voorwiel. FI wil zeggen dat de accu helemaal in het frame zit, SI dat hij er half in zit. Een middenmotor trekt gelijkmatiger en stuurt rustiger; een voorwielmotor is goedkoper en houdt de versnellingen achter eenvoudig.' },
      { q: 'Is Stella een goed merk?', a: 'Wij rijden geen fietsen, dus wij geven geen cijfer. Wat telt voor u: Stella verkoopt en onderhoudt zelf, met ruim vijftig vestigingen volgens het merk en service aan huis. Dat is prettig als er een vestiging in de buurt is. Ga er wel van uit dat een andere fietsenmaker onderdelen van de motor of de accu niet op voorraad heeft.' },
      { q: 'Kan een Stella een fiets van de zaak zijn?', a: `Dat hangt af van het fietsplan van uw werkgever: sommige plannen werken alleen met aangesloten winkels. Vraag het na voordat u tekent. Voor de belasting telt niet de actieprijs maar de adviesprijs van de fabrikant, dus ${h.P.fiscaal.bijtelling_pct}% van het hoge bedrag. De rechterkolom in de tabel rekent daar al mee.` },
    ],
    body: (h) => `
<h2>Een Stella fiets vergelijken met een ander merk</h2>
<p>Neem de Livorno Premium MDB FI N8. Die heeft volgens Stella een Bosch Active Line Plus-motor met 50 Nm, acht versnellingen in de naaf en een accu van 500 Wh in het frame, en weegt 31,4 kilo met accu. Een Gazelle Orange C8 heeft een motor met dezelfde naam en ook acht versnellingen. Leg die twee prijzen naast elkaar en u weet wat het merk waard is, zonder dat de korting in de weg zit. De prijzen van Gazelle staan op ${h.a('gazelle-elektrische-fiets', 'de pagina over Gazelle')}.</p>
<h2>Zwaarder dan u denkt</h2>
<p>Stella noemt op de productpagina van de Livorno het gewicht met en zonder accu, en dat doen niet alle merken. Ruim dertig kilo is normaal voor een toerfiets met een grote accu, maar te zwaar om een trap op te dragen of op een gewone fietsendrager achter de auto te tillen. Vraag het gewicht van elk model na als dat voor u telt, of kijk bij ${h.a('lichte-elektrische-fiets', 'de lichte elektrische fietsen')}.</p>
<h2>Een actie met een einddatum: neem toch de tijd</h2>
<p>Een korting die morgen afloopt, zet druk. U hoeft niet op dezelfde dag te beslissen. Vraag de prijs met accessoires op papier, met de einddatum van de actie. Reken op dezelfde acties in een andere vorm een paar weken later: op 13 december 2026 was geen enkel model zonder korting te koop. Wilt u gespreid betalen, reken dan eerst uit wat ${h.a('elektrische-fiets-op-afbetaling', 'een elektrische fiets op afbetaling')} in totaal kost.</p>
<p>Het bereik in de tabel is het hoogste getal dat Stella noemt, dus met de grootste accu en in de zuinigste stand. Van de modellen met ‘225 km’ of ‘245 km’ rijdt u in de praktijk met tegenwind eerder de helft. Een foto tonen wij niet, omdat er van de huidige Stella’s geen foto onder een vrije licentie bestaat.</p>`,
  },
});
