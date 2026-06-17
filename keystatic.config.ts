// keystatic.config.ts
import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  // use local storage in dev, github in prod
  storage: {
    kind: 'local',
    // when deploying to cloudflare, change this to:
    // kind: 'github',
    // repo: 'your-github-username/your-repo-name'
  },
  ui: {
    brand: { name: 'my static blog' },
  },
  collections: {
    posts: collection({
      label: 'posts',
      slugField: 'title',
      path: 'src/content/posts/**',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'title' } }),
        summary: fields.text({ label: 'summary', multiline: true }),
        categories: fields.array(
          fields.text({ label: 'category' }),
          { label: 'categories', itemLabel: props => props.value }
        ),
        keywords: fields.array(
          fields.text({ label: 'keyword' }),
          { label: 'keywords', itemLabel: props => props.value }
        ),
        image: fields.image({
          label: 'featured image',
          directory: 'public/images/posts',
          publicPath: '/images/posts',
        }),
        date: fields.date({ label: 'date published' }),
        draft: fields.checkbox({ label: 'draft', defaultValue: false }),
        content: fields.markdoc({ label: 'content' }),
      },
    }),
  },
  singletons: {
    landing: singleton({
      label: 'landing page',
      path: 'src/content/landing/index',
      format: { contentField: 'content' },
      schema: {
        headline: fields.text({ label: 'headline' }),
        subheadline: fields.text({ label: 'subheadline' }),
        content: fields.markdoc({ label: 'content' }),
      },
    }),
  },
});
