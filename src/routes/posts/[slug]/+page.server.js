import { error } from '@sveltejs/kit';
import { client } from '#lib/graphQl.js';
import { postQuery } from '#lib/graphQlQueries.js';
import { renderMarkdown } from '#lib/server/markdown.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params }) {
	const { post, posts } = await client.request(postQuery, { slug: params.slug });
	if (!post) error(404, 'Post not found.');

	const { content, ...details } = post;
	// Prefer matching tags and keep newest-first order for posts with the same score.
	const matches = (item) => item.tags?.filter((tag) => post.tags?.includes(tag)).length ?? 0;
	const relatedPosts = posts
		.filter((item) => item.slug !== post.slug)
		.sort((a, b) => matches(b) - matches(a))
		.slice(0, 3);

	return { post: details, contentHtml: renderMarkdown(content), relatedPosts };
}
