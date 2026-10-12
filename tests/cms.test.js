import assert from 'node:assert/strict';
import test from 'node:test';
import { webUrl } from '#lib/server/links.js';
import { renderMarkdown } from '#lib/server/markdown.js';
import { escapeXml } from '#lib/server/xml.js';

test('CMS Markdown keeps formatting and safe links while removing executable content', () => {
	const html = renderMarkdown(`**Hello** [contact](/contact) [bad](javascript:void)

<script>unsafe()</script>
<img src="photo.jpg" onerror="unsafe()">
<iframe src="https://example.com"></iframe>`);

	assert.match(html, /<strong>Hello<\/strong>/);
	assert.match(html, /href="\/contact"/);
	assert.match(html, /src="photo.jpg"/);
	assert.doesNotMatch(html, /<script|unsafe|onerror|javascript:|<iframe/i);
});

test('article tables of contents link to unique, scoped heading and legacy anchor IDs', () => {
	const html = renderMarkdown(`[Intro](#intro) [Next](#next-section)

<a name="intro"></a>

## Intro

## Next Section`);

	for (const slug of ['intro', 'next-section']) {
		assert.ok(html.includes(`href="#content-${slug}"`));
		assert.equal(html.split(`id="content-${slug}"`).length, 2);
	}
});

test('project links must be absolute web URLs', () => {
	assert.equal(webUrl('https://example.com/demo')?.href, 'https://example.com/demo');
	for (const value of ['javascript:void', 'data:text/plain,test', '//example.com', null]) {
		assert.equal(webUrl(value), null);
	}
});

test('RSS and sitemap content escapes XML syntax', () => {
	assert.equal(escapeXml('A & B <C>'), 'A &amp; B &lt;C&gt;');
});
