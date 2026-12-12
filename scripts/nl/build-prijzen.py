#!/usr/bin/env python3
"""Rejouable : prix du courant CBS (StatLine OData, open data) → src/data/prijzen.json.
85592NED : variabel leveringstarief contractprijs + energiebelasting, inclusief btw, dernier mois publié."""
import json, urllib.request, time
u = "https://opendata.cbs.nl/ODataApi/odata/85592NED/TypedDataSet?$format=json&$filter=Btw%20eq%20'A048944'"
e = [r for r in json.load(urllib.request.urlopen(u, timeout=60))['value'] if 'MM' in r['Perioden'] and r['VariabelLeveringstariefContractprijs_9'] is not None][-1]
out = dict(gelezen=time.strftime('%Y-%m-%d'), maand=e['Perioden'][:4] + '-' + e['Perioden'][6:],
           stroom=dict(levering_incl=e['VariabelLeveringstariefContractprijs_9'], energiebelasting_incl=e['Energiebelasting_14'],
                       per_kwh=round(e['VariabelLeveringstariefContractprijs_9'] + e['Energiebelasting_14'], 4)))
try: oud = json.load(open('src/data/prijzen.json'))
except FileNotFoundError: oud = {}
# Mêmes chiffres : on ne réécrit rien (la date de mise à jour vient de git, IV.8.2).
if {k: v for k, v in oud.items() if k != 'gelezen'} == {k: v for k, v in out.items() if k != 'gelezen'}: print('prijzen: ongewijzigd', out['maand'])
else: json.dump(out, open('src/data/prijzen.json', 'w'), ensure_ascii=False, indent=1); print(json.dumps(out))
