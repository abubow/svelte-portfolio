<script>
	import ThemeSwitcher from './theme-switcher.svelte';
	import BurgerMenu from './icons/burgerMenu.svelte';
	import { beforeNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { MediaQuery } from 'svelte/reactivity';
	import { scrollY } from 'svelte/reactivity/window';

	const desktop = new MediaQuery('(min-width: 64rem)');
	const logoLetters = ['A', 'b', 'u', 'z', 'a', 'r'];
	let menu;
	let open = $state(false);
	let scrolled = $derived((scrollY.current ?? 0) > 20);

	beforeNavigate(() => menu.close());

	$effect(() => {
		if (desktop.current) menu.close();
	});
</script>

<nav
	class="fixed top-0 w-full z-50 transition-all duration-300 {scrolled
		? 'bg-base-300/80 backdrop-blur-md shadow-lg py-2'
		: 'bg-transparent py-4'}"
>
	<div class="container mx-auto px-4 lg:px-8 flex justify-between items-center">
		<a
			class="logo-container inline-flex text-xl font-bold text-base-content"
			href={resolve('/')}
			aria-label="Abuzar"
		>
			{#each logoLetters as letter, i (letter)}
				<span class:text-primary={i === 0} style:--delay="{i * 50}ms">
					{letter}
				</span>
			{/each}
		</a>

		<!-- Desktop menu -->
		<div class="hidden lg:flex items-center space-x-1">
			<a
				class="btn btn-ghost btn-sm rounded-lg px-3 animated-underline"
				href={resolve('/projects')}
			>
				Portfolio
			</a>
			<a class="btn btn-ghost btn-sm rounded-lg px-3 animated-underline" href={resolve('/posts')}>
				Blog
			</a>
			<a class="btn btn-ghost btn-sm rounded-lg px-3 animated-underline" href={resolve('/about')}>
				About
			</a>
			<a class="btn btn-primary btn-sm rounded-lg px-3" href={resolve('/contact')}> Contact </a>

			<div class="ml-2">
				<ThemeSwitcher />
			</div>
		</div>

		<!-- Mobile menu button -->
		<div class="lg:hidden">
			<button
				class="m-1 btn btn-ghost btn-circle"
				onclick={() => {
					menu.showModal();
					open = true;
				}}
				aria-label="Toggle menu"
				aria-controls="mobile-menu"
				aria-haspopup="dialog"
				aria-expanded={open}
			>
				<BurgerMenu />
			</button>

			<dialog
				id="mobile-menu"
				bind:this={menu}
				onclose={() => (open = false)}
				aria-label="Navigation"
				class="fixed inset-0 m-0 h-dvh w-full max-h-none max-w-none overflow-y-auto bg-base-300/95 text-base-content backdrop:backdrop-blur-sm"
			>
				<div class="flex flex-col items-center justify-center min-h-full gap-8 px-4 py-16">
					<a
						class="text-2xl font-medium hover:text-primary transition-colors"
						href={resolve('/projects')}
					>
						Portfolio
					</a>
					<a
						class="text-2xl font-medium hover:text-primary transition-colors"
						href={resolve('/posts')}
					>
						Blog
					</a>
					<a
						class="text-2xl font-medium hover:text-primary transition-colors"
						href={resolve('/about')}
					>
						About
					</a>
					<a
						class="text-2xl font-medium hover:text-primary transition-colors"
						href={resolve('/contact')}
					>
						Contact
					</a>

					{#if open}
						<ThemeSwitcher />
					{/if}

					<button
						class="absolute top-4 right-4 btn btn-circle btn-ghost"
						onclick={() => menu.close()}
						aria-label="Close menu"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-6 w-6"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</button>
				</div>
			</dialog>
		</div>
	</div>
</nav>

<!-- Spacer for fixed navbar -->
<div class="h-16 lg:h-20"></div>

<style>
	:global(html:has(#mobile-menu[open])) {
		overflow: hidden;
	}

	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.logo-container:is(:hover, :focus-visible) > span {
			animation: wave 300ms ease-in-out var(--delay);
		}
	}

	@keyframes wave {
		50% {
			transform: translateY(-4px);
			text-shadow:
				-1px 0 #ff00c1,
				1px 0 #00fff9;
		}
	}
</style>
