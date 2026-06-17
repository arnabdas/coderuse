// markdoc config file

import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  nodes: {
    link: {
      // render links using the custom astro component
      render: component('./src/components/MarkdocLink.astro'),
      attributes: {
        href: { type: String },
        title: { type: String },
      },
    },
  },
});
