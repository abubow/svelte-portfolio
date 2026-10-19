<script>
	import '../app.css';
	import Footer from '../components/footer.svelte';
	import Navbar from '../components/navbar.svelte';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { prefersReducedMotion } from 'svelte/motion';
	import { inject } from '@vercel/analytics';

	let { children } = $props();
	let cursor;

	function hideCursor() {
		if (cursor) cursor.hidden = true;
	}

	afterNavigate(hideCursor);

	function moveCursor(event) {
		if (
			event.pointerType !== 'mouse' ||
			prefersReducedMotion.current ||
			!(event.target instanceof Element) ||
			event.target.closest('input, textarea, select, dialog, [contenteditable]')
		) {
			hideCursor();
			return;
		}

		cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
		cursor.classList.toggle(
			'cursor-active',
			!!event.target.closest('a, button, .btn, .magnetic-btn, summary, [role="button"]')
		);
		cursor.hidden = false;
	}

	onMount(() => {
		if (import.meta.env.PROD && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
			inject();
		}
	});
</script>

<svelte:window
	onpointermove={moveCursor}
	onpointerover={(event) => {
		// Scrolling can change the hovered link without moving the mouse.
		if (!cursor.hidden) moveCursor(event);
	}}
	onpointerout={(event) => {
		if (!event.relatedTarget) hideCursor();
	}}
	onpointercancel={hideCursor}
	onkeydown={hideCursor}
	onblur={hideCursor}
/>

<div class="custom-cursor" bind:this={cursor} aria-hidden="true" hidden></div>

<Navbar />

<main class="mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl min-h-[calc(100vh-30rem)]">
	{@render children()}
</main>

<Footer />
