export function escapeXml(text) {
	return (text ?? '')
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

export function xmlResponse(body, type = 'application/xml') {
	return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}`, {
		headers: {
			'Cache-Control': 'max-age=0, s-maxage=3600',
			'Content-Type': `${type}; charset=utf-8`
		}
	});
}
