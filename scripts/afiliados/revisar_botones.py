#!/usr/bin/env python3
"""¿Cada botón de salida redirige con nuestro código de afiliado, y en inglés a la página en inglés?

Uso: python3 scripts/afiliados/revisar_botones.py [https://puertovallartamagico.com]
Revisa /ir/x/<clave> (web/lib/enlaces.ts) y /ir/<lugar>/<plataforma> (data/fichas), en español e inglés.
Pide cada botón con h=1, como un clic de persona: sin esa marca sale sin código (web/lib/clics.ts). No cuenta porque
se anuncia como bot. Lee la redirección sin seguirla: no llega a la plataforma ni cuenta como clic. No prueba que la página de la
plataforma exista; eso se ve abriéndola en el navegador (docs/web/plan-afiliados.md).
"""
import concurrent.futures as cf, glob, http.client, json, os, re, sys
from urllib.parse import unquote, urlsplit

BASE = urlsplit(sys.argv[1] if len(sys.argv) > 1 else "https://puertovallartamagico.com")
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
CHAT = {"https://m.me/61581006451963", "https://www.facebook.com/messages/t/61581006451963"}
CODIGO = {"aid", "pid", "partner_id", "camref", "sid", "a_aid"}  # a_aid: Discover Cars

botones = []
ts = open(os.path.join(RAIZ, "web/lib/enlaces.ts")).read()
for clave, resto in re.findall(r"^  '([a-z0-9-]+)': \{ (?:platform: |\.\.\.VC)(.*)$", ts, re.M):
    botones += [f"/ir/x/{clave}?src=revision{l}" for l in ("", "&lang=en") if not (l and "esOnly: true" in resto)]
for f in glob.glob(os.path.join(RAIZ, "data/fichas/*/lote-*.json")):
    for x in json.load(open(f)):
        for p in x.get("links") or {}:
            botones += [f"/ir/{x['slug']}/{p}?src=revision{l}" for l in ("", "&lang=en")]


def revisar(ruta):
    con = (http.client.HTTPSConnection if BASE.scheme == "https" else http.client.HTTPConnection)(BASE.netloc, timeout=20)
    try:
        con.request("GET", ruta + "&h=1", headers={"User-Agent": "revision-enlaces-bot/1.0"})
        r = con.getresponse()
        destino = r.getheader("location") or ""
    except OSError as e:
        return ruta, f"error: {e}", ""
    finally:
        con.close()
    if r.status != 302 or not destino or urlsplit(destino).netloc == BASE.netloc:
        return ruta, f"no sale a la plataforma ({r.status})", destino
    if ruta.startswith("/ir/x/vc-"):  # transporte propio: abre el chat de Messenger, sin código
        return ruta, "" if destino in CHAT else "no abre el chat de VC Escudo Vallarta", destino
    if not CODIGO & {q.split("=")[0] for q in urlsplit(destino).query.split("&")}:
        return ruta, "sin código", destino
    if "lang=en" in ruta and re.search(r"es-MX|es-mx|\.com/es/|expedia\.mx|\.es\.html", unquote(destino)):
        return ruta, "en inglés sale en español", destino
    return ruta, "", destino


with cf.ThreadPoolExecutor(8) as ex:
    malos = [r for r in ex.map(revisar, botones) if r[1]]
print(f"{len(botones)} botones, {len(malos)} por ver")
for ruta, por, destino in malos:
    print(f"  {por}: {ruta} -> {urlsplit(destino).netloc}{urlsplit(destino).path}")
