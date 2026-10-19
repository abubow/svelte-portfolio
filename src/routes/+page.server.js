import { isHttpError } from '@sveltejs/kit';
import { client } from '#lib/graphQl.js';
import { postsBasicQuery } from '#lib/graphQlQueries.js';
import { loadProjects } from '#lib/server/projects.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	const [projects, { posts }] = await Promise.all([
		loadProjects(),
		client.request(postsBasicQuery).catch((error) => {
			if (!isHttpError(error, 502)) throw error;
			return { posts: [] };
		})
	]);

	return { projects, posts };
}
