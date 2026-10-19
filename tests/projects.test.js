import assert from 'node:assert/strict';
import test from 'node:test';
import { error } from '@sveltejs/kit';
import { client } from '#lib/graphQl.js';
import { load as home } from '../src/routes/+page.server.js';
import { load as detail } from '../src/routes/projects/[slug]/+page.server.js';
import { GET as sitemap } from '../src/routes/sitemap.xml/+server.js';

test('local projects lead the portfolio and take precedence over matching CMS slugs', async (t) => {
	const older = { slug: 'website' };
	const posts = [{ slug: 'article' }];
	t.mock.method(client, 'request', async () => ({
		projectMetadatas: [],
		posts,
		projects: [older, { slug: 'quantum-compiler' }]
	}));
	const data = await home();
	assert.deepEqual(data.posts, posts);
	assert.equal(data.projects.length, 4);
	assert.equal(data.projects[0].slug, 'quantum-compiler');
	assert.deepEqual(data.projects.at(-1), older);
	const xml = await (await sitemap()).text();
	for (const { slug } of data.projects) {
		assert.equal(xml.split(`/projects/${slug}</loc>`).length, 2);
	}
});

test('quantum project summaries and details remain available during a CMS outage', async (t) => {
	t.mock.method(client, 'request', async () => error(502, 'Offline'));
	const { projects, posts } = await home();
	assert.deepEqual(posts, []);
	assert.equal(projects.length, 3);
	for (const summary of projects) {
		assert.ok(summary.tags.includes('Quantum'));
		assert.ok(!('description' in summary));
		const { project, descriptionHtml } = await detail({ params: { slug: summary.slug } });
		assert.equal(project.name, summary.name);
		assert.match(descriptionHtml, /<p>/);
	}
});
