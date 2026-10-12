<script module>
	const dateFormatter = new Intl.DateTimeFormat('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC'
	});
</script>

<script>
	import { resolve } from '$app/paths';

	let { post } = $props();

	const tags = $derived([...new Set(post.tags)]);
	const timestamp = $derived(Date.parse(post.date));
	const publicationDate = $derived(
		Number.isFinite(timestamp) ? dateFormatter.format(timestamp) : ''
	);
</script>

<a
	href={resolve('/posts/[slug]', { slug: encodeURIComponent(post.slug) })}
	class="card group h-full wrap-anywhere motion-safe:hover:scale-[1.02] transition-transform duration-300 bg-base-100 shadow-lg overflow-hidden"
>
	{#if post.coverImage?.url}
		<figure class="relative h-48 shrink-0 w-full overflow-hidden">
			<img
				src={post.coverImage.url}
				alt=""
				class="w-full h-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-110"
				loading="lazy"
			/>
			{#if tags.length > 0}
				<div class="absolute top-0 inset-x-0 p-2 flex gap-1 flex-wrap justify-end">
					{#each tags.slice(0, 2) as tag (tag)}
						<span
							class="badge badge-primary badge-sm max-w-full h-auto min-h-5 whitespace-normal wrap-anywhere"
						>
							{tag}
						</span>
					{/each}
					{#if tags.length > 2}
						<span class="badge badge-sm">+{tags.length - 2}</span>
					{/if}
				</div>
			{/if}
		</figure>
	{/if}

	<div class="card-body p-5">
		{#if publicationDate}
			<div class="flex flex-wrap items-center text-sm text-base-content/70 mb-2">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-4 w-4 mr-1"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
					/>
				</svg>
				<time datetime={post.date}>{publicationDate}</time>

				{#if post.readTime}
					<span class="mx-2">•</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-4 w-4 mr-1"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
						/>
					</svg>
					<span>{post.readTime} min read</span>
				{/if}
			</div>
		{/if}
		<h2 class="card-title text-lg font-bold">{post.title}</h2>

		<p class="text-base-content/80 text-sm line-clamp-2 mt-1">
			{post.metaDescription || post.description || ''}
		</p>

		<div class="card-actions justify-end mt-4">
			<span class="text-primary font-medium text-sm inline-flex items-center">
				Read Article
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-4 w-4 ml-1 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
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
			</span>
		</div>
	</div>
</a>
