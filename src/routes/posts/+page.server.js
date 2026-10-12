import { client } from '#lib/graphQl.js';
import { postsBasicQuery } from '#lib/graphQlQueries.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	const { posts } = await client.request(postsBasicQuery);
	return {
		posts
	};
}
