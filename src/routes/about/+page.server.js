import { isHttpError } from '@sveltejs/kit';
import { client } from '#lib/graphQl.js';
import { authorsQuery } from '#lib/graphQlQueries.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	try {
		const { authors } = await client.request(authorsQuery);
		return { picture: authors[0]?.picture };
	} catch (error) {
		// The profile is still readable when the portrait is unavailable.
		if (!isHttpError(error, 502)) throw error;
		return { picture: null };
	}
}
