// URLs en inglés: segundo segmento de /guias, /rutas, /planea y /que-hacer. Es lo único que lee
// proxy.ts para traducir la URL, así que va aparte del texto largo (lib/en/articles-en.ts).

export const ARTICLE_SLUGS_EN: Record<'guias' | 'rutas' | 'planea', Record<string, string>> = {
  guias: {
    'raicilla-y-tequila': 'raicilla-and-tequila',
    'fiestas-y-eventos-de-puerto-vallarta': 'puerto-vallarta-festivals-and-events',
    'tortugas-marinas-en-puerto-vallarta': 'sea-turtles-in-puerto-vallarta',
    'jardin-botanico-de-vallarta': 'vallarta-botanical-garden',
    'snorkel-y-buceo-en-puerto-vallarta': 'snorkeling-diving-puerto-vallarta',
    'mejores-playas-de-puerto-vallarta': 'best-beaches-puerto-vallarta',
    'tour-islas-marietas': 'marieta-islands-tour',
    'donde-hospedarse-en-puerto-vallarta': 'where-to-stay-in-puerto-vallarta',
    'hoteles-todo-incluido': 'all-inclusive-resorts',
    'como-llegar-a-yelapa': 'how-to-get-to-yelapa',
    'temporada-de-ballenas': 'whale-watching-season',
    'mejores-playas-riviera-nayarit': 'best-beaches-riviera-nayarit',
    'vallarta-con-ninos': 'puerto-vallarta-with-kids',
    'vallarta-en-pareja': 'puerto-vallarta-for-couples',
    'pet-friendly': 'pet-friendly',
    'vallarta-lgbt': 'gay-puerto-vallarta',
    'vallarta-con-poco-presupuesto': 'puerto-vallarta-on-a-budget',
    'luna-de-miel': 'puerto-vallarta-honeymoon',
    'donde-comer-en-puerto-vallarta': 'where-to-eat-in-puerto-vallarta',
    'vida-nocturna-en-puerto-vallarta': 'puerto-vallarta-nightlife',
    'san-valentin-en-puerto-vallarta': 'valentines-day-in-puerto-vallarta',
    'semana-santa-en-puerto-vallarta': 'easter-week-in-puerto-vallarta',
    'vallarta-pride': 'vallarta-pride',
    'restaurant-week-puerto-vallarta': 'puerto-vallarta-restaurant-week',
  },
  rutas: {
    'puerto-vallarta-en-3-dias': 'puerto-vallarta-in-3-days',
    'playas-escondidas': 'hidden-beaches',
    'pueblos-magicos-de-la-sierra': 'sierra-magic-towns',
    'ruta-del-taco': 'taco-trail',
  },
  planea: {
    'como-llegar': 'how-to-get-to-puerto-vallarta',
    'cuando-ir': 'best-time-to-visit-puerto-vallarta',
    traslados: 'airport-transfers',
    moverse: 'getting-around',
    consejos: 'travel-tips',
    'supermercados-farmacias-y-emergencias': 'groceries-pharmacies-and-emergencies',
  },
};

export const CATEGORY_SLUGS_EN: Record<string, string> = {
  hoteles: 'hotels',
  restaurantes: 'restaurants',
  bares: 'bars-and-nightlife',
  tours: 'tours-and-activities',
  yates: 'yachts-and-boats',
  playas: 'beaches',
  spas: 'spas-and-wellness',
  compras: 'shopping',
  'renta-de-autos': 'car-rentals',
};
