import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const T = (h: Helpers) => h.P.trein;
export default definePage({
  id: 'elektrische-vouwfiets', group: 'soorten', order: 3, galerie: 'vouwfiets', mini: 'vouwfiets', related: ['elektrische-fiets-accu', 'elektrische-fiets-vergelijken', 'fiets-van-de-zaak'], sources: ['nsFiets', 'rvoRegels'],
  nl: {
    slug: 'elektrische-vouwfiets', nav: 'Elektrische vouwfiets', menu: 'Vouwfiets', card: 'Gratis mee in de trein? De NS-maat en de modellen.',
    title: 'Elektrische vouwfiets 2026: gratis in de trein en modellen',
    description: 'Elektrische vouwfiets 2026: mag hij gratis mee in de trein (NS-maat 45 × 86 × 80 cm)? Modellen met prijs, accu en gewicht van de fabrikant, en Fietskaart Dal.',
    h1: 'Elektrische vouwfiets: mag hij gratis mee in de trein?',
    intro: 'Een elektrische vouwfiets reist vaak met de trein. Vul de gevouwen maten van uw fiets in. U ziet of hij volgens NS gratis mee mag, en zo niet, wat fietskaartjes u per jaar kosten.',
    resume: (h) => `Een elektrische vouwfiets is gemaakt voor de combinatie met de trein, maar gratis mee mag hij alleen als hij klein genoeg is. NS laat een volledig ingeklapte vouwfiets kleiner dan ${T(h).vouw_max_cm.join(' × ')} cm de hele dag gratis meereizen, ook in de spits. Is hij gevouwen groter, dan geldt hij als gewone fiets: u hebt een Fietskaart Dal nodig (${h.eur(T(h).fietskaart_dal, 2)} op de dag dat wij de NS-pagina lazen) en mag op werkdagen alleen buiten de spits mee, dus niet tussen 6:30 en ${T(h).dal_ochtend} en tussen ${T(h).dal_middag} en ${T(h).dal_avond}. Elektrische vouwfietsen verschillen daarin sterk: een compact model valt ruim binnen de maat, een vouwbare fatbike met dikke banden er ver buiten. Ook het gewicht telt, want u tilt de fiets de trein in. <!--ex-->Gevouwen ${h.P.exemple.valeurs.vouw.join(' × ')} cm valt ${h.M.vouwGratis(h.P.exemple.valeurs.vouw) ? 'binnen' : 'buiten'} de NS-maat.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Hoe meet ik mijn vouwfiets voor de trein?', a: `Vouw de fiets helemaal in, zoals u hem de trein in neemt, en meet de drie grootste maten: lengte, hoogte en breedte, met pedalen en stuur. Alle drie moeten binnen ${T(h).vouw_max_cm.join(' × ')} cm vallen; de volgorde maakt niet uit. Een fiets die half ingeklapt mee gaat, telt als gewone fiets.` },
      { q: 'Mag een elektrische vouwfiets in de spits mee?', a: 'Als hij volledig ingeklapt binnen de NS-maat valt wel: dan mag hij de hele dag gratis mee, ook in de spits. NS raadt aan hem op een bagageplek te zetten. Een grotere vouwfiets mag op werkdagen alleen buiten de spits mee, met een Fietskaart Dal.' },
      { q: 'Kan ik een vouwfiets ook als fiets van de zaak nemen?', a: `Ja, een vouwfiets valt gewoon onder het fietsplan van de werkgever. U betaalt belasting over ${h.P.fiscaal.bijtelling_pct}% van de adviesprijs. Voor wie elke dag met trein en fiets reist, is dat vaak een voordelige manier om een duurdere vouwfiets te rijden.` },
    ],
    body: (h) => `
<h2>Elektrische vouwfiets meten in de winkel</h2>
<p>Fabrikanten noemen de gevouwen maten niet altijd, en als ze het doen, meten ze soms zonder pedalen of met het zadel helemaal omlaag. Neem in de winkel een rolmaat mee en vouw de fiets zelf in, zoals u dat op het perron zou doen. Meet de langste kant, de hoogte tot het hoogste punt en de breedte op de breedste plek, vaak bij het stuur of de pedalen. In ons overzicht staan ${h.M.vanCategorie('vouwfiets').length} elektrische vouwfietsen; van andere merken vonden we geen vrije foto van het huidige model.</p>
<h2>Gewicht en accu: de afweging</h2>
<p>Een kleinere accu maakt een vouwfiets lichter en makkelijker te tillen, maar verkort het bereik. Voor het laatste stuk van station naar werk is dat zelden een probleem: een rit van vijf kilometer heen en terug vraagt maar een klein deel van de accu. Wie de vouwfiets ook voor langere ritten wil gebruiken, kiest een groter model en neemt het extra gewicht op de koop toe. Bij sommige modellen is de accu met één handeling uit te nemen; dan kunt u hem op het werk laden.</p>
<h2>Regels onderweg</h2>
<p>Een elektrische vouwfiets is een gewone e-bike zolang de ondersteuning stopt bij ${h.P.regels.ebike_max_kmh} km/h. Een vouwbare fatbike met gashendel of hogere snelheid is dat niet; die mag zonder kenteken niet de weg op en zeker niet als vouwfiets mee in de trein. Bij twijfel helpt ${h.a('elektrische-fiets-regels', 'de categoriecheck')}.</p>`,
  },
  en: {
    slug: 'electric-folding-bike', nav: 'Electric folding bike', menu: 'Folding bike', card: 'Free on the train? The NS size and the models.',
    title: 'Electric folding bike Netherlands 2026: free on the train?',
    description: 'Electric folding bikes in the Netherlands 2026: free on NS trains if folded under 45 × 86 × 80 cm? Models with price, battery and weight, and bike tickets.',
    h1: 'Electric folding bike in the Netherlands: can it travel free on the train?',
    intro: 'An electric folding bike often travels by train. Enter your bike’s folded dimensions. You see whether NS lets it travel free, and if not, what bike tickets cost you a year.',
    resume: (h) => `An electric folding bike is made to combine with the train, but it travels free only if it is small enough. NS, the Dutch railways, lets a fully folded bike smaller than ${T(h).vouw_max_cm.join(' × ')} cm travel free all day, rush hour included. If it is larger when folded, it counts as an ordinary bike: you need an off-peak bike ticket (Fietskaart Dal, ${h.eur(T(h).fietskaart_dal, 2)} on the day we read the NS page) and on weekdays it may only travel outside peak hours, so not between 6:30 and ${T(h).dal_ochtend} or between ${T(h).dal_middag} and ${T(h).dal_avond}. Electric folding bikes differ widely on this: a compact model fits easily, a folding fat bike with wide tyres is far outside. Weight matters too, because you lift the bike into the train. <!--ex-->Folded to ${h.P.exemple.valeurs.vouw.join(' × ')} cm, a bike is ${h.M.vouwGratis(h.P.exemple.valeurs.vouw) ? 'within' : 'outside'} the NS size.<!--/ex-->`,
    faqs: (h) => [
      { q: 'How do I measure my folding bike for the Dutch train?', a: `Fold the bike completely, as you would take it on board, and measure its three largest dimensions: length, height and width, pedals and handlebar included. All three must be within ${T(h).vouw_max_cm.join(' × ')} cm; the order does not matter. A bike taken on half-folded counts as an ordinary bike.` },
      { q: 'May an electric folding bike travel at rush hour?', a: 'If it is fully folded and within the NS size, yes: it travels free all day, rush hour included. NS advises putting it in a luggage space. A larger folding bike may only travel outside weekday peak hours, with an off-peak bike ticket.' },
      { q: 'Can I get a folding bike as a company bike?', a: `Yes, a folding bike falls under an employer bike scheme like any other. You pay tax on ${h.P.fiscaal.bijtelling_pct}% of the recommended price. For daily train-and-bike commuters it is often an affordable way to ride a dearer folding bike, with maintenance usually included.` },
    ],
    body: (h) => `
<h2>Electric folding bike: measuring it in the shop</h2>
<p>Manufacturers do not always give folded dimensions, and when they do, they sometimes measure without pedals or with the saddle fully down. Take a tape measure to the shop and fold the bike yourself, as you would on the platform. Measure the longest side, the height to the highest point and the width at the widest place, often at the handlebar or the pedals. Our overview has ${h.M.vanCategorie('vouwfiets').length} electric folding bikes; for other brands we found no freely licensed photo of the current model.</p>
<h2>Weight and battery: the trade-off</h2>
<p>A smaller battery makes a folding bike lighter and easier to lift, but shortens the range. For the last stretch from station to office that is rarely a problem: a five-kilometre round trip uses only a small part of the battery. If you also want to use it for longer rides, choose a larger model and accept the extra weight. On some models the battery comes out in one move, so you can charge it at work.</p>
<h2>Rules on the way</h2>
<p>An electric folding bike is an ordinary e-bike as long as assistance stops at ${h.P.regels.ebike_max_kmh} km/h. A folding fat bike with a throttle or higher speed is not; it may not use the road without a plate, let alone travel on the train as a folding bike. If in doubt, use ${h.a('elektrische-fiets-regels', 'the category check')}.</p>`,
  },
});
