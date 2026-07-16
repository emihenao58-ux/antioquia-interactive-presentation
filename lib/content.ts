/**
 * ANTIOQUIA — Content blueprint.
 * All textual content lives here, separated from presentation components.
 * Text is intentionally minimal: it supports the presenters, never replaces them.
 */

export const CHAPTERS = [
  { id: 1, label: 'Capítulo I', title: 'Bienvenidos a Antioquia' },
  { id: 2, label: 'Capítulo II', title: 'Una tierra llena de vida' },
  { id: 3, label: 'Capítulo III', title: 'La identidad paisa' },
  { id: 4, label: 'Capítulo IV', title: 'Antioquia y Colombia' },
] as const

export type ChapterId = (typeof CHAPTERS)[number]['id']

export const IMAGES = {
  hero: '/images/hero-mountains.png',
  guatape: '/images/guatape.png',
  medellin: '/images/medellin-skyline.png',
  coffeeLandscape: '/images/coffee-landscape.png',
  silleteros: '/images/silleteros.png',
  bandejaPaisa: '/images/bandeja-paisa.png',
  colonialTown: '/images/colonial-town.png',
  natureRiver: '/images/nature-river.png',
  coffeeCup: '/images/coffee-cup.png',
  music: '/images/music.png',
  economyNight: '/images/economy-night.png',
  closing: '/images/closing-sunrise.png',
  culturePeople: '/images/culture-people.png',
  history: '/images/history-independence.png',
  artPlaza: '/images/botero-plaza.png',
  subregions: '/images/subregions-aerial.png',
} as const

export const FACTS = [
  { label: 'Capital', value: 'Medellín' },
  { label: 'Población', value: '6,9 M', hint: 'habitantes' },
  { label: 'Área', value: '63.612', hint: 'km²' },
  { label: 'Subregiones', value: '9', hint: 'regiones' },
]

export const SUBREGIONS = [
  'Valle de Aburrá',
  'Oriente',
  'Occidente',
  'Suroeste',
  'Norte',
  'Nordeste',
  'Bajo Cauca',
  'Magdalena Medio',
  'Urabá',
]

export const DISHES = [
  {
    name: 'Bandeja Paisa',
    note: 'El plato insignia de la región',
    image: IMAGES.bandejaPaisa,
  },
  {
    name: 'Arepa',
    note: 'Presente en cada mesa antioqueña',
    image: IMAGES.coffeeLandscape,
  },
  {
    name: 'Mondongo',
    note: 'Tradición y sabor de hogar',
    image: IMAGES.colonialTown,
  },
]

export const ECONOMY = [
  { label: 'Agricultura', detail: 'Café y banano' },
  { label: 'Industria', detail: 'Textil y manufactura' },
  { label: 'Comercio', detail: 'Motor del país' },
  { label: 'Innovación', detail: 'Medellín, ciudad innovadora' },
]

export const COMPANIES = ['EPM', 'Bancolombia', 'Grupo Éxito']

export const PERSONALITIES = [
  {
    name: 'Fernando Botero',
    role: 'Maestro del arte',
    note: 'Sus figuras voluminosas recorren el mundo',
  },
  {
    name: 'Juanes',
    role: 'Música que une',
    note: 'La voz de Colombia en el mundo',
  },
]
