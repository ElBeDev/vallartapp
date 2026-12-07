# URLs de afiliados de Puerto Vallarta y la Riviera Nayarit (investigación del 6 dic 2026)

Revisado el 2026-12-06. Ninguna URL lleva parámetros de afiliado. Agrega tu propio `aid`, `partner_id` o `pid` después de que te aprueben en cada programa.

**Qué significa "verificada"**
- **sí**: la página cargó con su título o contenido correcto, por WebFetch, curl o el navegador Chrome. O bien la página de listado de la propia plataforma enlazaba a ella.
- **sí (busc. plataforma)**: la URL apareció en los resultados de búsqueda internos de la propia plataforma (GetYourGuide o Viator). Las fichas de GYG que abrí muestran además su proveedor.
- **no**: solo la vi en resultados de búsqueda web o en texto de terceros.

**Bloqueos:** con curl o WebFetch, GetYourGuide, Viator, Expedia y Klook devuelven 403 o 429 (anti-bot). Las verifiqué abriendo páginas públicas en Chrome (sin iniciar sesión). Civitatis da 406 con curl, pero funciona con WebFetch.

---

## 1. Civitatis

Hay tres variantes de idioma: `/es/` (España), `/mx/` (México, misma ruta que `/es/`) y `/en/`. Además existe un destino aparte, **Riviera Nayarit** (`/es/riviera-nayarit/`, con 22 actividades), que cubre Nuevo Vallarta. Puerto Vallarta tiene 54 actividades (53 en EN).

| Concepto | URL ES | verificada | URL EN | verificada | Notas |
|---|---|---|---|---|---|
| Destino Puerto Vallarta | https://www.civitatis.com/es/puerto-vallarta/ | sí | https://www.civitatis.com/en/puerto-vallarta/ | sí | Páginas 2 y 3: `/es/puerto-vallarta/2/` y `/3/` |
| Destino Riviera Nayarit (Nuevo Vallarta) | https://www.civitatis.com/es/riviera-nayarit/ | sí | – | – | Incluye Marietas en lancha, Sayulita, San Sebastián, canopy y tirolina |
| Variante México | https://www.civitatis.com/mx/puerto-vallarta/ | no | – | – | Vista en buscador (p. ej. `/mx/puerto-vallarta/excursion-majahuitas-yelapa/`) |
| Traslados aeropuerto PVR | https://www.civitatis.com/es/puerto-vallarta/traslados/ | sí | https://www.civitatis.com/en/puerto-vallarta/transfers/ | sí | "Traslados en Puerto Vallarta" (privados, incluye aeropuerto) |
| Islas Marietas (catamarán) | https://www.civitatis.com/es/puerto-vallarta/excursion-islas-marietas-catamaran/ | sí | https://www.civitatis.com/en/puerto-vallarta/marietas-catamaran-tour/ | sí | |
| Islas Marietas / Playa del Amor | https://www.civitatis.com/es/puerto-vallarta/excursion-playa-amor/ | sí | https://www.civitatis.com/en/puerto-vallarta/love-beach-day-trip/ | sí | |
| Islas Marietas en lancha (desde Riviera Nayarit) | https://www.civitatis.com/es/riviera-nayarit/excursion-islas-marietas-lancha/ | sí | – | – | |
| Yelapa + Majahuitas | https://www.civitatis.com/es/puerto-vallarta/excursion-majahuitas-yelapa/ | sí | https://www.civitatis.com/en/puerto-vallarta/yelapa-majahuitas-tour/ | sí | No hay tour de Las Ánimas en Civitatis |
| Fiesta en Majahuitas | https://www.civitatis.com/es/puerto-vallarta/paseo-catamaran-fiesta-majahuitas/ | sí | https://www.civitatis.com/en/puerto-vallarta/majahuitas-beach-party/ | sí | |
| Avistamiento de ballenas | https://www.civitatis.com/es/puerto-vallarta/avistamiento-ballenas-puerto-vallarta/ | sí | https://www.civitatis.com/en/puerto-vallarta/whale-watching/ | sí | |
| San Sebastián del Oeste | https://www.civitatis.com/es/puerto-vallarta/excursion-san-sebastian-oeste/ | sí | https://www.civitatis.com/en/puerto-vallarta/san-sebastian-oeste-tour/ | sí | 8 h. Según el resumen del buscador la opera Vallarta Adventures; en la página EN la sección de operador estaba vacía. Versión Riviera Nayarit: `/es/riviera-nayarit/excursion-san-sebastian-oeste/` (sí) |
| Sayulita + San Pancho | https://www.civitatis.com/es/puerto-vallarta/excursion-sayulita-san-pancho/ | sí | https://www.civitatis.com/en/puerto-vallarta/sayulita-san-pancho-day-trip/ | sí | Versión Riviera Nayarit: `/es/riviera-nayarit/excursion-sayulita-san-pancho/` (sí) |
| Canopy Los Veranos | https://www.civitatis.com/es/puerto-vallarta/tour-aventura-selva-vallarta/ | sí | https://www.civitatis.com/en/puerto-vallarta/jungle-zipline-adventure/ | sí | |
| Canopy River | https://www.civitatis.com/es/puerto-vallarta/tour-aventura-canopy-river/ | sí | https://www.civitatis.com/en/puerto-vallarta/canopy-river-adventure-tour/ | sí | |
| Tirolina + paseo en mula | https://www.civitatis.com/es/puerto-vallarta/tirolina-puerto-vallarta-paseo-mula/ | sí | https://www.civitatis.com/en/puerto-vallarta/zip-line-tour-mule-ride/ | sí | Categoría: `/es/puerto-vallarta/tirolina/` |
| Tour nocturno de tacos | https://www.civitatis.com/es/puerto-vallarta/tour-tacos-mexicanos-puerto-vallarta/ | sí | https://www.civitatis.com/en/puerto-vallarta/taco-tour/ | no (buscador, dominio civitatis) | Proveedor: Vallarta Food Tours (según el resumen del buscador) |
| Tour gastronómico | https://www.civitatis.com/es/puerto-vallarta/tour-gastronomico-puerto-vallarta/ | sí | https://www.civitatis.com/en/puerto-vallarta/food-tour/ | sí | También Pitillal: `/es/puerto-vallarta/tour-gastronomico-barrio-pitillal/` |
| Free tour del Malecón | **no existe** | – | – | – | El listado no tiene ningún free tour. La opción más parecida es de pago: "Visita guiada por Puerto Vallarta", https://www.civitatis.com/es/puerto-vallarta/visita-guiada-puerto-vallarta/ (sí), desde 1,300 MXN, 3 h, centro histórico hasta el Faro de Matamoros. EN: https://www.civitatis.com/en/puerto-vallarta/guided-walking-tour/ (sí) |
| Las Caletas | https://www.civitatis.com/es/puerto-vallarta/excursion-caletas/ | sí | https://www.civitatis.com/en/puerto-vallarta/caletas-trip/ | sí | Punto de encuentro: "Centro Vallarta Adventures, Terminal Marítima". Casi seguro la opera Vallarta Adventures (Las Caletas es su playa exclusiva), aunque la página no lo dice |
| Barco pirata (desde Riviera Nayarit) | – | – | https://www.civitatis.com/en/riviera-nayarit/puerto-vallarta-pirate-boat-ride/ | no | Vista en buscador. No se confirma que sea el Marigalante; en Civitatis no aparece "Marigalante" |

## 2. GetYourGuide

ID de ubicación: **Puerto Vallarta = l265**. Desde México, `getyourguide.com/puerto-vallarta-l265/` redirige a `/es-mx/`. En el buscador también aparece `getyourguide.es`, pero no lo probé en navegador (curl devuelve 403).

| Concepto | URL | verificada | Proveedor |
|---|---|---|---|
| Página de ubicación (ES-MX) | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/ | sí | – |
| Página de ubicación (EN) | https://www.getyourguide.com/puerto-vallarta-l265/ | sí (redirige a es-mx desde MX) | – |
| Islas Marietas, esnórquel | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/desde-puerto-vallarta-viaje-de-esnorquel-a-las-islas-marietas-t415673/ | sí | Ecotours Vallarta |
| Islas Marietas, catamarán con barra libre | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/puerto-vallarta-islas-marietas-en-catamaran-con-snorkel-y-barra-libre-t1558151/ | sí | Mostrando Mexico |
| Yelapa + Majahuitas | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/puerto-vallarta-tour-a-yelapa-y-majahuitas-t687986/ | sí | Puerto Vallarta Net |
| Yelapa en megayate | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/puerto-vallarta-crucero-en-megayate-a-yelapa-t461364/ | sí (busc. plataforma) | – |
| Ballenas, catamarán | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/puerto-vallarta-crucero-de-avistamiento-de-ballenas-t335466/ | sí | Mike's Fishing & Tours |
| Ballenas, investigación de jorobadas | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/puerto-vallarta-tour-de-aventura-para-la-investigacion-de-ballenas-jorobadas-t414148/ | sí (busc. plataforma) | – |
| San Sebastián del Oeste | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/desde-puerto-vallarta-san-sebastian-del-oeste-con-comida-t277637/ | sí | Puerto Vallarta Discovery |
| Sayulita + San Pancho | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/desde-puerto-vallarta-san-pancho-y-sayulita-t277667/ | sí | Puerto Vallarta Discovery |
| Canopy / tirolesa | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/canopy-zipline-en-puerto-vallarta-las-mejores-tirolesas-de-pv-t615256/ | sí | Canopy Puerto Vallarta |
| Tirolesa Canopy River + mula | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/puerto-vallarta-tour-en-tirolesa-por-canopy-river-y-paseo-en-mula-t407148/ | sí | All pvr tours (revendedor) |
| Tacos por la noche | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/puerto-vallarta-tour-de-aventura-de-tacos-por-la-noche-t258292/ | sí | Puerto Vallarta Food Tours |
| Tour gastronómico local (3 h) | https://www.getyourguide.com/es-mx/puerto-vallarta-l265/puerto-vallarta-tour-gastronomico-de-3-horas-de-autentica-cocina-local-t20726/ | sí (enlazada desde la página de ubicación) | – |
| Free tour del Malecón | no existe | – | La búsqueda de "free tour" no devuelve ninguno |
| Vallarta Adventures / Las Caletas | no encontrado | – | Buscar "Vallarta Adventures Las Caletas" no devuelve Las Caletas. "Ritmos de la Noche" (`/es-mx/puerto-vallarta-l265/ritmos-de-la-noche-cena-espectaculo-en-puerto-vallarta-t43635/`, sí) es el show de Vallarta Adventures en Las Caletas, pero lo vende **Gray Line Vallarta** |
| Marigalante | no encontrado | – | La búsqueda solo devuelve resultados que no tienen relación |

## 3. Viator

ID de destino: **Puerto Vallarta = d630** (ojo: d628 es la Ciudad de México). El código de proveedor **2736 es Vallarta Adventures**: la ficha d630-2736SEA_YEL dice "Ofrecido por Vallarta Adventures".

| Concepto | URL | verificada | Notas |
|---|---|---|---|
| Destino (ES-MX) | https://www.viator.com/es-MX/Puerto-Vallarta/d630-ttd | sí | |
| Destino (EN) | https://www.viator.com/Puerto-Vallarta/d630-ttd | no (buscador, dominio viator) | |
| Marietas (Vallarta Adventures) | https://www.viator.com/es-MX/tours/Puerto-Vallarta/Marietas-Islands-Cavern-Swim-and-Snorkel-Cruise-from-Puerto-Vallarta/d630-2736SEA | sí (busc. plataforma) | |
| Marietas, esnórquel + playa escondida | https://www.viator.com/es-MX/tours/Puerto-Vallarta/Marietas-Islands-snorkel-and-hidden-beach-optional/d630-118966P4 | sí (busc. plataforma) | |
| Yelapa + Majahuitas (Vallarta Adventures) | https://www.viator.com/es-MX/tours/Puerto-Vallarta/Yelapa-and-Majahuitas-Day-Tour-from-Puerto-Vallarta/d630-2736SEA_YEL | sí | "Ofrecido por Vallarta Adventures" |
| Las Caletas (Vallarta Adventures) | https://www.viator.com/es-MX/tours/Puerto-Vallarta/Las-Caletas-Day-Tour-from-Puerto-Vallarta/d630-2736SEA_LAS | sí (busc. plataforma) | |
| Rhythms of the Night (Vallarta Adventures) | https://www.viator.com/es-MX/tours/Puerto-Vallarta/Puerto-Vallarta-Sunset-Cruise-and-Candlelight-Dinner-Show/d630-2736SEA_RHY | sí (busc. plataforma) | |
| Ballenas | https://www.viator.com/es-MX/tours/Puerto-Vallarta/Whale-Watching-Cruise-in-Puerto-Vallarta/d630-8187P16 | sí (busc. plataforma) | Otra opción: `.../Whale-watching/d630-218207P5` |
| San Sebastián (Vallarta Adventures) | https://www.viator.com/es-MX/tours/Puerto-Vallarta/San-Sebastian-Tour-from-Puerto-Vallarta/d630-2736CE_LAND | sí (busc. plataforma) | |
| Sayulita + San Pancho | https://www.viator.com/es-MX/tours/Puerto-Vallarta/Sayulita-and-San-Pancho-Day-Trip-from-Puerto-Vallarta/d630-30922P68 | sí (busc. plataforma) | Vallarta Adventures: `.../Sayulita-Beer-and-Tacos/d630-2736P32` |
| Canopy (Los Veranos, original) | https://www.viator.com/es-MX/tours/Puerto-Vallarta/Ziplining-in-Puerto-Vallarta-Original-Canopy-Tour/d630-7053ZIP | sí (busc. plataforma) | Vallarta Adventures: `.../Puerto-Vallarta-Combo-Tour-UTV-Rappelling-and-Zipline-Canopy-Tour/d630-2736LAND_CAN` |
| Tour de tacos | https://www.viator.com/es-MX/tours/Puerto-Vallarta/Taco-Adventure-Evening-Food-Tour-in-Puerto-Vallarta/d630-7154P3 | sí (busc. plataforma) | |
| Free tour del Malecón | no existe | – | |
| Marigalante | no encontrado | – | |

## 4. Booking.com

| Concepto | URL | verificada | Notas |
|---|---|---|---|
| Taxis / traslados (genérico) | https://www.booking.com/taxi/index.es.html | sí | **No encontré página de taxi específica para PVR.** `/taxi/airport/pvr.es.html` y `/taxi/country/mx.es.html` cargan una página de error genérica. El producto de taxi se busca desde el formulario |
| Traslados aeropuerto/hotel en PV (categoría de Attractions) | https://www.booking.com/things-to-do/city/mx/puerto-vallarta/travel-and-transportation-services/airport-and-hotel-transfers.es.html | sí | Título: "Traslados al aeropuerto y al hotel en Puerto Vallarta" |
| Attractions Puerto Vallarta | https://www.booking.com/attractions/city/mx/puerto-vallarta.es.html | sí | Redirige a `/things-to-do/city/mx/puerto-vallarta.es.html` |
| Hoteles cerca del aeropuerto PVR | https://www.booking.com/airport/mx/pvr.es.html | sí | |
| Ciudad (hoteles) | https://www.booking.com/city/mx/puerto-vallarta.html | no | Vista en buscador |

## 5. Suntransfers

| Concepto | URL | verificada |
|---|---|---|
| Traslados aeropuerto PVR (ES) | https://www.suntransfers.com/es/aeropuerto-de-puerto-vallarta | sí (200, "Traslados Aeropuerto de Puerto Vallarta") |
| Traslados aeropuerto PVR (EN) | https://www.suntransfers.com/puerto-vallarta-airport | sí |
| Programa de afiliados | https://www.suntransfers.com/affiliate-program | sí |

## 6. Expedia (expedia.mx)

Abierto en Chrome; con curl devuelve 429.

| Concepto | URL | regionId | verificada |
|---|---|---|---|
| Hoteles Puerto Vallarta (búsqueda) | https://www.expedia.mx/Hotel-Search?regionId=180016 | **180016** | sí |
| Hoteles Puerto Vallarta (guía SEO) | https://www.expedia.mx/Todos-Los-Hoteles-De-Puerto-Vallarta.d180016.Guia-Viajes-Ciudad-Todos-Hoteles | 180016 | sí |
| Hoteles Nuevo Vallarta | https://www.expedia.mx/Hotel-Search?regionId=500691 | **500691** | sí. Expedia llama a la región "Nuevo Nayarit"; la URL SEO "…-De-Nuevo-Vallarta.d500691…" redirige a "…-De-Nuevo-Nayarit.d500691…" |
| Hoteles Sayulita | https://www.expedia.mx/Hotel-Search?regionId=601105 | **601105** | sí |
| Renta de autos PVR | https://www.expedia.mx/carsearch?locn=PVR | – | sí ("Resultados de búsqueda de renta de autos en PVR") |

Nota: `https://www.expedia.mx/Puerto-Vallarta-Hoteles.d180016.Guia-Turistica-Hoteles` da error ("¡Ups!"). No la uses.

## 7. Discover Cars

| Concepto | URL | verificada |
|---|---|---|
| Aeropuerto PVR (ES) | https://www.discovercars.com/es/mexico/puerto-vallarta/pvr | sí ("Alquiler de coches en el aeropuerto de Puerto Vallarta…") |
| Aeropuerto PVR (EN) | https://www.discovercars.com/mexico/puerto-vallarta/pvr | sí |
| Ciudad Puerto Vallarta | https://www.discovercars.com/mexico/puerto-vallarta | sí |
| Programa de afiliados | https://www.discovercars.com/es/affiliate (EN: https://www.discovercars.com/affiliate) | sí. Formulario propio en la página; también enlaza a ShareASale (merchant 85935) |

`/es-mx/` no existe en Discover Cars (404).

## 8. Operadores locales y FareHarbor

| Operador | ¿Afiliados / motor de reservas? | Evidencia | verificada |
|---|---|---|---|
| **Vallarta Adventures** | Directorios de terceros: **Impact** ("Adventures Vallarta (GLOBAL)", activo desde feb 2024, abierto a solicitudes). **Awin** (US, merchant 32757) figura como **retirado el 8 ene 2026** según Affilitizer. La URL del perfil en Awin (`ui.awin.com/merchant-profile/32757`) da 404 sin sesión. No hay página de afiliados en vallarta-adventures.com (`/en/affiliates` y `/es/afiliados` dan 404). No hay URL pública de inscripción específica: hay que darse de alta en Impact (https://impact.com/partners/) y buscar "Adventures Vallarta" en el marketplace | https://www.affilitizer.com/programs/vallarta-adventures.com ; https://affi.io/m/adventures-vallartaglobal | no (solo terceros) |
| Vallarta Adventures en OTAs | Viator sí (proveedor 2736: Yelapa, Las Caletas, Marietas, San Sebastián, Rhythms…). Civitatis: probable en Las Caletas y San Sebastián (punto de encuentro o resumen del buscador). GYG: no directo; Ritmos de la Noche lo vende Gray Line Vallarta | ver secciones 1–3 | sí / parcial |
| Vallarta Food Tours | **Usa FareHarbor** (`fareharbor.com/embeds/book/vallartafoodtours-internal/`) | HTML de vallartafoodtours.com | sí |
| Puerto Vallarta Walking Adventures (puertovallartawalking.com) | **Rezdy**, no FareHarbor (`puertovallartawalkingadventures.rezdy.com`) | HTML del sitio | sí |
| Canopy River (canopyriver.com, redirige a riverpark.mx) | WooCommerce propio, no FareHarbor | HTML del sitio | sí |
| Marigalante (marigalante.com, redirige a pirateshipvallarta.com) | Carrito propio (`/es/my-cart`), no FareHarbor | HTML del sitio | sí |
| Open Air Expeditions (vallartawhales.com, según Frommer's) | **TAB (checkout.tab.travel)**, no FareHarbor | HTML del sitio | sí |
| Ecotours (ecotoursvallarta.com) | **Peek**, no FareHarbor. No pude confirmar si "Ecotours de México" es esta misma empresa | HTML del sitio | sí |
| Cookin' Vallarta | Peek | HTML del sitio | sí |

**Resumen FareHarbor:** de los operadores que pediste, ninguno usa FareHarbor. En PV solo encontré a Vallarta Food Tours (que FareHarbor cita como cliente). Antes de inscribirte en FHDN conviene revisar el catálogo dentro del panel.

## 9. Páginas de inscripción a programas de afiliados

| Programa | URL | verificada | Notas |
|---|---|---|---|
| Civitatis afiliados | https://www.civitatis.com/es/afiliados/ | sí | El alta es un formulario en la misma página (botón "Solicitar el alta"). Subpágina para creadores: `/es/afiliados/creadores-de-contenido` |
| GetYourGuide Partner | https://partner.getyourguide.com/es-es/ | sí | Botón "Registrarse": https://partner.getyourguide.com/es-es/signup (enlazado desde la propia página) |
| Viator Partner | https://partnerresources.viator.com/travel-commerce/affiliate/ | sí | Enlace de alta: https://partners.viator.com/signup?program=affiliate (enlazado; curl devuelve 403) |
| FareHarbor FHDN afiliados | https://fareharbor.com/become-an-affiliate/ | sí | Alta: https://fareharbor.com/become-an-affiliate/signup/ (sí). Ayuda: https://pages.fareharbor.com/distribution-hub/affiliates-help/fhdn-for-affiliates (sí) |
| Awin (publisher) | https://ui.awin.com/publisher-signup/us/awin/step1 | sí (enlazada desde awin.com) | La aplicación responde 200 a cualquier ruta, así que las variantes `/es/` y `/mx/` cargan pero no están confirmadas |
| Impact (partner) | https://app.impact.com/signup/none/create-new-mediapartner-account-flow.ihtml | sí (enlazada desde https://impact.com/partners/) | Cloudflare bloquea curl |
| Discover Cars | https://www.discovercars.com/es/affiliate | sí | |
| Suntransfers | https://www.suntransfers.com/affiliate-program | sí | |
| Klook afiliados | https://affiliate.klook.com/ (redirige a /home) | sí | Sí cubre PV: https://www.klook.com/en-US/destination/c9722-puerto-vallarta/ (no: vista en buscador, el sitio bloquea curl). El catálogo es pequeño: ballenas, tequila, chocolate y parasailing |
| Tiqets afiliados | https://www.tiqets.com/affiliate/ | sí (200) | Sí cubre PV, poco: https://www.tiqets.com/es/atracciones-puerto-vallarta-c74201/ (sí). Tiene delfines, Aquaventuras (Nuevo Vallarta) y tequila |
