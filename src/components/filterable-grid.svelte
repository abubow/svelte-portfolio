<script>
	let { items, label, tagLabel, columns, children } = $props();

	let selectedTags = $state([]);
	let searchTerm = $state('');
	const query = $derived(searchTerm.trim().toLowerCase());
	const allTags = $derived([...new Set(items.flatMap((item) => item.tags ?? []).filter(Boolean))]);
	const hasFilters = $derived(selectedTags.length > 0 || searchTerm !== '');
	const results = $derived(
		items.filter((item) => {
			const matchesTag =
				!selectedTags.length || selectedTags.some((tag) => item.tags?.includes(tag));
			const matchesText =
				!query ||
				[item.title, item.name, item.metaDescription].some((text) =>
					text?.toLowerCase().includes(query)
				);
			return matchesTag && matchesText;
		})
	);

	function toggleTag(tag) {
		selectedTags = selectedTags.includes(tag)
			? selectedTags.filter((selected) => selected !== tag)
			: [...selectedTags, tag];
	}

	function clearFilters() {
		selectedTags = [];
		searchTerm = '';
	}
</script>

<div class="mb-12 bg-base-200 rounded-xl p-6">
	<div class="flex flex-col gap-4">
		<div class="relative">
			<input
				type="search"
				aria-label="Search {label}"
				placeholder="Search {label}..."
				class="input w-full min-w-0 h-12 pr-10"
				bind:value={searchTerm}
			/>
			<svg
				aria-hidden="true"
				xmlns="http://www.w3.org/2000/svg"
				class="h-5 w-5 absolute right-3 top-1/2 -translate-y-1/2 opacity-50 pointer-events-none"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
				/>
			</svg>
		</div>

		{#if allTags.length}
			<fieldset class="min-w-0">
				<legend class="font-medium mb-2">Filter by {tagLabel}:</legend>
				<div class="flex flex-wrap gap-2">
					{#each allTags as tag (tag)}
						{@const selected = selectedTags.includes(tag)}
						<button
							type="button"
							aria-pressed={selected}
							class="badge badge-lg max-w-full h-auto min-h-7 whitespace-normal wrap-anywhere cursor-pointer"
							class:badge-primary={selected}
							class:badge-outline={!selected}
							onclick={() => toggleTag(tag)}
						>
							{tag}
						</button>
					{/each}
				</div>
			</fieldset>
		{/if}

		{#if hasFilters && results.length}
			<div class="flex justify-end">
				<button type="button" class="btn btn-ghost btn-sm" onclick={clearFilters}>
					Clear Filters
				</button>
			</div>
		{/if}
	</div>

	{#if !results.length}
		<div class="mt-4 text-center py-6">
			<p role="status" class="text-lg opacity-70">
				{items.length ? `No ${label} match your filters.` : `No ${label} yet.`}
			</p>
			{#if hasFilters}
				<button type="button" class="btn btn-primary btn-sm mt-2" onclick={clearFilters}>
					Reset Filters
				</button>
			{/if}
		</div>
	{/if}
</div>

<div class="grid grid-cols-1 gap-8 {columns}">
	{#each results as item (item.slug)}
		<div class="fade-in min-w-0">
			{@render children(item)}
		</div>
	{/each}
</div>
