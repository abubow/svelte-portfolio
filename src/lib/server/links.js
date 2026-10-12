// Only permit external web links from CMS fields used as URLs.
export function webUrl(value) {
	const url = URL.parse(value);
	return url && ['http:', 'https:'].includes(url.protocol) ? url : null;
}

export function siteOrigin(metadata) {
	return webUrl(metadata?.siteUrl)?.origin ?? 'https://abuzar.live';
}
