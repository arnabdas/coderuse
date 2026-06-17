// rss feed generator page

import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site';

export async function GET(context) {
  // retrieve all published posts (not drafts)
  const posts = await getCollection('posts', ({ data }) => {
    return data.draft !== true;
  });

  // sort posts by publication date in descending order
  posts.sort((a, b) => new Date(b.data.date || '').valueOf() - new Date(a.data.date || '').valueOf());

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: siteConfig.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date ? new Date(post.data.date) : new Date(),
      description: post.data.summary || '',
      link: `/${post.id}/`,
    })),
  });
}
