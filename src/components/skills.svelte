<script>
	// Organize skills into rows (without categories)
	const skillRows = [
		[
			'Qiskit',
			'Quantum Circuits',
			'Circuit Routing',
			'Quantum Algorithms',
			'Error Correction',
			'CUDA'
		],
		['Python', 'Go', 'Rust', 'JavaScript', 'TypeScript', 'C#', 'C++', 'C', 'Java'],
		['React', 'Svelte', 'Next.js', 'SvelteKit', 'HTML', 'CSS', 'Tailwind', 'Styled Components'],
		['Node.js', 'FastAPI', 'Django', 'Gin', 'Warp', 'Rocket.rs', 'Diesel.rs', 'Echo (Go)'],
		['AI', 'NumPy', 'TensorFlow', 'PyTorch', 'Computer Vision', 'YOLO', 'Generative AI'],
		['DevOps', 'Docker', 'Kubernetes', 'AWS', 'Lambda', 'Systems Design'],
		['Postgres', 'MongoDB', 'Redis', 'Elasticsearch', 'Neo4j', 'Kafka', 'SQL'],
		['WebDev', 'GraphQL', 'gRPC', 'Unity', 'Godot', 'Arduino']
	];

	// Animation durations for each row (varying for natural feel)
	const durations = [33000, 30000, 25000, 40000, 35000, 28000, 32000, 38000];

	let inView = $state(true);
	let visibility = $state();

	function observeSkills(element) {
		if (!('IntersectionObserver' in window)) return;

		const observer = new IntersectionObserver(([entry]) => {
			inView = entry.isIntersecting;
		});
		observer.observe(element);
		return () => observer.disconnect();
	}
</script>

<svelte:document bind:visibilityState={visibility} />

<div class="w-full py-12">
	<div class="container mx-auto mb-8 text-center">
		<h2 class="text-3xl md:text-4xl font-bold mb-4">My Skills</h2>
		<p class="text-lg opacity-75 max-w-2xl mx-auto">
			Technologies and tools I've worked with throughout my journey
		</p>
	</div>

	<div class="tag-list" class:paused={!inView || visibility === 'hidden'} {@attach observeSkills}>
		{#each skillRows as skills, i (skills[0])}
			<div class="skill-row" style:animation-duration={`${durations[i]}ms`}>
				{#each [0, 1] as copy (copy)}
					<div class="skill-group" aria-hidden={copy === 1}>
						{#each skills as skill (skill)}
							<div class="tag">
								<div class="tag-label"><span>#</span> {skill}</div>
							</div>
						{/each}
					</div>
				{/each}
			</div>
		{/each}
	</div>
</div>

<style>
	.tag-list {
		width: 100%;
		max-width: 90vw;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		/* Clip the entire list so each row has room for raised tags and shadows. */
		overflow: hidden;
		padding: 1.5rem 0;
		--edge: min(9%, 4.5rem);
		mask-image: linear-gradient(
			90deg,
			transparent,
			black var(--edge),
			black calc(100% - var(--edge)),
			transparent
		);
	}

	/* Both copies share one animation. Half the track is exactly one full group. */
	.skill-row {
		display: flex;
		width: max-content;
		min-width: 200%;
		user-select: none;
		animation: scroll linear infinite;
	}

	.skill-row:nth-child(even) {
		animation-direction: reverse;
	}

	.paused .skill-row,
	.skill-row:active {
		animation-play-state: paused;
	}

	.skill-group {
		flex: 1 0 auto;
		display: flex;
		justify-content: space-around;
		align-items: center;
		gap: 1rem;
		padding-inline: 0.5rem;
	}

	@keyframes scroll {
		to {
			transform: translateX(-50%);
		}
	}

	.tag-label {
		pointer-events: none;
		display: flex;
		align-items: center;
		gap: 0 0.2rem;
		color: var(--color-base-content);
		font-size: 0.9rem;
		background-color: var(--color-base-200);
		border-radius: 0.4rem;
		padding: 0.7rem 1rem;
		box-shadow:
			0 0.1rem 0.2rem rgba(0, 0, 0, 0.2),
			0 0.1rem 0.5rem rgba(0, 0, 0, 0.3),
			0 0.2rem 1.5rem rgba(0, 0, 0, 0.4);
		transition:
			transform 0.3s ease,
			background-color 0.3s ease,
			box-shadow 0.3s ease;
		white-space: nowrap;
	}

	@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
		.skill-row:hover {
			animation-play-state: paused;
		}

		.tag:hover .tag-label {
			transform: translateY(-5px);
			background-color: var(--color-base-300);
			box-shadow:
				0 0.5rem 1rem rgba(0, 0, 0, 0.3),
				0 0.8rem 2rem rgba(0, 0, 0, 0.2);
		}
	}

	.tag span {
		font-size: 1.2rem;
		color: var(--color-primary);
		font-weight: bold;
		margin-right: 0.2rem;
	}

	@media (min-width: 768px) {
		.tag-list {
			max-width: 70vw;
		}
	}

	@media (min-width: 1024px) {
		.tag-list {
			max-width: 60vw;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.tag-list {
			mask-image: none;
			overflow: visible;
		}

		.skill-row {
			width: 100%;
			min-width: 0;
			animation: none;
		}

		.skill-group {
			width: 100%;
			flex-wrap: wrap;
			justify-content: center;
		}

		.skill-group[aria-hidden='true'] {
			display: none;
		}
	}
</style>
