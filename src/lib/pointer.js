import { MediaQuery } from 'svelte/reactivity';

const finePointer = new MediaQuery(
	'(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
);

// Measure the stationary hit area. Only its children move, so the bounds never
// feed back into the pointer calculation or push the link out from under a click.
export function trackPointer(node) {
	if (!finePointer.current) return;

	function move(event) {
		if (event.pointerType !== 'mouse') return;
		const { left, top, width, height } = node.getBoundingClientRect();
		if (!width || !height) return;
		const offset = (fraction) => Math.max(-1, Math.min(1, fraction * 2 - 1));
		node.style.setProperty('--pointer-x', offset((event.clientX - left) / width));
		node.style.setProperty('--pointer-y', offset((event.clientY - top) / height));
	}

	function reset() {
		node.style.removeProperty('--pointer-x');
		node.style.removeProperty('--pointer-y');
	}

	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', reset);
	node.addEventListener('pointercancel', reset);
	return () => {
		node.removeEventListener('pointermove', move);
		node.removeEventListener('pointerleave', reset);
		node.removeEventListener('pointercancel', reset);
		reset();
	};
}
