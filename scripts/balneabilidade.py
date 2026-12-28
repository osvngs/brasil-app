"""Copia el estado oficial de balneabilidad (IMA/SC) de Florianópolis a data/balneabilidade.json."""
import json, sys, urllib.request
from datetime import datetime, timezone
URL = "https://balneabilidade.ima.sc.gov.br/relatorio/mapa"
req = urllib.request.Request(URL, headers={"User-Agent": "brasil-app (uso personal)"})
with urllib.request.urlopen(req, timeout=60) as r:
    pontos = json.load(r)
floripa = [
    {k: p.get(k) for k in ("PONTO_NOME", "BALNEARIO", "LOCALIZACAO", "CONDICAO", "ULTIMA_COLETA", "LATITUDE", "LONGITUDE")}
    for p in pontos if "FLORIAN" in str(p.get("MUNICIPIO", "")).upper()
]
if not floripa:
    sys.exit("El IMA no devolvió puntos de Florianópolis; no se actualiza el archivo.")
import os; os.makedirs("data", exist_ok=True)
out = {"fuente": URL, "consultado": datetime.now(timezone.utc).isoformat(timespec="minutes"), "pontos": floripa}
with open("data/balneabilidade.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=0)
print(len(floripa), "puntos")
