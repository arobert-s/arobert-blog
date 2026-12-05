# arobert-blog

Sitio personal de Álvaro Robert: un agregador de proyectos de ingeniería (Taller), humanidades (Témenos) y lo que se cruza entre ambos (La Síntesis, música, sistemas de agentes). Hecho con [Astro](https://astro.build).

## Estructura

- `src/data/site.ts`: todo el contenido y los enlaces (editar aquí)
- `src/pages/`: `index`, `cv`, `privacidad`
- `src/components/`, `src/layouts/`, `src/styles/global.css`
- `.github/workflows/deploy.yml`: build y deploy a GitHub Pages en cada push a `main`

## Local

```
npm install
npm run dev
```

## Publicación

Settings → Pages → Source: **GitHub Actions**. 

## Pendientes

- Enlaces reales en src/data/site.ts: lo pendiente ('#' o [corchetes]) no se muestra
- Poner indexable = true en src/data/site.ts y borrar public/robots.txt al publicar
- Contenido de los proyectos de Taller y de "Donde se tocan"
- Página `/cv`

## Cuaderno

Notas en `src/content/cuaderno/*.md` (copiar `_plantilla.md`, quitar el guion bajo y poner `borrador: false`). Se publican en `/cuaderno`.
