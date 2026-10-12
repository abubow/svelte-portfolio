import { error } from '@sveltejs/kit';
import { contactEmail } from '#lib/contact.js';
import { client } from '#lib/graphQl.js';
import { authorsQuery } from '#lib/graphQlQueries.js';
import { renderMarkdown } from '#lib/server/markdown.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	const { authors } = await client.request(authorsQuery);

	if (!authors.length) error(404, 'Author not found.');

	const { bio, ...author } = authors[0];
	// Older author records still contain the sample email link.
	const bioHtml = renderMarkdown(
		bio?.replaceAll('mailto:youremail@example.com', `mailto:${contactEmail}`)
	);
	return { author, bioHtml };
}
