import { error } from '@sveltejs/kit';
import { client } from '#lib/graphQl.js';
import { projectQuery } from '#lib/graphQlQueries.js';
import { webUrl } from '#lib/server/links.js';
import { renderMarkdown } from '#lib/server/markdown.js';
import { quantumProject } from '#lib/server/projects.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params }) {
	const project =
		quantumProject(params.slug) ??
		(await client.request(projectQuery, { slug: params.slug })).project;
	if (!project) error(404, 'Project not found.');

	const { description, demo, sourceCode, ...details } = project;
	return {
		project: {
			...details,
			metaDescription: project.metaDescription || description?.slice(0, 160),
			demo: webUrl(demo)?.href,
			sourceCode: webUrl(sourceCode)?.href
		},
		descriptionHtml: renderMarkdown(description)
	};
}
