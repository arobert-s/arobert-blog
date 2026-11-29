// Todo el contenido editable del sitio vive aquí. '#' = enlace pendiente.
export const links = {
  email: '#',
  github: '#',
  linkedin: '#',
  instagram: '#',
  x: '#',
  youtube: '#',
  substack: '#',
  sourceLibrary: '#',
  podcast: '#',
  notasLibros: '#',
};

export const taller = {
  intro: 'El oficio de las manos: ingeniería, agentes y automatizaciones que trabajan mientras uno piensa.',
  items: [
    { title: 'AI Engineering', text: '[Una línea: agentes con IA y desarrollo web que quieras destacar.]', href: '#' },
    { title: 'Automation', text: '[Una línea sobre un flujo que ahorra horas a alguien real.]', href: '#' },
    { title: 'EdTech', text: '[Una línea sobre tu trabajo en tecnología educativa.]', href: '#' },
  ],
};

export const temenos = {
  intro: 'Lo que leo, investigo y enseño: humanidades, religiones y filosofía.',
  items: ['Antigüedad clásica', 'Tradiciones antiguas', 'Religiones comparadas', 'Sabiduría perenne'],
};

export const cruces = [
  {
    title: 'La Síntesis',
    text: 'Podcast de pensamiento crítico. Herramientas para usar la inteligencia artificial con criterio, desde la ética que propone la tradición.',
    cta: 'Escuchar el podcast →',
    href: links.podcast,
  },
  {
    title: '[Sistema de agentes y las doce casas]',
    text: '[Una línea: cómo una estructura antigua ordena un sistema de inteligencia artificial.]',
    cta: 'Leer el caso →',
    href: '#',
  },
  {
    title: '[Una lectura convertida en herramienta]',
    text: '[Una línea: un texto antiguo que terminó siendo código.]',
    cta: 'Ver el proyecto →',
    href: '#',
  },
  {
    title: 'Música',
    text: 'Ruido con intención. [Nombre del proyecto musical], rock y punk hechos en el taller, con un primer tema en camino.',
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
