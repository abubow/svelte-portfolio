<script>
	import { prefersReducedMotion } from 'svelte/motion';

	const roles = [
		'Creative Developer',
		'Quantum Developer',
		'Problem Solver',
		'UX Enthusiast',
		'Web Craftsman'
	];
	const symbols = '!<>-_\\/[]{}=+*^?#%&$@01';
	const hold = 2800;
	const switchAt = 240;
	const duration = 1050;
	let index = $state(0);
	let noise = $state.raw([]);
	let visibility = $state();
	let inView = $state(true);

	function observeTitle(element) {
		if (!('IntersectionObserver' in window)) return;
		const observer = new IntersectionObserver(([entry]) => {
			inView = entry.isIntersecting;
		});
		observer.observe(element);
		return () => observer.disconnect();
	}

	$effect(() => {
		if (prefersReducedMotion.current || !inView || visibility !== 'visible') return;

		function scramble() {
			const start = performance.now();
			const next = (index + 1) % roles.length;
			// Break up the outgoing title, then lock the incoming letters in place
			// from left to right with a different rhythm on every pass.
			const breakAt = Array.from(roles[index], () => Math.random() * 190);
			const settleAt = Array.from(
				roles[next],
				(_, i) => 370 + (i / roles[next].length) * 425 + Math.random() * 250
			);

			function update() {
				const elapsed = performance.now() - start;
				if (elapsed >= switchAt) index = next;
				if (elapsed >= duration) {
					noise = [];
					timer = setTimeout(scramble, hold);
					return;
				}

				noise = Array.from(roles[index], (letter, i) => {
					const scrambled = elapsed < switchAt ? elapsed >= breakAt[i] : elapsed < settleAt[i];
					if (!scrambled || letter === ' ') return '';
					return symbols[Math.floor(Math.random() * symbols.length)];
				});
				timer = setTimeout(update, 42);
			}
			update();
		}

		let timer = setTimeout(scramble, hold);
		return () => {
			clearTimeout(timer);
			noise = [];
		};
	});

	const words = $derived(roles[index].split(' '));
</script>

<svelte:document bind:visibilityState={visibility} />

<span class="roles" aria-hidden="true" {@attach observeTitle}>
	<span class="gradient-text" class:scrambling={noise.length > 0}>
		{#each words as word, position (position)}
			{@const offset = position === 0 ? 0 : words[0].length + 1}
			{position > 0 ? ' ' : ''}<span class="word" data-echo={word}>
				{#each word as letter, i (i)}
					<span class="glyph" data-symbol={noise[offset + i] || undefined}>{letter}</span>
				{/each}
			</span>
		{/each}
	</span>
</span>

<style>
	.roles {
		display: block;
		container-type: inline-size;
	}

	.gradient-text {
		display: block;
		padding-bottom: 0.18em;
		margin-bottom: -0.18em;
		background: linear-gradient(to right, var(--color-primary), var(--color-secondary));
		background-clip: text;
		color: transparent;
	}

	.word,
	.glyph {
		display: inline-block;
		position: relative;
	}

	/* All titles use the same number of lines at a given width. */
	@container (inline-size < 10.25em) {
		.word {
			display: block;
			width: max-content;
		}
	}

	/* The original glyph still sets the width, even when replaced by a wide symbol. */
	.glyph[data-symbol] {
		visibility: hidden;
	}

	.glyph[data-symbol]::after {
		content: attr(data-symbol);
		visibility: visible;
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: ui-monospace, monospace;
		font-size: 0.86em;
		color: var(--color-primary);
		text-shadow:
			-0.045em 0 #00d9ff,
			0.045em 0 #ff247d;
	}

	.glyph[data-symbol]:nth-child(3n)::after {
		color: var(--color-secondary);
		translate: 0 -0.08em;
	}

	.scrambling .word::before,
	.scrambling .word::after {
		content: attr(data-echo);
		position: absolute;
		inset: 0;
		pointer-events: none;
		color: #00d9ff;
		clip-path: inset(22% 0 66%);
		animation: tear 340ms steps(1) infinite;
	}

	.scrambling .word::after {
		color: #ff247d;
		clip-path: inset(64% 0 20%);
		animation-direction: reverse;
		animation-delay: -85ms;
	}

	@keyframes tear {
		0%,
		62% {
			opacity: 0;
		}
		12% {
			opacity: 0.8;
			translate: -0.12em 0;
		}
		35% {
			opacity: 0.55;
			translate: 0.16em 0;
		}
		51% {
			opacity: 0.8;
			translate: -0.045em 0;
		}
	}
</style>
