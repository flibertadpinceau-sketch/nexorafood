// Bloque "Esta semana" del inicio: 3 o 4 datos del mundo de la alimentación.
// Se actualiza cada viernes. La edición nueva va AL PRINCIPIO de la lista (el inicio muestra solo la primera).
// Reglas: escribir con palabras propias (nunca copiar), una fuente verificable por dato, sin rayas largas.
// Íconos disponibles: chart, globe, flask, wheat, leaf, drop, coin, ship, fish, cup, shield.

import type { Lang } from './articulos';

type T3 = Record<Lang, string>;

export interface Dato {
  icono: string;
  cifra: T3;   // el número grande, p. ej. "+6,6 %" / "+6.6%"
  titulo: T3;  // 2 a 4 palabras
  texto: T3;   // una o dos frases cortas
  fuente: string;
  url: string;
}

export interface Edicion {
  fecha: string; // AAAA-MM-DD
  datos: Dato[];
}

export const ediciones: Edicion[] = [
  {
    fecha: '2026-11-30',
    datos: [
      {
        icono: 'chart',
        cifra: { es: '+6,6 %', en: '+6.6%', fr: '+6,6 %' },
        titulo: { es: 'El azúcar, en alza', en: 'Sugar on the rise', fr: 'Le sucre en hausse' },
        texto: {
          es: 'Su precio mundial subió en un mes y ya está en su nivel más alto desde 2024.',
          en: 'Its world price rose in one month and is now at its highest level since 2024.',
          fr: 'Son prix mondial a grimpé en un mois et atteint son plus haut niveau depuis 2024.',
        },
        fuente: 'FAO',
        url: 'https://www.fao.org/worldfoodsituation/FoodPricesIndex',
      },
      {
        icono: 'globe',
        cifra: { es: '41 países', en: '41 countries', fr: '41 pays' },
        titulo: { es: 'Necesitan ayuda alimentaria', en: 'Need food assistance', fr: 'Ont besoin d’aide alimentaire' },
        texto: {
          es: '31 de ellos están en África, según el último informe de cosechas.',
          en: '31 of them are in Africa, according to the latest crop report.',
          fr: '31 d’entre eux sont en Afrique, selon le dernier rapport sur les récoltes.',
        },
        fuente: 'FAO',
        url: 'https://www.bizcommunity.com/article/global-food-prices-fall-in-october-as-sugar-rises-for-fourth-month-639621a',
      },
      {
        icono: 'flask',
        cifra: { es: '450 t', en: '450 t', fr: '450 t' },
        titulo: { es: 'Pollo cultivado', en: 'Cultivated chicken', fr: 'Poulet cultivé' },
        texto: {
          es: 'Lo que una empresa de California dice poder producir al año, a precio de pollo orgánico.',
          en: 'What a California company says it can produce per year, at the price of organic chicken.',
          fr: 'Ce qu’une entreprise californienne dit pouvoir produire par an, au prix du poulet biologique.',
        },
        fuente: 'New Food Magazine',
        url: 'https://www.newfoodmagazine.com/news/the-week-in-food-innovation-14-20-november-2026/2137047.article',
      },
      {
        icono: 'wheat',
        cifra: { es: '3', en: '3', fr: '3' },
        titulo: { es: 'Ingredientes, nada más', en: 'Ingredients, that’s all', fr: 'Ingrédients, pas plus' },
        texto: {
          es: 'Un pan de supermercado británico apuesta por etiquetas cortas.',
          en: 'A British supermarket bread bets on short ingredient lists.',
          fr: 'Un pain de supermarché britannique mise sur les étiquettes courtes.',
        },
        fuente: 'New Food Magazine',
        url: 'https://www.newfoodmagazine.com/news/the-week-in-food-innovation-7-13-november-2026/2136987.article',
      },
    ],
  },
];
