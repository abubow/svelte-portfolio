import { Euler, Matrix4, PerspectiveCamera, Vector3 } from 'three';

// Project the 3D curves onto a transparent canvas. The photo stays in the DOM,
// so neither it nor the text needs to be rasterized into a WebGL texture.
export function animateOrbits(canvas, photoScale) {
	const ctx = canvas.getContext('2d');
	if (!ctx) return;

	// Fit the outermost strand in both axes, including at the extremes of pointer tilt.
	const camera = new PerspectiveCamera(32, 1, 0.1, 15);
	camera.position.z = 6;
	camera.updateMatrixWorld();
	const view = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
	const transform = new Matrix4();
	const tilt = new Euler(0, 0, 0, 'ZXY');
	const point = new Vector3();
	const segments = 192;
	const circle = Array.from({ length: segments + 1 }, (_, i) => {
		const angle = (i / segments) * Math.PI * 2;
		return { angle, x: Math.cos(angle), y: Math.sin(angle), radius: 0, depth: 0, dr: 0, dz: 0 };
	});

	let time = 0;
	let previous = 0;
	let frame;
	let visible = false;
	let x = 0;
	let y = 0;
	let targetX = 0;
	let targetY = 0;
	let primary, secondary, accent;

	function palette() {
		const style = getComputedStyle(canvas);
		primary = style.getPropertyValue('--color-primary');
		secondary = style.getPropertyValue('--color-secondary');
		accent = style.getPropertyValue('--color-accent');
	}

	function resize() {
		const ratio = Math.min(2, Math.max(window.devicePixelRatio || 1, 1.5));
		canvas.width = Math.round(canvas.clientWidth * ratio);
		canvas.height = Math.round(canvas.clientHeight * ratio);
		ctx.setTransform(
			canvas.width / 540,
			0,
			0,
			canvas.height / 540,
			canvas.width / 2,
			canvas.height / 2
		);
	}

	// Each band is a strip of parallel curves. Their profiles twist around
	// the orbit, so a broad face can turn into a single bright edge.
	function ribbon(outer, front = false) {
		const phase = outer ? time : -time * 0.8;
		const from = front ? segments / 2 : 0;
		const to = outer && !front ? segments / 2 : segments;
		const strands = outer ? 14 : 22;
		if (outer) {
			tilt.set(
				-1.06 + 0.045 * Math.sin(time) + y * 0.06,
				x * 0.13,
				0.42 + 0.09 * Math.sin(time * 0.56) + x * 0.13
			);
		} else {
			tilt.set(
				0.58 + 0.12 * Math.cos(phase) - y * 0.18,
				x * -0.22,
				-0.67 + 0.18 * Math.sin(phase * 0.69)
			);
		}
		transform.makeRotationFromEuler(tilt).premultiply(view);

		const shine = 0.5 + 0.31 * Math.sin(phase * 1.14);
		const light = ctx.createLinearGradient(-245, 0, 245, 0);
		light.addColorStop(0, outer ? primary : secondary);
		light.addColorStop(shine - 0.14, outer ? secondary : primary);
		light.addColorStop(shine, outer ? '#ffd6fb' : '#acebff');
		light.addColorStop(shine + 0.14, outer ? primary : accent);
		light.addColorStop(1, outer ? accent : primary);

		// Adjacent strands share the same centerline and twist at each angle.
		for (let j = from; j <= to; j++) {
			const sample = circle[j];
			const twist = sample.angle * 2 + phase;
			const wave = sample.angle * 3 + phase;
			sample.radius = outer ? 1.42 : 1.29 + 0.07 * Math.cos(wave);
			sample.depth = outer ? 0 : 0.16 * Math.sin(wave);
			sample.dr = outer ? 0.093 * Math.sin(twist) : 0.155 * Math.cos(twist);
			sample.dz = outer ? 0.088 * Math.cos(twist) : 0.2 * Math.sin(twist);
		}

		for (let i = 0; i <= strands; i++) {
			const lane = (2 * i) / strands - 1;
			const edge = i === 0 || i === strands;
			ctx.beginPath();
			for (let j = from; j <= to; j++) {
				const sample = circle[j];
				const radius = sample.radius + lane * sample.dr;
				const depth = sample.depth + lane * sample.dz;
				point.set(sample.x * radius, sample.y * radius, depth).applyMatrix4(transform);
				ctx.lineTo(point.x * 270, -point.y * 270);
			}
			ctx.strokeStyle = light;
			ctx.lineWidth = edge ? 1.2 : outer ? 1.45 : 0.82;
			ctx.globalAlpha = edge ? 0.85 : outer ? 0.44 + 0.23 * Math.cos(lane * 5 + phase) : 0.34;
			ctx.stroke();
			if (edge) {
				ctx.globalAlpha = 0.07;
				ctx.lineWidth = 6;
				ctx.stroke();
			}
		}
	}

	function draw(now) {
		frame = requestAnimationFrame(draw);
		if (now - previous < 16) return;
		const dt = Math.min((now - previous) / 1000, 0.05);
		previous = now;
		const ease = 1 - Math.exp(-5 * dt);
		x += (targetX - x) * ease;
		y += (targetY - y) * ease;
		time += dt * 0.68;
		ctx.clearRect(-270, -270, 540, 540);
		ribbon(false);
		ribbon(true);

		// Occlude the far arcs with the portrait before drawing the near arc.
		ctx.globalCompositeOperation = 'destination-out';
		ctx.globalAlpha = 1;
		ctx.beginPath();
		ctx.arc(0, 0, 270 * photoScale, 0, Math.PI * 2);
		ctx.fill();
		ctx.globalCompositeOperation = 'source-over';
		ribbon(true, true);
	}

	function updatePlayback() {
		cancelAnimationFrame(frame);
		if (visible && !document.hidden) frame = requestAnimationFrame(draw);
	}

	const hero = canvas.closest('section');
	function follow(event) {
		if (event.pointerType !== 'mouse') return;
		const bounds = hero.getBoundingClientRect();
		targetX = (2 * (event.clientX - bounds.left)) / bounds.width - 1;
		targetY = (2 * (event.clientY - bounds.top)) / bounds.height - 1;
	}
	function reset() {
		targetX = targetY = 0;
	}

	resize();
	palette();
	const sizing = new ResizeObserver(resize);
	sizing.observe(canvas);
	const theme = new MutationObserver(palette);
	theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
	const viewport = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		updatePlayback();
	});
	viewport.observe(canvas);
	document.addEventListener('visibilitychange', updatePlayback);
	hero.addEventListener('pointermove', follow);
	hero.addEventListener('pointerleave', reset);
	return () => {
		cancelAnimationFrame(frame);
		sizing.disconnect();
		theme.disconnect();
		viewport.disconnect();
		document.removeEventListener('visibilitychange', updatePlayback);
		hero.removeEventListener('pointermove', follow);
		hero.removeEventListener('pointerleave', reset);
	};
}
