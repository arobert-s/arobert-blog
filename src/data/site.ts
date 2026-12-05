// Todo el contenido editable del sitio vive aquí.
// '#' o texto entre [corchetes] = pendiente: no se muestra en el sitio.
// Cambiar a true cuando el sitio esté completo para que lo indexen los buscadores.
export const indexable = false;

export const pendiente = (v: string) => v === '#' || v.includes('[');
export const links = {
  email: 'mailto:hola@arobert.dev',
  github: 'https://github.com/arobert-s',
  linkedin: '#',
  instagram: '#',
  x: '#',
  youtube: '#',
  substack: 'https://tallertemenos.substack.com/',
  sourceLibrary: '#',
  podcast: '#',
  notasLibros: '/cuaderno',
};

export const taller = {
  intro: 'Ingeniería, agentes y automatizaciones con IA.',
  items: [
    { title: 'AI Engineering', text: 'Andi: agente de onboarding con RAG en n8n, pgvector en Supabase y modelos locales con Ollama.', href: 'https://github.com/arobert-s/agente-rag-onboarding' },
    { title: 'Automation', text: '[Una línea sobre un flujo que ahorra horas a alguien real.]', href: '#' },
    { title: 'EdTech', text: 'Cuaderno público: apuntes de lectura de libros técnicos.', href: '/cuaderno' },
  ],
};

export const temenos = {
  intro: 'Lo que leo, investigo y enseño: humanidades, religiones y filosofía.',
  items: ['Antigüedad clásica', 'Tradiciones antiguas', 'Religiones comparadas', 'Sabiduría perenne'],
};

export const cruces = [
  {
    title: 'La Síntesis',
    text: 'Podcast de pensamiento crítico sobre IA: herramientas para usarla con criterio, desde la ética de la tradición.',
    cta: 'Escuchar el podcast →',
    href: links.podcast,
  },
  {
    title: '[Sistema de agentes y las doce casas]',
    text: '[Una línea: cómo las doce casas astrológicas organizan un sistema de agentes.]',
    cta: 'Leer el caso →',
    href: '#',
  },
  {
    title: '[Una lectura convertida en herramienta]',
    text: '[Una línea: una lectura que terminó siendo una herramienta.]',
    cta: 'Ver el proyecto →',
    href: '#',
  },
  {
    title: 'Música',
    text: 'Rock y punk. [Nombre del proyecto musical], con un primer tema en camino.',
    cta: 'Escuchar →',
    href: '#',
  },
];

export const redes = [
  ['Correo', links.email],
  ['GitHub', links.github],
  ['LinkedIn', links.linkedin],
  ['Instagram', links.instagram],
  ['X', links.x],
  ['YouTube', links.youtube],
  ['Taller Témenos', links.substack],
  ['La Síntesis', links.podcast],
] as const;
