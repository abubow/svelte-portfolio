<script>
	import { resolve } from '$app/paths';
	import { contactEmail } from '#lib/contact.js';
	import Skills from '../../components/skills.svelte';

	/** @type {import('./$types').PageProps} */
	let { data } = $props();
	let { picture } = $derived(data);
	const name = 'Syed Muhammad Abuzar';
</script>

<svelte:head>
	<title>About {name}</title>
	<meta
		name="description"
		content="I’m {name}, a full-stack developer studying Quantum Information at Sorbonne Université. Read about my projects and my path from Lahore to Paris."
	/>
</svelte:head>

<h1 class="font-bold text-center mb-20 text-5xl">About Me</h1>

<div class="flex flex-col-reverse sm:flex-row gap-6 mb-20 items-center sm:items-end">
	<div>
		<h2 class="text-3xl mb-4 font-bold tracking-wider">{name}</h2>
		<p class="text-xl mb-4">
			I’m a full-stack developer and a second-year (M2) master’s student in Quantum Information at
			Sorbonne Université in Paris. I like building tools that let me follow an algorithm’s
			decisions one step at a time.
		</p>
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
	<h2>Quantum computing</h2>
	<p>
		When two qubits can’t interact directly, which ones should a compiler swap first? I used Rust,
		Python and Qiskit to test how far ahead the compiler should look. Across 54 benchmark cases, my
		<a href={resolve('/projects/[slug]', { slug: 'quantum-compiler' })}>router</a> added 25.5% fewer CX
		gates with three-step lookahead than with greedy routing.
	</p>

	<h2>Software development</h2>
	<p>
		As a full-stack developer at <strong>Codelign</strong> (June–October 2025), I moved parts of a
		network analysis platform to Rust to speed up packet parsing and graph processing. Before that,
		I built concurrent file parsers in Rust, Go and Python as a backend developer at
		<strong>Devflovv</strong>
		(October 2024–May 2025).
	</p>
	<p>
		While studying in Lahore, I worked part-time as a full-stack developer at
		<strong>Deviskey</strong> (February 2023–May 2024), adding machine learning features to client
		apps. At <strong>Gripo.io</strong> (November 2022–February 2023), I migrated the frontend to
		TypeScript. As a full-stack developer at <strong>Aaraasta</strong> (June–October 2022), I moved an
		online store from Shopify to Next.js.
	</p>

	<h2>Education</h2>
	<p>
		I earned my BSc in Computer Science at the University of Central Punjab in Lahore in 2024. For
		my final project, I built <strong>AuraSense</strong>, a wearable that uses stereo cameras and
		LiDAR to detect nearby objects and alert the wearer through sound and vibration.
	</p>
	<p>
		I started my master’s at Sorbonne Université in September 2025. I’m now studying quantum
		algorithms, error correction and photonics alongside GPU programming with CUDA.
	</p>

	<h2>Contact</h2>
	<p>
		Curious about one of <a href={resolve('/projects')}>my projects</a>?
		<a href={resolve('/contact')}>Send me a message</a> or
		<a href="mailto:{contactEmail}">email me directly</a>.
	</p>
</article>
