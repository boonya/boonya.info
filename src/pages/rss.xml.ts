import {getCollection} from 'astro:content';
import rss from '@astrojs/rss';
import type {APIRoute} from 'astro';
import config from '@/site.config';

export const GET: APIRoute = async ({site}) => {
  const posts = (await getCollection('articles', ({data}) => !data.draft)).sort(
    (a, b) => b.data.createdAt.valueOf() - a.data.createdAt.valueOf(),
  );

  return rss({
    title: config.title,
    description: config.description,
    site: site ?? config.site,
    customData: '<language>uk</language>',
    items: posts.map(({data}) => ({
      title: data.title,
      description: data.description,
      pubDate: data.createdAt,
      link: `/${data.permalink}`,
      categories: data.keywords,
    })),
  });
};
