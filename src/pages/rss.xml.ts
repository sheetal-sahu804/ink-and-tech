import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../lib/content';

export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts();

  return rss({
    title: 'Ink & Tech Journal',
    description: 'Essays and notes from Ink & Tech',
    site: context.site ?? 'https://inkandtech.example.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishDate,
      link: `/blog/${post.slug}/`
    })),
    customData: '<language>en-us</language>'
  });
};
