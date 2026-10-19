<script>
	import { prefersReducedMotion } from 'svelte/motion';

	const photoScale = 0.6;
	let canvas;
	let ready = $state(false);
	let lens;
	let pointer;

	function alignLens() {
		if (!pointer) return;
		const { left, top } = lens.getBoundingClientRect();
		lens.style.setProperty('--center', `${pointer.x - left}px ${pointer.y - top}px`);
	}

	function followCursor(event) {
		if (event.pointerType !== 'mouse' || prefersReducedMotion.current) return;
		pointer = { x: event.clientX, y: event.clientY };
		alignLens();
	}

	function clearLens() {
		pointer = undefined;
		lens.style.removeProperty('--center');
	}

	$effect(() => {
		if (prefersReducedMotion.current) return;
		let cancelled = false;
		let stop;
		import('#lib/orbits.js')
			.then(({ animateOrbits }) => {
				if (cancelled) return;
				stop = animateOrbits(canvas, photoScale);
				ready = Boolean(stop);
			})
			.catch(() => {
				// The static orbits and portrait also work without the animation chunk.
				ready = false;
			});
		return () => {
			cancelled = true;
			stop?.();
			ready = false;
		};
	});
</script>

<svelte:window onscroll={alignLens} onresize={alignLens} />

<div
	class="portrait image-reveal relative grid w-full max-w-xl aspect-square place-items-center"
	role="presentation"
	onpointerenter={followCursor}
	onpointermove={followCursor}
	onpointerleave={clearLens}
>
	<div aria-hidden="true" class="portrait-lights absolute inset-0">
		<span class="absolute top-[15%] left-[20%] size-[42%] rounded-full bg-primary/15"></span>
		<span class="absolute bottom-[12%] right-[22%] size-[40%] rounded-full bg-secondary/15"></span>
	</div>
	<svg
		aria-hidden="true"
		class="absolute inset-0 size-full text-primary"
		class:opacity-0={ready}
		viewBox="0 0 540 450"
		fill="none"
		stroke="currentColor"
		opacity=".5"
	>
		<ellipse cx="270" cy="225" rx="270" ry="104" transform="rotate(-32 270 225)" />
		<ellipse
			cx="270"
			cy="225"
			rx="268"
			ry="108"
			transform="rotate(32 270 225)"
			class="text-secondary"
		/>
	</svg>
	<canvas
		aria-hidden="true"
		class="absolute inset-0 z-10 size-full pointer-events-none"
		class:invisible={!ready}
		bind:this={canvas}
	></canvas>
	<div
		class="relative aspect-square overflow-hidden rounded-full"
		style:width={`${photoScale * 100}%`}
	>
		<img
			src="https://media.graphassets.com/EAg3lhPPQNWIUHVOvEBE"
			alt="Syed Muhammad Abuzar"
			class="size-full object-cover object-top"
			fetchpriority="high"
		/>
		<div
			class="lens absolute inset-0 pointer-events-none"
			aria-hidden="true"
			bind:this={lens}
		></div>
	</div>
</div>

<style>
	.portrait::before {
		content: '';
		position: absolute;
		width: 63.5%;
		aspect-ratio: 1;
		border-radius: 50%;
		border: 1px solid color-mix(in srgb, var(--color-primary) 22%, transparent);
	}

	svg {
		transition: opacity 450ms ease;
	}

	@media (prefers-reduced-motion: no-preference) {
		/* The cursor inverts the original photo. Pre-invert only the transparent
		   circuit drawing so its cyan and violet lines retain their color. */
		.lens {
			visibility: hidden;
			background: url('/quantum/portrait-field.svg') center / 100% 100% no-repeat;
			filter: invert(1);
			clip-path: circle(var(--cursor-radius) at var(--center, -100% -100%));
		}

		:global(.custom-cursor:not([hidden]) ~ main) .lens {
			visibility: visible;
		}
	}
</style>
