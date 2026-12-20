import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://crib.stimmie.dev',
  redirects: { '/wiki': '/guide/' },
  integrations: [
    starlight({
      title: 'The Crib',
      description: 'How to play on The Crib, a Java and Bedrock survival server.',
      logo: { src: './src/assets/crib.png', alt: '' },
      favicon: '/crib.png',
      social: [{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/qdZfGqeubN' }],
      customCss: ['./src/styles/guide.css'],
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/Empty.astro',
      },
      head: [
        { tag: 'link', attrs: { rel: 'stylesheet', href: '/tokens.css' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://crib.stimmie.dev/og.jpg' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://crib.stimmie.dev/og.jpg' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#181110' } },
      ],
      sidebar: [
        { label: 'Start', items: ['guide', 'guide/joining', 'guide/first-steps', 'guide/rules'] },
        { label: 'Playing', items: ['guide/travel', 'guide/claims', 'guide/money', 'guide/levels', 'guide/kits'] },
        { label: 'Community', items: ['guide/chat', 'guide/hangout', 'guide/ranks'] },
        { label: 'Reference', items: ['guide/commands', 'guide/help'] },
      ],
      disable404Route: true,
      lastUpdated: false,
      pagination: true,
    }),
  ],
});
