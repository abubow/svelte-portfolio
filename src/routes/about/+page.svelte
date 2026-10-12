<script>
	import Skills from '../../components/skills.svelte';
	/** @type {import('./$types').PageProps} */
	let { data } = $props();
	let { name, intro, picture } = $derived(data.author);
</script>

<svelte:head>
	<title>About {name}</title>
	<meta
		name="description"
		content="Experienced Full Stack Developer skilled in React, NextJs, Svelte, Typescript, GraphQL, NodeJs, GoLang, PHP, Gin, C++, tRPC, Express, Sass, Tailwindcss, and Django. Proficient in creating responsive UIs and efficient back-ends. Contact me today to bring your web development project to life."
	/>
	<meta
		name="keywords"
		content="Abuzar Sherazi, Full Stack Developer, React, NextJs, Svelte, Typescript, GraphQL, NodeJs, GoLang, PHP, Gin, C++, tRPC, Express, Sass, Tailwindcss, Django"
	/>
</svelte:head>

<h1 class="font-bold text-center mb-20 text-5xl">About Me</h1>

<div class="flex flex-col-reverse sm:flex-row gap-6 mb-20 items-center sm:items-end">
	<div>
		<h2 class="text-3xl mb-4 font-bold tracking-wider">{name}</h2>
		<p class="text-xl mb-4">{intro}</p>
	</div>

	{#if picture?.url}
		<img
			width={picture.width}
			height={picture.height}
			class="mask mask-squircle size-[200px] shrink-0 object-cover object-top"
			src={picture.url}
			alt={name}
		/>
	{/if}
</div>

<!-- Skills section -->
<div class="mb-20">
	<Skills />
</div>

<article class="prose prose-lg max-w-none mb-20">
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- renderMarkdown sanitizes the HTML on the server. -->
	{@html data.bioHtml}
</article>
