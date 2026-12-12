import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const r = (h: Helpers) => h.P.regels;
export default definePage({
  id: 'elektrische-fiets-regels', group: 'regels', order: 1, mini: 'regels', related: ['speed-pedelec', 'fatbike', 'helmplicht-e-bike-2027'], sources: ['rvoRegels', 'rvoSpeed', 'eu168'],
  nl: {
    slug: 'elektrische-fiets-regels', nav: 'Regels voor de elektrische fiets', menu: 'E-bike, speed pedelec of bromfiets?', card: 'Drie getallen op het typeplaatje bepalen welke regels gelden.',
    title: 'Elektrische fiets regels 2026: 25 km/h, 250 W, gashendel',
    description: 'Elektrische fiets regels 2026: met drie gegevens van het typeplaatje ziet u of uw fiets een e-bike, speed pedelec of bromfiets is, en wat u dan nodig hebt.',
    h1: 'Elektrische fiets regels: is uw fiets een e-bike, speed pedelec of bromfiets?',
    intro: 'De regels voor uw elektrische fiets hangen af van drie getallen. Vul de ondersteuningssnelheid, het vermogen van de motor en de gashendel in. U ziet direct in welke categorie de fiets valt en wat u dan moet hebben.',
    resume: (h) => `Een elektrische fiets is in Nederland een gewone fiets als aan drie voorwaarden is voldaan: de motor helpt alleen als u trapt, die hulp stopt bij ${r(h).ebike_max_kmh} km/h en het nominale vermogen is hoogstens ${r(h).ebike_max_w} watt. Een gashendel mag, maar alleen als wegrijhulp tot ${r(h).gashendel_max_kmh} km/h. Dan hebt u geen rijbewijs, geen kenteken en geen verplichte verzekering nodig, er geldt geen minimumleeftijd en u rijdt op het fietspad. Gaat de ondersteuning door tot ${r(h).speed_max_kmh} km/h met een motor tot ${h.num(r(h).speed_max_w)} watt, dan is het een speed pedelec: wettelijk een bromfiets, met gele kentekenplaat, AM-rijbewijs, minimaal ${r(h).speed_min_leeftijd} jaar, een verplichte helm en een WA-verzekering. Alles daarboven, of met een gashendel die verder doorrijdt, is een bromfiets of motor die zonder eigen goedkeuring de weg niet op mag; de boete is dan € ${r(h).boete_opgevoerd}. <!--ex-->Een fiets met ondersteuning tot ${r(h).ebike_max_kmh} km/h en een motor van ${r(h).ebike_max_w} W zonder gashendel is een gewone e-bike.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Waar staat het vermogen van mijn e-bikemotor?', a: `Op het typeplaatje, meestal bij de trapas of op de motor zelf, en in de handleiding. Het gaat om het nominale of continue vermogen. Merken adverteren soms met een piekvermogen van 500 of 600 watt terwijl het typeplaatje ${r(h).ebike_max_w} W zegt: dan telt het typeplaatje. Een motor met een hoger nominaal vermogen maakt de fiets geen gewone fiets meer.` },
      { q: 'Mag ik met een e-bike op de rijbaan rijden?', a: 'Waar een verplicht fietspad is, gebruikt u dat, net als op een gewone fiets. Een gewone e-bike mag ook op het fiets/bromfietspad. Op de rijbaan rijdt u waar geen fietspad is. Een speed pedelec heeft andere regels, omdat hij als bromfiets geldt: zie de pagina over de speed pedelec.' },
      { q: 'Is een fiets met gashendel altijd illegaal?', a: `Nee. Een gashendel die u laat wegrijden zonder te trappen, tot ${r(h).gashendel_max_kmh} km/h, is toegestaan op een gewone e-bike. Gaat de gashendel door tot hogere snelheden, dan is het voertuig geen fiets meer maar een bromfiets of snorfiets, met kenteken, verzekering en rijbewijs. Zonder die goedkeuring mag het niet de weg op.` },
    ],
    body: (h) => `
<h2>Elektrische fiets regels: drie gegevens, drie categorieën</h2>
<p>De indeling volgt de Europese verordening 168/2013. Die zondert fietsen met trapondersteuning tot ${r(h).ebike_max_kmh} km/h en ${r(h).ebike_max_w} W uit van de regels voor motorvoertuigen. Wat daarbuiten valt, is een licht motorvoertuig met typegoedkeuring. Nederland voegt daar de speed pedelec aan toe als bromfiets met eigen snelheidsgrenzen.</p>
${h.table(['', 'E-bike', 'Speed pedelec', 'Daarboven'], [
  ['Ondersteuning tot', `${r(h).ebike_max_kmh} km/h`, `${r(h).speed_max_kmh} km/h`, 'hoger'],
  ['Nominaal vermogen', `${r(h).ebike_max_w} W`, `${h.num(r(h).speed_max_w)} W`, 'hoger'],
  ['Kenteken en verzekering', 'nee', 'gele plaat, WA', 'eigen goedkeuring'],
  ['Rijbewijs en leeftijd', 'nee', `AM, ${r(h).speed_min_leeftijd} jaar`, 'volgens categorie'],
  ['Helm', `aangeraden; onder ${r(h).helm_plicht_tot} vanaf ${h.date(r(h).helm_start)} (voorstel)`, 'verplicht', 'volgens categorie'],
], 'Categorieën van elektrische fietsen (Rijksoverheid, verordening 168/2013)')}
<h2>Waar het misgaat</h2>
<p>Bij de meeste controles gaat het niet om de motor zelf, maar om de software. Op sommige displays zet een knoppencombinatie de snelheidsbegrenzer uit. Ook losse ‘tuning chips’ die de snelheidssensor misleiden zijn te koop. Een fiets die zo is aangepast, is volgens de Rijksoverheid een speed pedelec, bromfiets of snorfiets, en die mag zonder kenteken niet op de weg. De fabrikant vervalt vaak de garantie, en de verzekering betaalt niet bij een ongeluk.</p>
<p>Wie een fiets tweedehands koopt, kan opvoering moeilijk zien. Vraag de verkoper om het display te tonen bij het hoogste ondersteuningsniveau en vergelijk de getoonde snelheidsgrens met de handleiding. Meer controlepunten staan op ${h.a('elektrische-fiets-tweedehands', 'de pagina over tweedehands e-bikes')}.</p>
<h2>Wat geldt voor alle categorieën</h2>
<p>Op elke elektrische fiets mag u geen telefoon vasthouden tijdens het rijden; handsfree bellen en muziek luisteren mag, als het niet gevaarlijk is. Voor alcohol geldt de grens van 0,5 promille, net als op een gewone fiets. Een fatbike volgt vandaag dezelfde indeling; de aangekondigde eigen categorie staat op ${h.a('fatbike', 'de fatbikepagina')}. Voor de speed pedelec zijn de snelheidsgrenzen per wegtype uitgewerkt op ${h.a('speed-pedelec', 'de speed-pedelecpagina')}.</p>`,
  },
  en: {
    slug: 'e-bike-rules', nav: 'Rules for electric bikes', menu: 'E-bike, speed pedelec or moped?', card: 'Three figures on the type plate decide which rules apply.',
    title: 'E-bike rules Netherlands 2026: 25 km/h, 250 W, throttle',
    description: 'Dutch e-bike rules 2026: with three figures from the type plate you see whether your bike is an e-bike, a speed pedelec or a moped, and what you then need.',
    h1: 'E-bike rules in the Netherlands: is your bike an e-bike, a speed pedelec or a moped?',
    intro: 'E-bike rules in the Netherlands depend on three figures. Enter the assistance speed, the motor power and the throttle. You see at once which category the bike falls into and what you must have.',
    resume: (h) => `In the Netherlands an electric bike is an ordinary bicycle if three conditions are met: the motor helps only while you pedal, the help stops at ${r(h).ebike_max_kmh} km/h and the rated power is at most ${r(h).ebike_max_w} watts. A throttle is allowed, but only as a start-off aid up to ${r(h).gashendel_max_kmh} km/h. You then need no licence, no number plate and no compulsory insurance, there is no minimum age and you ride on the cycle path. If assistance continues to ${r(h).speed_max_kmh} km/h with a motor of up to ${h.num(r(h).speed_max_w)} watts, it is a speed pedelec: legally a moped, with a yellow plate, an AM licence, a minimum age of ${r(h).speed_min_leeftijd}, a compulsory helmet and third-party insurance. Anything beyond that, or with a throttle that keeps going, is a moped or motorcycle that may not use the road without its own approval; the fine is then €${r(h).boete_opgevoerd}. <!--ex-->A bike with assistance up to ${r(h).ebike_max_kmh} km/h and a ${r(h).ebike_max_w} W motor without a throttle is an ordinary e-bike.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Where do I find the power of my e-bike motor?', a: `On the type plate, usually near the bottom bracket or on the motor itself, and in the manual. What counts is the rated or continuous power. Brands sometimes advertise a peak of 500 or 600 watts while the type plate says ${r(h).ebike_max_w} W: the type plate prevails. A motor with a higher rated power means the bike is no longer an ordinary bicycle.` },
      { q: 'May I ride an e-bike on the road in the Netherlands?', a: 'Where there is a compulsory cycle path you use it, as on an ordinary bike. An ordinary e-bike may also use the cycle/moped path. You ride on the road where there is no cycle path. A speed pedelec follows other rules because it counts as a moped: see the speed pedelec page.' },
      { q: 'Is a bike with a throttle always illegal?', a: `No. A throttle that lets you pull away without pedalling, up to ${r(h).gashendel_max_kmh} km/h, is allowed on an ordinary e-bike. If the throttle goes to higher speeds, the vehicle is no longer a bicycle but a moped, with a plate, insurance and a licence. Without that approval it may not use the road.` },
    ],
    body: (h) => `
<h2>E-bike rules: three figures, three categories</h2>
<p>The categories follow EU Regulation 168/2013. It exempts bicycles with pedal assistance up to ${r(h).ebike_max_kmh} km/h and ${r(h).ebike_max_w} W from the rules for motor vehicles. Anything outside that is a light motor vehicle that needs type approval. The Netherlands adds the speed pedelec as a moped with its own speed limits.</p>
${h.table(['', 'E-bike', 'Speed pedelec', 'Above that'], [
  ['Assistance up to', `${r(h).ebike_max_kmh} km/h`, `${r(h).speed_max_kmh} km/h`, 'higher'],
  ['Rated power', `${r(h).ebike_max_w} W`, `${h.num(r(h).speed_max_w)} W`, 'higher'],
  ['Plate and insurance', 'no', 'yellow plate, third-party', 'own approval'],
  ['Licence and age', 'no', `AM, age ${r(h).speed_min_leeftijd}`, 'by category'],
  ['Helmet', `advised; under ${r(h).helm_plicht_tot} from ${h.date(r(h).helm_start)} (proposal)`, 'compulsory', 'by category'],
], 'Categories of electric bikes (Dutch government, Regulation 168/2013)')}
<h2>Where it goes wrong</h2>
<p>Most checks are not about the motor itself but about software. On some displays a button combination switches off the speed limiter. Separate ‘tuning chips’ that fool the speed sensor are also on sale. A bike modified like that is, according to the Dutch government, a speed pedelec, moped or light moped, and it may not use the road without a plate. The manufacturer’s warranty often lapses, and insurance does not pay after an accident.</p>
<p>When buying second-hand, tuning is hard to spot. Ask the seller to show the display at the highest assistance level and compare the speed limit shown with the manual. More checks are on ${h.a('elektrische-fiets-tweedehands', 'the used e-bike page')}.</p>
<h2>What applies to every category</h2>
<p>On any electric bike you may not hold a phone while riding; hands-free calls and music are allowed if they cause no danger. The alcohol limit is 0.5 per mille, as on an ordinary bike. A fat bike follows the same categories today; the announced separate category is on ${h.a('fatbike', 'the fat bike page')}. For the speed pedelec, the speed limits by road type are set out on ${h.a('speed-pedelec', 'the speed pedelec page')}.</p>`,
  },
});
