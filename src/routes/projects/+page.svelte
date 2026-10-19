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
		content="Explore my quantum computing and full-stack projects, from routing circuits in Rust and Qiskit to building web applications with Django and React."
	/>
	<meta
		name="keywords"
		content="Portfolio, Projects, Quantum Computing, Qiskit, Rust, Web Development, Full Stack, React, Next.js, Svelte, Abuzar Sherazi"
	/>
</svelte:head>

<section class="fade-in">
	<!-- Hero section -->
	<div class="text-center mb-16">
		<h1 class="text-4xl md:text-5xl font-bold mb-4">My Projects</h1>
		<div class="w-20 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
		<p class="text-lg max-w-2xl mx-auto opacity-80">
			From quantum circuit routing to philosophy chat rooms, here’s what I’ve been building.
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
		<h2 class="text-2xl font-bold mb-4">Curious how it works?</h2>
		<p class="mb-6 max-w-2xl mx-auto">
			If you’re tackling a similar problem, I’m happy to compare notes.
		</p>
		<a href={resolve('/contact')} class="btn btn-primary">Contact Me</a>
	</div>
</section>
