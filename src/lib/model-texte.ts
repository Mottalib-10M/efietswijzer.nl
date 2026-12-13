/** Textes d'une fiche modèle, tirés des données (MASTERFACTORY §6.2 : la donnée choisit la phrase) et de l'angle écrit
 *  pour chaque modèle. Titre 50-60 et description 150-160 caractères : on choisit la fin qui tombe dans la fourchette. */
import type { Model } from './engine/params';
import type { Helpers } from './guide-types';
import * as M from './engine/index';
import { P } from './engine/params';
import { SOORTEN } from './soorten';
import { kies, vul } from './lengte';
import { motorTekst } from './vergelijk';
import { bronNaam } from './catalogus';

/** Bloc par catégorie : identique pour les modèles d'une même catégorie, donc marqué data-chrome (§6.4). */
function categorieBlok(m: Model, h: Helpers) {
  const R = P.regels;
  const t: Record<string, string> = {
    longtail: `Een elektrische transportfiets met ondersteuning tot ${R.ebike_max_kmh} km/h is wettelijk een gewone fiets. Let op de kinderen achterop: als het voorstel van november 2026 doorgaat, draagt vanaf ${h.date(R.helm_start)} ook een passagier onder de ${R.helm_plicht_tot} een helm.`,
    stad: `Een stads- of toerfiets met trapondersteuning tot ${R.ebike_max_kmh} km/h is wettelijk een gewone fiets: geen kenteken, geen rijbewijs en geen verplichte verzekering. Voor de meeste woon-werkritten tot een kilometer of vijftien is dit het type dat het minst kost per kilometer.`,
    bakfiets: `Een elektrische bakfiets valt onder dezelfde regels als een gewone e-bike, maar het voorstel van november 2026 verplicht vanaf ${h.date(R.helm_start)} een helm voor elk kind onder de ${R.helm_plicht_tot} in de bak. Reken bij de aanschaf dus een helm per kind mee.`,
    vouwfiets: `Een volledig ingeklapte vouwfiets kleiner dan ${P.trein.vouw_max_cm.join(' × ')} cm mag volgens NS de hele dag gratis mee in de trein. Is hij gevouwen groter, dan hebt u een Fietskaart Dal nodig en mag hij in de spits niet mee.`,
    speed: `Een speed pedelec is wettelijk een bromfiets: gele kentekenplaat, AM-rijbewijs, minimaal ${R.speed_min_leeftijd} jaar, een helm en een WA-verzekering. Op het fiets/bromfietspad mag u ${R.speed_kmh_fietspad_binnen} km/h binnen en ${R.speed_kmh_fietspad_buiten} km/h buiten de bebouwde kom.`,
    fatbike: `Een fatbike is vandaag een gewone e-bike zolang de motor stopt bij ${R.ebike_max_kmh} km/h en ${R.ebike_max_w} W levert. Aangekondigd zijn een minimumleeftijd van ${R.fatbike_min_leeftijd} jaar en, volgens het voorstel, een helm onder de ${R.helm_plicht_tot} vanaf ${h.date(R.helm_start)}.`,
    mtb: `Een elektrische mountainbike met ondersteuning tot ${R.ebike_max_kmh} km/h mag op elk fietspad en op mountainbikeroutes waar fietsen is toegestaan. Op natuurterrein gelden de regels van de beheerder; sommige routes weren e-bikes niet, andere wel.`,
  };
  return `<p data-chrome>${t[m.categorie] ?? t.stad}</p>`;
}
function motorZin(m: Model) {
  const z = {
    voor: `De motor zit in het voorwiel. Dat maakt de fiets meestal goedkoper en laat een gewone naaf- of derailleurversnelling achter vrij; de trek komt van voren, wat op natte klinkers of los grind minder grip geeft.`,
    midden: `De motor zit bij de trapas en werkt via de ketting of riem. Daardoor voelt de ondersteuning natuurlijk aan en ligt het gewicht laag in het midden; de ketting slijt wel sneller dan op een fiets zonder motor.`,
    achter: `De motor zit in het achterwiel. Dat geeft een stevige duw bij het wegrijden en houdt de trapas vrij; een lekke achterband is wel meer werk, omdat de motorkabel los moet.`,
  };
  if (!m.positie) return `${m.merk} noemt op de productpagina niet waar de motor zit. Vraag het na bij een proefrit: een middenmotor voelt anders aan dan een motor in het wiel, en bij een lekke band maakt het uit.`;
  return z[m.positie];
}
export function modelTexte(m: Model, lang: 'nl' | 'en', h: Helpers) {
  const n = M.naam(m), cat = SOORTEN[m.categorie].een[lang], cats = SOORTEN[m.categorie].meer[lang], X = P.exemple.valeurs;
  const wk = M.whPerKm(m) ?? M.mediaanWhKm();
  const k = M.kostenJaar({ prijs: m.prijs, km: X.km, whkm: wk, onderhoud: X.onderhoud, verzekeringMaand: X.verzekering });
  const mw = M.maxWh(m); const a = M.accu(mw ?? 0, wk);
  const whLijst = m.wh.length ? `${m.wh.map((w) => h.num(w)).join('/')} Wh` : '';
  const zelfde = M.MODELLEN.filter((o) => o.categorie === m.categorie && !o.aanbieding);
  const goedkoopst = [...zelfde].sort((p, q) => p.prijs - q.prijs)[0];
  const rang = [...zelfde].sort((p, q) => p.prijs - q.prijs).findIndex((o) => o.id === m.id) + 1;
  const gw = m.gewicht ? `${h.num(m.gewicht, m.gewicht % 1 ? 1 : 0)} kg` : '';
  const title = kies([`${n} 2026: prijs, accu, actieradius en kosten`, `${n} 2026: prijs, accu en kosten per jaar`, `${n} 2026: prijs, accu en kosten`, `${n}: prijs, accu en kosten 2026`, `${n} 2026: prijs, accu, bereik, motor en kosten`, `${n} (${cat}) 2026: prijs, accu en kosten`, `${n}: prijs en accu 2026`, `${n} 2026: prijs en accu`, `${m.merk} ${m.model.split(' ')[0]} 2026: prijs, accu en kosten`], 50, 60);
  // Description : un noyau, puis des compléments choisis pour tomber entre 150 et 160 caractères (§11).
  const kern = `${n}: prijs vanaf ${h.eur(m.prijs)}${whLijst ? `, accu ${whLijst}` : ''}${gw ? `, ${gw}` : ''}`;
  const extra = [`, motor en bereik volgens ${m.merk}`, ', met foto', ` en de kosten per jaar`, ` in 2026`, ', en hoe hij zich verhoudt tot andere modellen', ', met de leesdatum', ' van de fabrikant', '. Rekenhulp voor uw kilometers'];
  const description = vul(kern, extra);
  const h1 = `${n}: prijs, accu en kosten`;
  const intro = m.intro!;
  const bereikZin = m.bereik_gemiddeld
    ? (`${m.merk} noemt gemiddeld ${h.num(m.bereik_max!)} km per volle accu; voor de kosten rekenen wij met het middelste verbruik van de modellen op deze site, ${h.num(wk, 1)} Wh per kilometer.`)
    : !m.bereik_min && m.bereik_max
    ? (`${m.merk} noemt een bereik tot ${h.num(m.bereik_max)} km, zonder ondergrens; wij rekenen daarom met het middelste verbruik van de modellen op deze site, ${h.num(wk, 1)} Wh per kilometer.`)
    : m.bereik_min && m.bereik_max && mw
    ? (`${m.merk} noemt een bereik van ${h.num(m.bereik_min)} tot ${h.num(m.bereik_max)} km; met de grootste accu komt dat neer op ongeveer ${h.num(wk, 1)} Wh per kilometer.`)
    : (`${m.merk} publiceert geen bereik; wij rekenen daarom met het middelste verbruik van de modellen op deze site, ${h.num(wk, 1)} Wh per kilometer.`);
  const resume = `De ${n} is een ${cat} met een gewone prijs vanaf ${h.eur(m.prijs)}${m.prijs_max > m.prijs ? ` en tot ${h.eur(m.prijs_max)} voor de duurste uitvoering` : ''}. Hij heeft ${m.wh.length > 1 ? `een keuze uit accu’s van ${m.wh.map((w) => h.num(w)).join(', ')} Wh` : m.wh.length ? `een accu van ${h.num(m.wh[0])} Wh` : `een accu waarvan ${m.merk} de capaciteit niet noemt`}, ${m.motor ? `een motor van het type ${motorTekst(m, 'nl')}${m.nm ? ` met ${h.num(m.nm)} Nm` : ''}` : 'een motor die de fabrikant niet noemt'} en ondersteuning tot ${m.kmh} km/h${gw ? `; het gewicht is ${gw} (${m.gewicht_toelichting.nl})` : ''}. ${bereikZin}${zelfde.length > 1 ? ` Van de ${zelfde.length} ${cats} op deze site staat hij op plaats ${rang} in prijs, van goedkoop naar duur${goedkoopst.id !== m.id ? `; de goedkoopste, actieprijzen niet meegeteld, is de ${M.naam(goedkoopst)}` : ''}.` : ''} ${mw ? `Een volle accu laden kost ongeveer ${h.eur(a.laadKosten, 2)} tegen de stroomprijs van het CBS.` : ''} Alle gegevens lazen we op ${h.date(m.gelezen)} op de site van ${[bronNaam(m), m.bron2?.naam].filter(Boolean).join(' en ')}; de prijs in de winkel kan afwijken. <!--ex-->Met ${h.num(X.km)} km per jaar, ${h.eur(X.verzekering)} verzekering per maand en ${h.eur(X.onderhoud)} onderhoud kost de fiets de eerste drie jaar ongeveer ${h.eur(k.totaal)} per jaar.<!--/ex-->`;
  const body = `<h2>Wat de ${n} anders maakt</h2><p>${m.angle!}</p>${m.meer!.map((t, i) => `<h2>${i === 0 ? `Voor wie de ${n} is` : `Waar u op let bij de ${n}`}</h2><p>${t}</p>`).join('')}<h2>Motor en regels</h2><p data-chrome>${motorZin(m)}</p>${categorieBlok(m, h)}`;
  const faqs = [
    { q: `Wat kost de ${n} in 2026?`, a: `Op de site van ${bronNaam(m)} staat op ${h.date(m.gelezen)} een prijs vanaf ${h.eur(m.prijs)}${m.prijs_max > m.prijs ? `, en ${h.eur(m.prijs_max)} voor de duurste uitvoering` : ''}. Winkels en webwinkels wijken daar soms van af, vooral bij modellen van vorig jaar. Reken naast de aankoop op waardeverlies, onderhoud en eventueel een verzekering: samen ongeveer ${h.eur(k.totaal)} per jaar bij ${h.num(X.km)} km.` },
    { q: `Hoe ver komt u met de ${n} op een volle accu?`, a: `${bereikZin} Bij koud weer, tegenwind of in de hoogste stand haalt u minder.${mw ? ` Een volle lading van de grootste accu kost ongeveer ${h.eur(a.laadKosten, 2)} aan stroom tegen de CBS-prijs.` : ` ${m.merk} noemt de accucapaciteit niet; vraag die na bij de dealer.`}` },
    { q: `Mag de ${n} zonder kenteken de weg op?`, a: m.kmh === 45 ? `Nee. Met ondersteuning tot ${m.kmh} km/h is de ${n} een speed pedelec en dus een bromfiets: gele kentekenplaat, AM-rijbewijs, helm en WA-verzekering zijn verplicht, en u moet minimaal ${P.regels.speed_min_leeftijd} jaar zijn. Op het fiets/bromfietspad mag u ${P.regels.speed_kmh_fietspad_binnen} km/h binnen en ${P.regels.speed_kmh_fietspad_buiten} km/h buiten de bebouwde kom.` : `Ja. De ondersteuning stopt bij ${m.kmh} km/h, dus de ${n} is een gewone elektrische fiets: geen kenteken, geen rijbewijs en geen verplichte verzekering. Voor rijders onder de ${P.regels.helm_plicht_tot} komt er volgens het voorstel vanaf ${h.date(P.regels.helm_start)} een helmplicht. Wie de fiets opvoert, rijdt een bromfiets zonder kenteken en riskeert € ${P.regels.boete_opgevoerd} boete.` },
  ];
  return { title, description, h1, intro, resume, body, faqs };
}
