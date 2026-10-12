import { client } from '#lib/graphQl.js';
import { siteOrigin } from '#lib/server/links.js';
import { escapeXml, xmlResponse } from '#lib/server/xml.js';

export async function GET() {
	const { projectMetadatas, posts, projects } = await client.request(`
		query Sitemap {
			projectMetadatas(first: 1) { siteUrl }
			posts { slug }
			projects { slug }
		}
	`);
	const origin = siteOrigin(projectMetadatas[0]);
	const paths = [
		'/',
		'/projects',
		'/posts',
		'/about',
		'/contact',
		...posts.map(({ slug }) => `/posts/${encodeURIComponent(slug)}`),
		...projects.map(({ slug }) => `/projects/${encodeURIComponent(slug)}`)
	];

	return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
		${paths.map((path) => `<url><loc>${escapeXml(origin + path)}</loc></url>`).join('\n')}
	</urlset>`);
}
