import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import moonrise from 'moonrise-docs';

export default defineConfig({
  site: 'https://bpstr.github.io',
  base: '/moonrise',
  integrations: [
    starlight({
      title: 'Moonrise',
      description: 'Section-aware, versioned documentation for Astro.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/bpstr/moonrise' },
      ],
      plugins: [
        moonrise({
          versions: [
            { label: '2.x', slug: 'v2' },
            { label: '1.x', slug: 'v1' },
          ],
          sections: [
            { label: 'Guide', slug: 'guide' },
            { label: 'Reference', slug: 'reference' },
          ],
        }),
      ],
    }),
  ],
});
