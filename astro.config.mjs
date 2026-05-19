// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Caddi Pinpoints — only inject the embed script in non-production builds.
const showPinpoints =
  process.env.NODE_ENV !== 'production' &&
  !!process.env.PUBLIC_CADDI_PROJECT &&
  !!process.env.PUBLIC_CADDI_WORKSPACE;

const pinpointsHead = showPinpoints
  ? [
      {
        tag: /** @type {const} */ ('script'),
        attrs: {
          src: 'https://caddi.build/embed/pinpoints.js',
          'data-project': process.env.PUBLIC_CADDI_PROJECT,
          'data-workspace': process.env.PUBLIC_CADDI_WORKSPACE,
          defer: true,
        },
      },
    ]
  : [];

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: 'Acme Docs',
      head: pinpointsHead,
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
      sidebar: [
        {
          label: 'Guides',
          items: [{ label: 'Example Guide', slug: 'guides/example' }],
        },
        {
          label: 'Reference',
          items: [{ autogenerate: { directory: 'reference' } }],
        },
      ],
    }),
  ],
});
