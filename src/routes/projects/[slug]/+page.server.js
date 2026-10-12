import { error } from '@sveltejs/kit';
import { client } from '#lib/graphQl.js';
import { projectQuery } from '#lib/graphQlQueries.js';
import { webUrl } from '#lib/server/links.js';
import { renderMarkdown } from '#lib/server/markdown.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params }) {
	const { project } = await client.request(projectQuery, { slug: params.slug });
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
