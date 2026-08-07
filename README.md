# Moonrise

Moonrise is a documentation framework for Astro built on top of Starlight. It keeps Starlight's accessibility, Markdown/MDX content model, search, and component ecosystem, then adds two features for larger documentation portals:

- **Top-level documentation sections** such as Guide, Reference, API, Examples, or Concepts.
- **First-class versioned documentation** with the version in the URL and same-page version switching.

The project intentionally uses Starlight's public plugin and component override APIs instead of maintaining a hard fork. This keeps Moonrise compatible with upstream Starlight improvements.

## Configuration

Moonrise is configured as a normal Starlight plugin:

```js
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import moonrise from 'moonrise-docs';

export default defineConfig({
  site: 'https://example.com',
  base: '/docs',
  integrations: [
    starlight({
      title: 'My Product',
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
```

Content follows the version/section structure:

```text
src/content/docs/
├── v2/
│   ├── guide/
│   └── reference/
└── v1/
    ├── guide/
    └── reference/
```

Moonrise automatically builds a Starlight sidebar tree for every version and section. The header exposes the sections as top navigation. The sidebar then renders only the active section. The version selector replaces only the version segment, so `/v2/guide/getting-started/` switches to `/v1/guide/getting-started/`.

## Custom content directories

A section can override the default `{version}/{section}` directory template:

```js
moonrise({
  versions: [{ label: 'Latest', slug: 'latest' }],
  sections: [
    {
      label: 'API',
      slug: 'api',
      directory: '{version}/generated-api',
    },
  ],
});
```

Supported placeholders are `{version}` and `{section}`.

## GitHub Pages and subdirectories

The example site in this repository is configured for:

```text
https://bpstr.github.io/moonrise/
```

All custom navigation derives the base path from Astro's `BASE_URL`; Moonrise does not hard-code root-relative `/assets` or documentation URLs. The included GitHub Actions workflow deploys `docs/dist` through GitHub Pages.

## Development

```bash
npm install
npm run dev
npm run build
```

## License

MIT. See [NOTICE.md](./NOTICE.md) for upstream notices.
