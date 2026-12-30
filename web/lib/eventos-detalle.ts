// Lo que la gente busca de un evento y no cabe en su descripción: cartel, boletos, dónde es, cómo llegar y dónde dormir.
// Solo para los eventos que ya aparecen mucho en Google (docs/web/analitica.md). Sale en /eventos/[slug] y como FAQPage.
// Cada dato con su fuente en data/eventos/. Lo que el organizador no ha publicado se dice así, no se deduce.
import type { Lang } from './i18n';

export type EventDetail = {
  /** Título y descripción para Google (sin la marca). */
  seo: { title: string; description: string };
  lineup?: { title: string; names: string[] };
  faqs: { q: string; a: string }[];
  /** Rutas en español; el enlace sale en el idioma de la página. */
  links: { label: string; href: string }[];
  /** Día en que se revisaron los datos (AAAA-MM-DD). Va en la página y en el sitemap. */
  reviewed: string;
};

const LIFE_FEST_NAMES = ['Anuel AA', 'Luis R Conriquez', 'Neton Vega', 'Víctor Mendivil', 'Gera MX', 'El Bogueto', 'Rey Quinto', 'Omar Camacho', 'Kevin AMF', 'Alan Arrieta', 'Uzielito Mix', 'Alex Torres', 'Mirandita León', 'Joel de la P', 'Lobo66', 'Ian Córdova'];

const DETAILS: Record<string, Record<Lang, EventDetail>> = {
  'life-fest-puerto-vallarta-2027': {
    es: {
      seo: {
        title: 'Life Fest Puerto Vallarta 2027: cartel, boletos y dónde es',
        description: 'Life Fest es el domingo 31 de enero de 2027, frente al mar. Cartel completo con Anuel AA, precio de los boletos, dónde es, cómo llegar y dónde dormir.',
      },
      lineup: { title: 'Cartel de Life Fest 2027', names: LIFE_FEST_NAMES },
      faqs: [
        { q: '¿Cuándo es Life Fest Puerto Vallarta 2027?', a: 'El domingo 31 de enero de 2027. Es un solo día.' },
        { q: '¿Dónde es Life Fest?', a: 'En el Terreno de Pensiones del Estado (IPEJAL), en la Zona Hotelera de Puerto Vallarta, frente al mar. Queda entre Playa Camarones y Playa Las Glorias, enfrente de la Unidad Deportiva Agustín Flores Contreras.' },
        { q: '¿Cuánto cuestan los boletos de Life Fest 2027?', a: 'El General está en $1,600 y el VIP en $2,400 pesos, más un cargo por servicio que se ve antes de pagar. Son los precios publicados al 29 de diciembre de 2026 y se venden por fases, así que pueden cambiar.' },
        { q: '¿Qué incluye el boleto VIP?', a: 'Lo mismo que el General, más una zona más cerca del escenario, entrada por Fast Pass y baños aparte. El cupo es limitado.' },
        { q: '¿Dónde se compran los boletos oficiales?', a: 'En tickets.vallartalifefest.com. Es el enlace que tiene el festival en su Instagram, @lifefestmx. Nosotros no vendemos boletos.' },
        { q: '¿A qué hora empieza Life Fest?', a: 'La página oficial de boletos todavía no dice la hora de entrada ni a qué hora toca cada artista. Revísalo en @lifefestmx unos días antes.' },
        { q: '¿Cómo se llega al festival?', a: 'Está sobre la avenida Francisco Medina Ascencio, la que une el aeropuerto con el centro. Pasan los camiones que van al centro y también llegas en taxi o Uber. Si te quedas cerca, conviene ir caminando.' },
        { q: '¿Dónde dormir para ir a Life Fest?', a: 'En la Zona Hotelera quedas a un lado. El centro también está cerca. Enero es temporada alta en Puerto Vallarta: aparta con tiempo.' },
      ],
      links: [
        { label: 'La Zona Hotelera', href: '/destinos/zona-hotelera' },
        { label: 'Hoteles en Puerto Vallarta', href: '/que-hacer/hoteles' },
        { label: 'Cómo llegar a Puerto Vallarta', href: '/planea/como-llegar' },
      ],
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Life Fest Puerto Vallarta 2027: lineup, tickets and venue',
        description: 'Life Fest is on Sunday, January 31, 2027, right on the beach. Full lineup with Anuel AA, ticket prices, where it is, how to get there and where to stay.',
      },
      lineup: { title: 'Life Fest 2027 lineup', names: LIFE_FEST_NAMES },
      faqs: [
        { q: 'When is Life Fest Puerto Vallarta 2027?', a: 'Sunday, January 31, 2027. It is a one-day festival.' },
        { q: 'Where is Life Fest?', a: 'At the Terreno de Pensiones del Estado (IPEJAL), on the oceanfront in Puerto Vallarta’s Hotel Zone. It sits between Playa Camarones and Playa Las Glorias, across from the Agustín Flores Contreras sports complex.' },
        { q: 'How much are Life Fest 2027 tickets?', a: 'General is $1,600 MXN and VIP is $2,400 MXN, plus a service fee shown before you pay. These are the prices published as of December 29, 2026. Tickets are sold in phases, so they may change.' },
        { q: 'What does the VIP ticket include?', a: 'Everything in General, plus an area closer to the stage, Fast Pass entry and separate restrooms. VIP space is limited.' },
        { q: 'Where can I buy official tickets?', a: 'At tickets.vallartalifefest.com, the link on the festival’s Instagram profile, @lifefestmx. We do not sell tickets.' },
        { q: 'What time does Life Fest start?', a: 'The official ticket page does not list a door time or set times yet. Check @lifefestmx a few days before.' },
        { q: 'How do I get to the festival?', a: 'It is on Avenida Francisco Medina Ascencio, the road between the airport and downtown. City buses to downtown run along it, and taxis and Uber get there too. If you stay nearby, walking is easiest.' },
        { q: 'Where should I stay for Life Fest?', a: 'The Hotel Zone puts you right next to it, and downtown is close too. January is high season in Puerto Vallarta, so book early.' },
      ],
      links: [
        { label: 'The Hotel Zone', href: '/destinos/zona-hotelera' },
        { label: 'Hotels in Puerto Vallarta', href: '/que-hacer/hoteles' },
        { label: 'Getting to Puerto Vallarta', href: '/planea/como-llegar' },
      ],
      reviewed: '2026-12-29',
    },
  },
};

export const eventDetail = (slug: string, lang: Lang): EventDetail | undefined => DETAILS[slug]?.[lang];
