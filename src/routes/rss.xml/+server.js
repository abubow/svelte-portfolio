import { client } from '#lib/graphQl.js';
import { siteOrigin } from '#lib/server/links.js';
import { escapeXml, xmlResponse } from '#lib/server/xml.js';

export async function GET() {
	const { projectMetadatas, posts } = await client.request(`
		query Feed {
			projectMetadatas(first: 1) { siteUrl description }
			posts(orderBy: date_DESC) { title slug date metaDescription }
		}
	`);
	const metadata = projectMetadatas[0];
	const origin = siteOrigin(metadata);
	const items = posts.map((post) => {
		const link = escapeXml(`${origin}/posts/${encodeURIComponent(post.slug)}`);
		return `<item>
			<title>${escapeXml(post.title)}</title>
			<link>${link}</link>
			<guid>${link}</guid>
			<description>${escapeXml(post.metaDescription)}</description>
			${post.date ? `<pubDate>${new Date(post.date).toUTCString()}</pubDate>` : ''}
		</item>`;
	});

	return xmlResponse(
		`<rss version="2.0">
			<channel>
				<title>Blog | Abuzar Sherazi</title>
				<link>${escapeXml(origin)}/posts</link>
				<description>${escapeXml(metadata?.description || 'Articles by Abuzar Sherazi')}</description>
				${items.join('\n')}
			</channel>
		</rss>`,
		'application/rss+xml'
	);
}
