import { isHttpError } from '@sveltejs/kit';
import { client } from '#lib/graphQl.js';
import { projectsBasicQuery } from '#lib/graphQlQueries.js';

const compilerSource = 'https://gitlab.com/smainc/quantum-compiler';

const quantumProjects = [
	{
		slug: 'quantum-compiler',
		name: 'Quantum Circuit Router',
		tags: ['Quantum', 'Rust', 'Qiskit', 'Python'],
		image: [{ url: '/quantum/compiler.svg' }],
		metaDescription: 'Lookahead added 25.5% fewer CX gates than greedy routing across 54 cases.',
		sourceCode: compilerSource,
		description: `On a quantum chip, two qubits may need to interact even when they aren’t neighbors. I built a Rust router with a Python adapter for Qiskit that uses SWAP gates to bring them together. Moving either qubit can solve the immediate problem, but the choice affects how far the next pair has to move.

## Looking three moves ahead

I compared greedy routing with a search that keeps six candidate paths and looks ahead up to three SWAPs. The benchmark covered 27 circuits with 4, 6 or 8 qubits, each mapped to both a line and a two-row grid.

Across those 54 cases, lookahead reduced the total number of **additional controlled-X (CX) gates** from **2,571 to 1,916** after the same cleanup step. That’s 25.5% less routing overhead. Median compilation time rose from 1.06 to 1.29 milliseconds.

[Read the benchmark report](${compilerSource}/-/blob/main/docs/benchmark-report.md)`
	},
	{
		slug: 'state-entropy',
		name: 'Quantum State Entropy',
		tags: ['Quantum', 'Entropy', 'Sampling'],
		image: [{ url: '/quantum/entropy.svg' }],
		metaDescription: 'Can we assess quantum advantage from a limited number of measurements?',
		description: `My first-year master’s project asks how reliably we can use **state entropy** to assess whether a quantum method has an advantage over a classical one.

Each run of a quantum circuit, called a shot, gives one measurement outcome. With only a few shots, rare outcomes can go unseen. How much does that uncertainty affect the entropy estimate and the conclusions we can draw from it?`
	},
	{
		slug: 'parent-hamiltonians',
		name: 'Parent Hamiltonians',
		tags: ['Quantum', 'Matrix products', 'Many-body physics'],
		image: [{ url: '/quantum/hamiltonians.svg' }],
		metaDescription: 'Which interactions give a quantum system a particular lowest-energy state?',
		description: `My summer school project explored **matrix product states**, a way to describe a chain of quantum particles using a sequence of matrices.

A Hamiltonian describes the energy of a system and how its particles interact. Starting with a particular matrix product state, can we choose interactions between nearby particles so that this state has the lowest possible energy? A Hamiltonian with that property is called a **parent Hamiltonian**.`
	}
];

export function quantumProject(slug) {
	return quantumProjects.find((project) => project.slug === slug);
}

const summaries = quantumProjects.map(({ slug, name, tags, image, metaDescription }) => ({
	slug,
	name,
	tags,
	image,
	metaDescription
}));

export function withQuantumProjects(projects) {
	return [...summaries, ...projects.filter(({ slug }) => !quantumProject(slug))];
}

export async function loadProjects() {
	try {
		const { projects } = await client.request(projectsBasicQuery);
		return withQuantumProjects(projects);
	} catch (error) {
		// The academic work remains available even if Hygraph is offline.
		if (!isHttpError(error, 502)) throw error;
		return summaries;
	}
}
