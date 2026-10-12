<script>
	import { resolve } from '$app/paths';
	import { trackPointer } from '#lib/pointer.js';

	let { project } = $props();

	const imageUrl = $derived(
		project.image?.[0]?.url ??
			project.image?.url ??
			project.coverImage?.url ??
			'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?ixlib=rb-4.0.3'
	);
	const tags = $derived([...new Set(project.tags)]);
	const title = $derived(project.name || project.title || 'Untitled Project');
	const description = $derived(
		project.metaDescription || project.description || 'No description available'
	);
</script>

<a
	href={resolve('/projects/[slug]', { slug: encodeURIComponent(project.slug) })}
	class="group block h-full rounded-xl wrap-anywhere"
	{@attach trackPointer}
>
	<div
		class="project-surface p-1 h-full flex flex-col bg-base-100 rounded-xl rounded-t-lg group-hover:shadow-xl group-focus-visible:shadow-xl"
	>
		<div class="project-image relative overflow-hidden aspect-video rounded-t-lg">
			<div
				class="absolute inset-0 bg-linear-to-t from-base-100 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 scale-105"
			></div>

			<img
				src={imageUrl}
				alt=""
				loading="lazy"
				class="w-full h-full object-cover transition-transform duration-300 scale-105 rounded-t-lg"
			/>

			{#if tags.length > 0}
				<div class="absolute top-3 inset-x-3 flex flex-wrap gap-2 z-20">
					{#each tags.slice(0, 3) as tag (tag)}
						<span
							class="px-2 py-1 text-xs font-medium rounded-full bg-primary/90 text-primary-content backdrop-blur-sm"
						>
							{tag}
						</span>
					{/each}
				</div>
			{/if}
		</div>

		<div class="p-5 relative isolate flex-1 flex flex-col">
			<div
				class="absolute -z-10 -top-6 right-6 w-12 h-12 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75"
			></div>
			<div
				class="absolute -z-10 bottom-3 left-3 w-8 h-8 rounded-full bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150"
			></div>

			<h3 class="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
				{title}
			</h3>

			<p class="text-base-content/70 mb-4 line-clamp-2">
				{description}
			</p>

			<div class="mt-auto flex justify-between items-center">
				<span class="text-sm font-medium text-primary">View Project</span>

				<div
					class="relative overflow-hidden w-8 h-8 flex items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-all duration-300"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="w-4 h-4 text-primary transform group-hover:translate-x-6 transition-transform duration-300"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M14 5l7 7m0 0l-7 7m7-7H3"
						/>
					</svg>

					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="w-4 h-4 text-primary absolute transform -translate-x-6 group-hover:translate-x-0 transition-transform duration-300"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M14 5l7 7m0 0l-7 7m7-7H3"
						/>
					</svg>
				</div>
			</div>
		</div>
	</div>
</a>

<style>
	.project-surface {
		pointer-events: none;
		transition:
			transform 220ms ease-out,
			box-shadow 220ms ease-out;
	}

	@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
		a:hover .project-surface {
			transform: perspective(1000px) rotateX(calc(var(--pointer-y, 0) * -3deg))
				rotateY(calc(var(--pointer-x, 0) * 3deg)) scale(1.01);
		}

		a:hover img {
			translate: calc(var(--pointer-x, 0) * 1.5%) calc(var(--pointer-y, 0) * 1.5%);
		}
	}
</style>
