// ¿Qué tours de Civitatis de nuestras listas no tienen fechas a la venta?
//
// Civitatis bloquea a los scripts y pinta el calendario después de cargar, así que se corre en el navegador:
//   1. Desde la raíz del repo, copiar la lista:
//      grep -rhoE "(CIV\}|civitatis\.com/es)/[a-z-]+/[a-z0-9-]+/" web/lib/enlaces.ts data/fichas/*/lote-*.json | sed -E 's#.*(CIV\}|/es)##' | sort -u | pbcopy
//   2. Abrir https://www.civitatis.com/es/puerto-vallarta/ y pegar este archivo en la consola.
//   3. En la consola: await revisar(`<pegar la lista>`)
// Abre las páginas de cuatro en cuatro, sin afiliado: no cuenta clics. Tarda cerca de un minuto.
function abrir(ruta) {
  return new Promise((listo) => {
    const marco = document.createElement('iframe');
    marco.style.cssText = 'position:fixed;left:0;top:0;width:1200px;height:900px;opacity:0.01;pointer-events:none';
    marco.src = ruta;
    document.body.appendChild(marco);
    const inicio = Date.now();
    const reloj = setInterval(() => {
      const doc = marco.contentDocument;
      const texto = (doc?.querySelector('article') ?? doc?.body)?.innerText ?? '';
      const sin = /no tenemos fechas previstas/.test(texto);
      const con = /(Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre)\s*20\d\d/.test(texto) && /Reservar/.test(texto);
      if (!sin && !con && Date.now() - inicio < 15000) return;
      clearInterval(reloj);
      const cambio = doc && doc.location.pathname !== ruta ? ` → ${doc.location.pathname}` : '';
      marco.remove();
      listo({ ruta, resultado: (sin ? 'SIN FECHAS' : con ? 'ok' : 'ver a mano') + cambio });
    }, 400);
  });
}

async function revisar(lista) {
  const rutas = lista.split(/\s+/).filter(Boolean).map((r) => (r.startsWith('/es/') ? r : `/es${r}`));
  const todo = [];
  for (let i = 0; i < rutas.length; i += 4) {
    todo.push(...(await Promise.all(rutas.slice(i, i + 4).map(abrir))));
    await new Promise((r) => setTimeout(r, 800));
  }
  const porVer = todo.filter((t) => t.resultado !== 'ok');
  console.table(porVer);
  return { revisados: todo.length, porVer };
}
