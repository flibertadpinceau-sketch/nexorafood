// Sección "Esta semana": noticias y datos del mundo de la alimentación.
// Se actualiza cada viernes. Cada edición nueva va AL PRINCIPIO de la lista.
// Reglas: resumir con palabras propias (nunca copiar), una fuente verificable por noticia.

import type { Lang } from './articulos';

type T3 = Record<Lang, string>;

export interface Noticia {
  region: T3;
  categoria: T3;
  titulo: T3;
  resumen: T3;
  fuente: string;
  url: string;
}

export interface Edicion {
  fecha: string; // AAAA-MM-DD (día de publicación)
  noticias: Noticia[];
}

export const ediciones: Edicion[] = [
  {
    fecha: '2026-11-30',
    noticias: [
      {
        region: { es: 'Mundo', en: 'World', fr: 'Monde' },
        categoria: { es: 'Precios', en: 'Prices', fr: 'Prix' },
        titulo: {
          es: 'El azúcar sube por cuarto mes seguido mientras los cereales bajan',
          en: 'Sugar rises for a fourth month in a row while cereals fall',
          fr: 'Le sucre augmente pour un quatrième mois consécutif, les céréales reculent',
        },
        resumen: {
          es: 'El índice de precios de los alimentos de la FAO bajó 1,2 % en octubre, hasta 133,9 puntos. Cereales, lácteos y carne se abarataron, pero el índice del azúcar subió 6,6 % y llegó a su nivel más alto desde noviembre de 2024.',
          en: 'The FAO Food Price Index fell 1.2% in October to 133.9 points. Cereals, dairy and meat got cheaper, but the sugar index rose 6.6% to its highest level since November 2024.',
          fr: 'L’indice FAO des prix des produits alimentaires a reculé de 1,2 % en octobre, à 133,9 points. Céréales, produits laitiers et viande ont baissé, mais l’indice du sucre a grimpé de 6,6 %, à son plus haut niveau depuis novembre 2024.',
        },
        fuente: 'FAO',
        url: 'https://www.fao.org/worldfoodsituation/FoodPricesIndex',
      },
      {
        region: { es: 'Mundo · África', en: 'World · Africa', fr: 'Monde · Afrique' },
        categoria: { es: 'Seguridad alimentaria', en: 'Food security', fr: 'Sécurité alimentaire' },
        titulo: {
          es: '41 países siguen necesitando ayuda alimentaria externa',
          en: '41 countries still need external food assistance',
          fr: '41 pays ont encore besoin d’aide alimentaire extérieure',
        },
        resumen: {
          es: 'Según el informe de noviembre de la FAO sobre perspectivas de cosechas, 41 países y territorios requieren ayuda externa para alimentarse; 31 de ellos están en África.',
          en: 'According to FAO’s November crop prospects report, 41 countries and territories require external help to feed their populations; 31 of them are in Africa.',
          fr: 'Selon le rapport de novembre de la FAO sur les perspectives de récolte, 41 pays et territoires ont besoin d’une aide extérieure pour se nourrir, dont 31 en Afrique.',
        },
        fuente: 'Bizcommunity (informe FAO)',
        url: 'https://www.bizcommunity.com/article/global-food-prices-fall-in-october-as-sugar-rises-for-fourth-month-639621a',
      },
      {
        region: { es: 'Vietnam · Centroamérica', en: 'Vietnam · Central America', fr: 'Vietnam · Amérique centrale' },
        categoria: { es: 'Mercados', en: 'Markets', fr: 'Marchés' },
        titulo: {
          es: 'Café y cacao: dos mercados que se mueven en sentidos opuestos',
          en: 'Coffee and cocoa: two markets moving in opposite directions',
          fr: 'Café et cacao : deux marchés qui évoluent en sens inverse',
        },
        resumen: {
          es: 'El café robusta repuntó tras tocar su nivel más bajo en dos años y medio, justo cuando arranca la cosecha en Vietnam. El cacao, en cambio, cayó a su mínimo del mes por la demanda débil. Para la temporada 2026/27 se prevé que la producción de café de Centroamérica y México baje alrededor de 9 %.',
          en: 'Robusta coffee bounced after hitting a two-and-a-half-year low, just as Vietnam’s harvest began. Cocoa, on the other hand, fell to a one-month low on weak demand. Coffee output in Central America and Mexico is expected to drop about 9% in the 2026/27 season.',
          fr: 'Le café robusta a rebondi après avoir touché son plus bas niveau en deux ans et demi, au moment où commence la récolte au Vietnam. Le cacao, lui, est tombé à son plus bas du mois en raison d’une demande faible. La production de café d’Amérique centrale et du Mexique devrait baisser d’environ 9 % en 2026-2027.',
        },
        fuente: 'Finimize (Reuters)',
        url: 'https://finimize.com/content/coffee-steadies-as-vietnams-harvest-comes-into-view',
      },
      {
        region: { es: 'Estados Unidos', en: 'United States', fr: 'États-Unis' },
        categoria: { es: 'Innovación', en: 'Innovation', fr: 'Innovation' },
        titulo: {
          es: 'El pollo cultivado llega a más restaurantes de California',
          en: 'Cultivated chicken reaches more restaurants in California',
          fr: 'Le poulet cultivé arrive dans plus de restaurants en Californie',
        },
        resumen: {
          es: 'UPSIDE Foods amplió la venta de su pollo cultivado en restaurantes de California, con un precio comparable al del pollo orgánico premium. La empresa asegura que ya puede producir más de 450 toneladas al año.',
          en: 'UPSIDE Foods expanded sales of its cultivated chicken to restaurants in California, at a price comparable to premium organic chicken. The company says it can now produce more than 450 tonnes a year.',
          fr: 'UPSIDE Foods a étendu la vente de son poulet cultivé aux restaurants de Californie, à un prix comparable à celui du poulet biologique haut de gamme. L’entreprise affirme pouvoir produire plus de 450 tonnes par an.',
        },
        fuente: 'New Food Magazine',
        url: 'https://www.newfoodmagazine.com/news/the-week-in-food-innovation-14-20-november-2026/2137047.article',
      },
      {
        region: { es: 'Estados Unidos', en: 'United States', fr: 'États-Unis' },
        categoria: { es: 'Regulación', en: 'Regulation', fr: 'Réglementation' },
        titulo: {
          es: 'Colorantes: menos solventes y un rojo hecho de rábano',
          en: 'Food colours: fewer solvents and a red made from radish',
          fr: 'Colorants : moins de solvants et un rouge à base de radis',
        },
        resumen: {
          es: 'La FDA revocó la autorización de tres solventes usados para fabricar colorantes naturales. Al mismo tiempo, la empresa Oterra lanzó una alternativa al colorante Rojo 40 elaborada a partir de rábano.',
          en: 'The FDA revoked the authorization of three solvents used to make natural colours. Meanwhile, the company Oterra launched a radish-based alternative to the Red 40 dye.',
          fr: 'La FDA a révoqué l’autorisation de trois solvants utilisés pour fabriquer des colorants naturels. Parallèlement, l’entreprise Oterra a lancé une solution de rechange au colorant Rouge 40 à base de radis.',
        },
        fuente: 'Flavorist',
        url: 'https://www.flavorist.com/north-america-food-flavor-industry-news-november-1-15-2026/',
      },
      {
        region: { es: 'Reino Unido', en: 'United Kingdom', fr: 'Royaume-Uni' },
        categoria: { es: 'Industria', en: 'Industry', fr: 'Industrie' },
        titulo: {
          es: 'Del suero de leche a la proteína premium: Arla invierte 95 millones de euros',
          en: 'From whey to premium protein: Arla invests €95 million',
          fr: 'Du lactosérum à la protéine haut de gamme : Arla investit 95 millions d’euros',
        },
        resumen: {
          es: 'Arla Foods Ingredients ampliará su planta de Gales para convertir corrientes lácteas de bajo valor en proteína de suero aislada, usada en bebidas proteicas. La obra estaría lista en 2029.',
          en: 'Arla Foods Ingredients will expand its plant in Wales to turn low-value dairy streams into whey protein isolate, used in protein drinks. The project is expected to be completed in 2029.',
          fr: 'Arla Foods Ingredients agrandira son usine au pays de Galles pour transformer des flux laitiers de faible valeur en isolat de protéines de lactosérum, utilisé dans les boissons protéinées. Les travaux devraient se terminer en 2029.',
        },
        fuente: 'New Food Magazine',
        url: 'https://www.newfoodmagazine.com/news/the-week-in-food-innovation-21-27-november-2026/2137128.article',
      },
      {
        region: { es: 'Reino Unido', en: 'United Kingdom', fr: 'Royaume-Uni' },
        categoria: { es: 'Dato curioso', en: 'Fun fact', fr: 'Le saviez-vous ?' },
        titulo: {
          es: 'Un pan de supermercado con solo tres ingredientes',
          en: 'A supermarket bread with only three ingredients',
          fr: 'Un pain de supermarché avec seulement trois ingrédients',
        },
        resumen: {
          es: 'La marca británica Hovis lanzó una línea de pan de masa madre con solo tres ingredientes. Es parte de una tendencia creciente: grandes fabricantes que acortan sus listas de ingredientes.',
          en: 'British brand Hovis launched a sourdough line made with just three ingredients. It is part of a growing trend of big manufacturers shortening their ingredient lists.',
          fr: 'La marque britannique Hovis a lancé une gamme de pain au levain composée de seulement trois ingrédients. Elle s’inscrit dans une tendance croissante : les grands fabricants raccourcissent leurs listes d’ingrédients.',
        },
        fuente: 'New Food Magazine',
        url: 'https://www.newfoodmagazine.com/news/the-week-in-food-innovation-7-13-november-2026/2136987.article',
      },
    ],
  },
];
