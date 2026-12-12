#!/usr/bin/env python3
"""Assemble src/data/modellen.json : relevé des fabricants (specs.json, 2026-12-12) + photos libres vérifiées (manifest.json)
+ textes propres (scripts/nl/modellen-extra.json : catégorie, angle, kenmerken, corrections). Un modèle sans photo vérifiée
n'entre pas (consigne de l'éditeur du 2026-12-12). Rejouable."""
import json, os, sys
R = os.path.expanduser('~/Documents/GitHub/reports/etude-ve-velo-pays-2026-12-12/construction/efietswijzer')
specs = {m['id']: m for m in json.load(open(f'{R}/specs/specs.json'))}
specs2 = {m['id']: m for m in json.load(open(f'{R}/specs/specs2.json'))} if os.path.exists(f'{R}/specs/specs2.json') else {}
man = {}
for sous in ('photos', 'photos2/commons', 'photos2/flickr'):
    if os.path.exists(f'{R}/{sous}/manifest.json'):
        for p in json.load(open(f'{R}/{sous}/manifest.json')): p['fichier'] = f"{sous}/{p['fichier']}"; man.setdefault(p['id'], p)
extra = json.load(open('scripts/nl/modellen-extra.json'))
# Photos regardées une à une et acceptées (bon modèle, bonne génération, licence lue) : une ligne « id-photo » par photo.
ok = {l.split('#')[0].strip() for l in open('scripts/nl/fotos-acceptees.txt') if l.split('#')[0].strip()}
man = {k: v for k, v in man.items() if k in ok}
out, manque = [], []
def nb(x):
    if x is None: return None
    if isinstance(x, (int, float)): return x
    return float(str(x).split('-')[-1].split('/')[-1].strip())
for e in extra:
    s = specs.get(e['spec']) or specs2.get(e['spec']) or dict( {'adviesprijs_eur': {'vanaf': None}, 'gewicht_kg': {}, 'actieradius_km': {}, 'motor': {}, 'accu_wh': [], 'max_ondersteuning_kmh': None, 'versnellingen': None, 'source_url': e.get('bron'), 'lu_le': e.get('gelezen')}); f = man.get(e.get('foto', e['spec']))
    if not f and '--essai' in sys.argv: f = man['urban-arrow-family']  # essai de compilation seulement, jamais publié
    if f: e['_bron_foto'] = f['fichier']
    if not f: manque.append(e['id']); continue
    p = s['adviesprijs_eur']; g = s['gewicht_kg']; b = s['actieradius_km']; mo = s['motor']
    m = dict(id=e['id'], merk=e['merk'], model=e['model'], categorie=e['categorie'],
             prijs=e.get('prijs', p['vanaf']), prijs_max=e.get('prijs_max', p.get('tot') or p['vanaf']),
             wh=e.get('wh', s['accu_wh']), motor=e.get('motor', mo.get('merk_model')), positie=e.get('positie', mo.get('positie')),
             nm=e.get('nm', nb(mo.get('koppel_nm'))), gewicht=e.get('gewicht', g.get('waarde')),
             gewicht_toelichting=e.get('gewicht_toelichting', {'nl': 'zoals de fabrikant het opgeeft', 'en': 'as stated by the manufacturer'}),
             bereik_min=e.get('bereik_min', b.get('min')), bereik_max=e.get('bereik_max', b.get('max')),
             kmh=e.get('kmh', s['max_ondersteuning_kmh'] or 25), versnelling=e.get('versnelling', s['versnellingen']),
             lage_instap=e['lage_instap'], kenmerken=e['kenmerken'], bron=e.get('bron', s['source_url']), gelezen=e.get('gelezen', s.get('lu_le', '2026-12-12')),
             foto=dict(bestand=f"{e['id']}.webp", auteur=f['auteur'], licentie=f['licence'], licentie_url=f['url_licence'], pagina=f['page_commons_ou_flickr'].replace('(', '%28').replace(')', '%29'), toont=e['toont']),
             angle=e['angle'], meer=e.get('meer', {'nl': [], 'en': []}))
    for k in ('kinderen', 'vouwmaat_cm'):
        if k in e: m[k] = e[k]
        elif s.get(k): m[k] = s[k]
    m['_bron_foto'] = e['_bron_foto']
    out.append(m)
json.dump({'bron': 'pages des fabricants, lues le 2026-12-12', 'modellen': out}, open('src/data/modellen.json', 'w'), ensure_ascii=False, indent=1)
print(len(out), 'modèles ;', 'sans photo :', ', '.join(manque) or 'aucun')
