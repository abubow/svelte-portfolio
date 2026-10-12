<script>
	import { resolve } from '$app/paths';
	import ProjectCard from '../../components/project-card.svelte';
	import FilterableGrid from '../../components/filterable-grid.svelte';

	/** @type {import('./$types').PageProps} */
	let { data } = $props();
</script>

<svelte:head>
	<title>Projects | Abuzar Sherazi Portfolio</title>
	<meta
		name="description"
		content="Browse my portfolio of full stack development projects utilizing React, NextJS, Svelte, TypeScript, and more."
	/>
	<meta
		name="keywords"
		content="Portfolio, Projects, Web Development, Full Stack, React, NextJS, Svelte, Abuzar Sherazi"
	/>
</svelte:head>

<section class="fade-in">
	<!-- Hero section -->
	<div class="text-center mb-16">
		<h1 class="text-4xl md:text-5xl font-bold mb-4">My Projects</h1>
		<div class="w-20 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
		<p class="text-lg max-w-2xl mx-auto opacity-80">
			Explore my portfolio of web development projects showcasing my skills and experience with
			various technologies.
		</p>
	</div>

	<FilterableGrid
		items={data.projects}
		label="projects"
		tagLabel="technology"
		columns="sm:grid-cols-2 lg:grid-cols-3"
	>
		{#snippet children(project)}
			<ProjectCard {project} />
		{/snippet}
	</FilterableGrid>

	<!-- CTA Section -->
	<div class="mt-20 text-center bg-base-200 rounded-xl p-8">
		<h2 class="text-2xl font-bold mb-4">Looking for a skilled developer?</h2>
		<p class="mb-6 max-w-2xl mx-auto">
			I'm available for freelance work and open to new opportunities. Let's discuss how I can help
			with your next project.
		</p>
		<a href={resolve('/contact')} class="btn btn-primary">Contact Me</a>
	</div>
</section>
