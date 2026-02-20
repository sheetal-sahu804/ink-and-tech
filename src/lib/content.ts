import { getCollection } from 'astro:content';

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}

export async function getSortedEditions() {
  const editions = await getCollection('editions');
  return editions.sort((a, b) => a.data.order - b.data.order);
}

export async function getSortedBooks() {
  const books = await getCollection('books');
  return books.sort((a, b) => b.data.releaseDate.getTime() - a.data.releaseDate.getTime());
}
