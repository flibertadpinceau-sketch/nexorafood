// Datos compartidos de los artículos de NexoraFood (los 3 idiomas).
// Al publicar un artículo nuevo, agrégalo aquí también.

export type Lang = 'es' | 'en' | 'fr';

interface Articulo {
  slug: string;
  fecha: string; // AAAA-MM-DD
  minutos: number;
  imagen: string;
  textos: Record<Lang, { titulo: string; categoria: string; descripcion: string }>;
}

export const articulos: Articulo[] = [
  {
    slug: 'ia-y-cultivos',
    fecha: '2026-06-18',
    minutos: 5,
    imagen: '/images/articulo-ia-cultivos.jpg',
    textos: {
      es: { titulo: 'La IA ya decide qué cultivos sobreviven una sequía. Ahora quiere decidir qué comes tú.', categoria: 'Tecnología', descripcion: 'Cómo la inteligencia artificial está transformando la agricultura y comenzando a influir en nuestras decisiones alimentarias.' },
      en: { titulo: 'AI Already Decides Which Crops Survive a Drought. Now It Wants to Decide What You Eat.', categoria: 'Technology', descripcion: 'How artificial intelligence is transforming agriculture and starting to influence our food choices.' },
      fr: { titulo: 'L’IA décide déjà quelles cultures survivent à une sécheresse. Maintenant, elle veut décider ce que vous mangez.', categoria: 'Technologie', descripcion: 'Comment l’intelligence artificielle transforme l’agriculture et commence à influencer nos choix alimentaires.' },
    },
  },
  {
    slug: 'sistema-alimentario',
    fecha: '2026-06-18',
    minutos: 5,
    imagen: '/images/articulo-sistema-alimentario.jpg',
    textos: {
      es: { titulo: '¿El sistema alimentario está diseñado para encarecer la comida saludable?', categoria: 'Economía', descripcion: 'Un análisis de las estructuras económicas que determinan el precio de los alimentos y su impacto en el acceso a una dieta saludable.' },
      en: { titulo: 'Is the Food System Designed to Make Healthy Food Expensive?', categoria: 'Economics', descripcion: 'An analysis of the economic structures that determine food prices and their impact on access to a healthy diet.' },
      fr: { titulo: 'Le système alimentaire est-il conçu pour rendre la nourriture saine plus chère ?', categoria: 'Économie', descripcion: 'Une analyse des structures économiques qui déterminent le prix des aliments et leur impact sur l’accès à une alimentation saine.' },
    },
  },
  {
    slug: 'cultura-y-comida',
    fecha: '2026-06-18',
    minutos: 6,
    imagen: '/images/articulo-cultura-comida.jpg',
    textos: {
      es: { titulo: 'Lo que comes dice más de tu cultura que tu idioma.', categoria: 'Cultura', descripcion: 'La alimentación como espejo de identidad cultural: por qué lo que está en tu plato revela más sobre tus raíces que las palabras que usas.' },
      en: { titulo: 'What You Eat Says More About Your Culture Than Your Language.', categoria: 'Culture', descripcion: "Food as a mirror of cultural identity: why what's on your plate reveals more about your roots than the words you use." },
      fr: { titulo: 'Ce que vous mangez en dit plus sur votre culture que votre langue.', categoria: 'Culture', descripcion: 'L’alimentation comme miroir de l’identité culturelle : pourquoi ce qu’il y a dans votre assiette révèle plus sur vos racines que les mots que vous employez.' },
    },
  },
];

const locales: Record<Lang, string> = { es: 'es-MX', en: 'en-CA', fr: 'fr-CA' };
const lectura: Record<Lang, (m: number) => string> = {
  es: (m) => `${m} min de lectura`,
  en: (m) => `${m} min read`,
  fr: (m) => `${m} min de lecture`,
};

export const prefijo = (lang: Lang) => (lang === 'es' ? '' : `/${lang}`);

export function fechaTexto(fecha: string, lang: Lang): string {
  const [y, m, d] = fecha.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(locales[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function metaTexto(slug: string, lang: Lang): string {
  const a = articulos.find((x) => x.slug === slug);
  if (!a) return '';
  return `${fechaTexto(a.fecha, lang)} · ${lectura[lang](a.minutos)}`;
}

export function relacionados(slug: string, cuantos = 2) {
  return articulos.filter((a) => a.slug !== slug).slice(0, cuantos);
}
