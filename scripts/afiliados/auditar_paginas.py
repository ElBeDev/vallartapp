#!/usr/bin/env python3
"""¿Qué páginas del sitio no tienen ningún enlace que pague?

Uso: python3 scripts/afiliados/auditar_paginas.py [https://puertovallartamagico.com]
Lee el sitemap y el HTML de cada página. No sigue enlaces de afiliado: no genera clics. Tarda un minuto.
"""
import concurrent.futures as cf, collections, re, sys, urllib.request

BASE = (sys.argv[1] if len(sys.argv) > 1 else "https://puertovallartamagico.com").rstrip("/")
PAGA = "booking|expedia|hotelscom|vrbo|civitatis|getyourguide|viator|suntransfers|discovercars"


def get(url):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "revision-enlaces-bot/1.0"})
        return urllib.request.urlopen(req, timeout=30).read().decode("utf8", "replace")
    except Exception as e:
        return f"ERR {e}"


def revisar(url):
    html = get(BASE + url)
    if html.startswith("ERR"):
        return url, None
    m = re.search(r"<main.*</main>", html, re.S)
    main = m.group(0) if m else html
    return url, len(re.findall(rf'/ir/x/[a-z0-9-]+|/ir/[a-z0-9-]+/(?:{PAGA})\b|(?:action|href)="(?:/en)?/reservar', main))


urls = [re.sub(r"^https?://[^/]+", "", u) or "/" for u in re.findall(r"<loc>([^<]+)</loc>", get(BASE + "/sitemap.xml"))]
with cf.ThreadPoolExecutor(8) as ex:
    res = list(ex.map(revisar, dict.fromkeys(urls)))
errores = [u for u, n in res if n is None]
vacias = [u for u, n in res if n == 0]
print(f"{len(res)} páginas, {len(vacias)} sin enlace que pague, {len(errores)} no abrieron")
grupos = collections.defaultdict(list)
for u in vacias:
    p = u.strip("/").split("/")
    grupos["/".join(p[: 2 if p[0] == "en" else 1])].append(u)
for g, l in sorted(grupos.items(), key=lambda x: -len(x[1])):
    print(f"\n{g or 'inicio'} ({len(l)})\n  " + "\n  ".join(l))
if errores:
    print("\nNo abrieron:\n  " + "\n  ".join(errores))
