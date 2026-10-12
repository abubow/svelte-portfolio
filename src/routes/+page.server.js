import { client } from '#lib/graphQl.js';
import { projectsBasicQuery, postsBasicQuery } from '#lib/graphQlQueries.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	const [{ projects }, { posts }] = await Promise.all([
		client.request(projectsBasicQuery),
		client.request(postsBasicQuery)
	]);

	return {
		projects,
		posts
	};
}
