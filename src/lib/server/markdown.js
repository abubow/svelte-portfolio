import { Marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

// Older posts use a mixture of Markdown headings and explicit named anchors.
const markdown = new Marked({
	renderer: {
		heading({ depth, text, tokens }) {
			const slug = text
				.toLowerCase()
				.replace(/[^\p{L}\p{N}\s-]/gu, '')
				.trim()
				.replace(/\s+/g, '-');
			return `<h${depth}><a name="${slug}"></a>${this.parser.parseInline(tokens)}</h${depth}>\n`;
		}
	}
});

export function renderMarkdown(source) {
	const html = markdown.parse(source ?? '', { async: false });
	const anchors = new Set();
	return sanitizeHtml(html, {
		allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img'],
		allowedAttributes: {
			a: ['href', 'title', 'id'],
			img: ['src', 'alt', 'title', 'width', 'height']
		},
		allowedClasses: { code: ['language-*'] },
		allowedSchemes: ['http', 'https', 'mailto'],
		allowProtocolRelative: false,
		transformTags: {
			// Keep content anchors separate from IDs in the surrounding application.
			a(tagName, attribs) {
				const id = attribs.name || attribs.id;
				if (id && !anchors.has(id)) {
					attribs.id = `content-${id}`;
					anchors.add(id);
				} else {
					delete attribs.id;
				}
				if (attribs.href?.startsWith('#')) attribs.href = `#content-${attribs.href.slice(1)}`;
				return { tagName, attribs };
			}
		}
	});
}
