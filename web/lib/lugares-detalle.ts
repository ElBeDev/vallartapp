// Título, descripción y preguntas de las fichas que salen mucho en Google y casi nadie abre (docs/web/analitica.md).
// Cada dato sale de la ficha verificada (data/fichas/, con sus fuentes); lo que publica un tercero dice quién lo publica.
import type { Lang } from './i18n';

export type PlaceDetail = {
  /** Para Google (sin la marca). */
  seo: { title: string; description: string };
  faqs: { q: string; a: string }[];
};

const DETAILS: Record<string, Record<Lang, PlaceDetail>> = {
  // "tuna azul", "tuna azul zona romantica", "tuna azul versalles", "… menu": 573 apariciones y 2 clics, posición 9.7 (14–27 dic 2026).
  'tuna-azul': {
    es: {
      seo: {
        title: 'Tuna Azul Puerto Vallarta: menú, Zona Romántica y Versalles',
        description: 'Tuna Azul tiene dos sucursales en Puerto Vallarta: Olas Altas, en la Zona Romántica, y Versalles. Dirección, teléfono, menú oficial y qué se come.',
      },
      faqs: [
        { q: '¿Dónde está Tuna Azul?', a: 'Hay dos en Puerto Vallarta. El de la Zona Romántica está en Francisca Rodríguez 155, esquina con Olas Altas, en los pisos de arriba. El otro está en Lisboa 171, en la colonia Versalles.' },
        { q: '¿Dónde se ve el menú?', a: 'En menu.tunaazul.mx, su página oficial. Ahí se escoge la sucursal, Olas Altas o Versalles, y está en español y en inglés.' },
        { q: '¿Qué se come en Tuna Azul?', a: 'Mariscos, sobre todo atún fresco: tostadas, ceviches, montaditos y aguachiles. También tacos de pulpo y de langosta.' },
        { q: '¿Cuál es el teléfono?', a: 'El de la Zona Romántica es +52 322 178 0657. En Instagram están como @tunaazul.' },
      ],
    },
    en: {
      seo: {
        title: 'Tuna Azul Puerto Vallarta: menu, Zona Romántica and Versalles',
        description: 'Tuna Azul has two locations in Puerto Vallarta: Olas Altas, in the Zona Romántica, and Versalles. Address, phone, official menu and what to order.',
      },
      faqs: [
        { q: 'Where is Tuna Azul?', a: 'There are two in Puerto Vallarta. The Zona Romántica one is at Francisca Rodríguez 155, on the corner of Olas Altas, on the upper floors. The other is at Lisboa 171, in the Versalles neighborhood.' },
        { q: 'Where can I see the menu?', a: 'At menu.tunaazul.mx, their official page. Pick the location, Olas Altas or Versalles; it is in English and Spanish.' },
        { q: 'What do they serve?', a: 'Seafood, above all fresh tuna: tostadas, ceviches, montaditos and aguachiles. There are octopus and lobster tacos too.' },
        { q: 'What is the phone number?', a: 'The Zona Romántica location is +52 322 178 0657. On Instagram they are @tunaazul.' },
      ],
    },
  },
  // "panchos takos", "panchos tacos puerto vallarta": 185 apariciones y 0 clics, posición 9.9 (14–27 dic 2026).
  'pancho-s-takos': {
    es: {
      seo: {
        title: "Pancho's Takos en Puerto Vallarta: horario, dirección y pastor",
        description: "Pancho's Takos está en Basilio Badillo 162, en la Zona Romántica. Tacos al pastor al carbón desde 1989: a qué hora ir, cómo se paga y qué tanta fila hay.",
      },
      faqs: [
        { q: "¿Dónde está Pancho's Takos?", a: 'En Basilio Badillo 162, en la Zona Romántica de Puerto Vallarta, a unas cuadras de Playa Los Muertos.' },
        { q: '¿A qué hora abre?', a: 'La Guía Michelin publica de lunes a sábado de 16:00 a 23:30, con el domingo cerrado. El lugar no tiene página ni redes propias donde confirmarlo: llama antes al +52 322 222 1693.' },
        { q: '¿Aceptan tarjeta?', a: 'No, solo efectivo.' },
        { q: '¿Hay que hacer fila?', a: 'Casi siempre: adentro hay pocas mesas y la gente espera en la banqueta. Llegar en cuanto abren ayuda.' },
        { q: '¿Qué se pide?', a: 'Tacos al pastor, que hacen al carbón. En 2026 entró a la selección de la Guía Michelin México.' },
      ],
    },
    en: {
      seo: {
        title: "Pancho's Takos, Puerto Vallarta: hours, address and al pastor",
        description: "Pancho's Takos is at Basilio Badillo 162, in the Zona Romántica. Charcoal-grilled al pastor tacos since 1989: when to go, how to pay and what the line is like.",
      },
      faqs: [
        { q: "Where is Pancho's Takos?", a: 'At Basilio Badillo 162, in Puerto Vallarta’s Zona Romántica, a few blocks from Los Muertos Beach.' },
        { q: 'What time does it open?', a: 'The MICHELIN Guide lists Monday to Saturday, 4 to 11:30 pm, closed on Sunday. The restaurant has no website or social media of its own to confirm it, so call first: +52 322 222 1693.' },
        { q: 'Do they take cards?', a: 'No, cash only.' },
        { q: 'Is there a line?', a: 'Almost always: there are few tables inside and people wait on the sidewalk. Getting there right when they open helps.' },
        { q: 'What should I order?', a: 'Al pastor tacos, grilled over charcoal. In 2026 it made the MICHELIN Guide Mexico selection.' },
      ],
    },
  },
};

export const placeDetail = (slug: string, lang: Lang): PlaceDetail | undefined => DETAILS[slug]?.[lang];
