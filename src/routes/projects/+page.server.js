import { client } from '#lib/graphQl.js';
import { projectsBasicQuery } from '#lib/graphQlQueries.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	const { projects } = await client.request(projectsBasicQuery);
	return {
		projects
	};
}
