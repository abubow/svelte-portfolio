import { loadProjects } from '#lib/server/projects.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	return { projects: await loadProjects() };
}
