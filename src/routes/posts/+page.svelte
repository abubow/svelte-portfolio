<script>
	import { resolve } from '$app/paths';
	import ArticleCard from '../../components/article-card.svelte';
	import FilterableGrid from '../../components/filterable-grid.svelte';

	/** @type {import('./$types').PageProps} */
	let { data } = $props();
</script>

<svelte:head>
	<title>Blog | Abuzar Sherazi</title>
	<link
		rel="alternate"
		type="application/rss+xml"
		title="Abuzar Sherazi’s Blog"
		href={resolve('/rss.xml')}
	/>
	<meta
		name="description"
		content="Read my latest articles about web development, programming tips, and technology insights."
	/>
	<meta
		name="keywords"
		content="Blog, Web Development, Programming, Technology, React, NextJS, Svelte, JavaScript"
	/>
</svelte:head>

<section class="fade-in">
	<!-- Hero section -->
	<div class="text-center mb-16">
		<h1 class="text-4xl md:text-5xl font-bold mb-4">My Blog</h1>
		<div class="w-20 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
		<p class="text-lg max-w-2xl mx-auto opacity-80">
			Explore my articles about web development, programming techniques, and technology insights.
		</p>
	</div>

	<FilterableGrid
		items={data.posts}
		label="articles"
		tagLabel="topic"
		columns="md:grid-cols-2 lg:grid-cols-3"
	>
		{#snippet children(post)}
			<ArticleCard {post} />
		{/snippet}
	</FilterableGrid>

	<div class="mt-20 text-center bg-base-200 rounded-xl p-8">
		<h2 class="text-2xl font-bold mb-4">Stay Updated</h2>
		<p class="mb-6 max-w-2xl mx-auto">Follow my latest articles in your favorite RSS reader.</p>
		<a href={resolve('/rss.xml')} class="btn btn-primary" data-sveltekit-reload>
			Subscribe via RSS
		</a>
	</div>
</section>
