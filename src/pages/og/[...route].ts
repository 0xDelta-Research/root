import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';

// Gera uma imagem OpenGraph (1200x630) por relatório, no build.
// A imagem fica em /og/<id-do-post>.png e é referenciada no <head> do post.
// /og/team/<id-do-membro>.png é o card do perfil de cada operador (/team/<id>/).
// /og/site.png é o card padrão das demais páginas (BaseLayout).
const entries = await getCollection('blog');
const pages: Record<string, any> = Object.fromEntries(entries.map((e) => [e.id, e.data]));
for (const m of await getCollection('team')) pages[`team/${m.id}`] = { member: true, ...m.data };
pages.site = {
  site: true,
  title: '0xDelta Research',
  description: 'Offensive & defensive security research',
};

export const { getStaticPaths, GET } = await OGImageRoute({
  param: 'route',
  pages,
  getImageOptions: (_path, page: any) => {
    const isRed = page.team === 'Red Team';
    const isPurple = page.team === 'Purple Team';
    // Card do site: barra neutra.
    const accent: [number, number, number] = page.site
      ? [64, 64, 64]
      : isRed ? [239, 68, 68] : isPurple ? [168, 85, 247] : [59, 130, 246];
    const description = page.site
      ? page.description
      : page.member
        ? `${page.role}   ·   ${page.team}\n${page.skills.slice(0, 3).join('   ·   ')}`
        : [page.risk, page.team, page.category].filter(Boolean).join('   ·   ') + `\n@${page.author}`;

    return {
      title: page.member ? page.name : page.title,
      description,
      // Fundo com grid + tag do time (Blue/Red/Purple) no canto; card do site: preto liso.
      ...(page.site
        ? { bgGradient: [[5, 5, 5]] }
        : { bgImage: { path: `./src/assets/og/bg-${isRed ? 'red' : isPurple ? 'purple' : 'blue'}.png`, fit: 'cover' } }),
      // Faixa de marca (logo real + "0xDelta Research"), maior.
      logo: { path: './src/assets/og/brand.png', size: [600] },
      // Barra lateral (bem visível) na cor do time.
      border: { color: accent, width: 24, side: 'inline-start' },
      padding: 70,
      font: {
        title: { color: [237, 237, 237], size: 60, lineHeight: 1.15 },
        description: { color: [163, 163, 163], size: 29, lineHeight: 1.4 },
      },
    };
  },
});
