<script>
	import ArticleCard from '../../../components/article-card.svelte';
	/** @type {import('./$types').PageProps} */
	let { data } = $props();
	let { title, date, tags, coverImage, metaDescription, metaTags } = $derived(data.post);
	const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
</script>

<svelte:head>
	<title>{title} - Abuzar Sherazi</title>
	<meta name="description" content={metaDescription} />
	<meta name="keywords" content={metaTags} />
	{#if coverImage?.url}
		<meta name="image" content={coverImage.url} />
		<meta property="og:image" content={coverImage.url} />
		<meta name="twitter:image" content={coverImage.url} />
	{/if}
	<meta property="published" content={date} />
	<meta property="category" content={tags} />
	<meta
		property="og:url"
		content={`https://abuzar.live/posts/${encodeURIComponent(data.post.slug)}`}
	/>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={metaDescription} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@SyedMoh25065076" />
	<meta name="twitter:creator" content="@SyedMoh25065076" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={metaDescription} />
</svelte:head>

{#if coverImage?.url}
	<div class="sm:-mx-5 lg:-mx-8 my-5">
		<img class="rounded-xl" src={coverImage.url} alt={title} />
	</div>
{/if}

<h1
	class="text-[clamp(1.75rem,8.5vw,3.5rem)] font-extrabold leading-[1.1] text-balance wrap-anywhere"
>
	{title}
</h1>

{#if date}
	<p class="text-secondary text-sm tracking-widest font-semibold my-3">
		<time datetime={date}>{dateFormat.format(new Date(date))}</time>
	</p>
{/if}

{#if tags?.length}
	<div class="my-5 flex flex-wrap gap-2">
		{#each tags as tag (tag)}
			<span class="badge badge-primary h-auto max-w-full py-2 px-5 whitespace-normal wrap-anywhere">
				{tag}
			</span>
		{/each}
	</div>
{/if}

<article class="prose prose-lg sm:prose-xl max-w-none">
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- renderMarkdown sanitizes the HTML on the server. -->
	{@html data.contentHtml}
</article>

<!-- Related Posts Section -->
{#if data.relatedPosts.length > 0}
	<section class="mt-16 pt-16 border-t border-base-300">
		<h2 class="text-2xl font-bold mb-8">You might also like</h2>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			{#each data.relatedPosts as post (post.slug)}
				<div class="fade-in">
					<ArticleCard {post} />
				</div>
			{/each}
		</div>
	</section>
{/if}
