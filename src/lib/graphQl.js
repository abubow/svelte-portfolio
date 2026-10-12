import { error } from '@sveltejs/kit';

const GRAPHQL_ENDPOINT =
	'https://ap-southeast-2.cdn.hygraph.com/content/clemjxi9l00d701ui9krw5as9/master';

export const client = {
	async request(query, variables) {
		const result = await fetch(GRAPHQL_ENDPOINT, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ query, variables }),
			signal: AbortSignal.timeout(10000)
		})
			.then((response) => (response.ok ? response.json() : null))
			.catch(() => null);

		// GraphQL can return a successful HTTP status alongside query errors.
		if (!result?.data || result.errors?.length) {
			error(502, 'Portfolio content is temporarily unavailable.');
		}

		return result.data;
	}
};
