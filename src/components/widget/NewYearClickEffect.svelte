<script lang="ts">
import {
	FESTIVAL_SETTINGS_CHANGE_EVENT,
	type FestivalFlags,
	resolveEffectiveFestivalMode,
	resolveFestivalFlags,
} from "@utils/festival-settings";
import {
	resolveSeasonalState,
	watchSeasonalDayChange,
} from "@utils/seasonal-effects";
import { onMount } from "svelte";
import festivalConfig from "../../data/festival.json";

type Flash = {
	x: number;
	y: number;
	maxR: number;
	color: string;
	life: number;
	decay: number;
};

type Anchor = {
	x: number;
	y: number;
	r: number;
	color: string;
	life: number;
	decay: number;
};

type Spark = {
	x: number;
	y: number;
	vx: number;
	vy: number;
	drag: number;
	r: number;
	color: string;
	phase: number;
	freq: number;
	life: number;
	decay: number;
};

type Particle = {
	x: number;
	y: number;
	vx: number;
	vy: number;
	drag: number;
	gravity: number;
	rx: number;
	ry: number;
	angle: number;
	color: string;
	alpha: number;
	life: number;
	decay: number;
	trailTick: number;
	trailInterval: number;
};

type Trail = {
	x: number;
	y: number;
	type: "star" | "dot";
	r: number;
	rotation: number;
	spin: number;
	color: string;
	alpha: number;
	life: number;
	decay: number;
};

const BUILD_FESTIVAL_FLAGS: FestivalFlags = {
	midAutumn: festivalConfig.midAutumn,
	newYear: festivalConfig.newYear,
	nationalDay: festivalConfig.nationalDay,
	snow: festivalConfig.snow,
	autoPlay: festivalConfig.autoPlay,
	autoPlayAllPages: festivalConfig.autoPlayAllPages,
};

// 莫兰迪色系
const PALETTES: readonly (readonly string[])[] = [
	["#8fb8d0", "#9ec9a8", "#f0b8b6", "#e8c97a"],
	["#e0a888", "#f2d4a8", "#b8a8d0", "#8fb8d0"],
	["#9ec9a8", "#d4d8b8", "#e0a888", "#f0b8b6"],
	["#b8a8d0", "#d4b8b0", "#9cb8d0", "#e8c97a"],
];

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let width = 0;
let height = 0;
let dpr = 1;
let rafId: number | null = null;
let active = false;

let particles: Particle[] = [];
let anchors: Anchor[] = [];
let flashes: Flash[] = [];
let sparks: Spark[] = [];
let trails: Trail[] = [];

function pick<T>(list: readonly T[]): T {
	return list[Math.floor(Math.random() * list.length)];
}

function resize() {
	if (!canvas || !ctx) return;
	width = window.innerWidth;
	height = window.innerHeight;
	dpr = Math.min(window.devicePixelRatio || 1, 2);
	canvas.width = Math.floor(width * dpr);
	canvas.height = Math.floor(height * dpr);
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawStar(
	x: number,
	y: number,
	r: number,
	rotation: number,
	alpha: number,
	color: string,
) {
	if (!ctx) return;
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(rotation);
	ctx.globalAlpha = alpha;
	ctx.fillStyle = color;
	ctx.beginPath();
	ctx.moveTo(0, -r);
	ctx.quadraticCurveTo(r * 0.18, -r * 0.18, r, 0);
	ctx.quadraticCurveTo(r * 0.18, r * 0.18, 0, r);
	ctx.quadraticCurveTo(-r * 0.18, r * 0.18, -r, 0);
	ctx.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r);
	ctx.closePath();
	ctx.fill();
	ctx.restore();
}

function spawnInk(x: number, y: number) {
	if (!ctx) return;
	const colors = pick(PALETTES);
	const count = 10 + Math.floor(Math.random() * 5);

	flashes.push({
		x,
		y,
		maxR: 36 + Math.random() * 14,
		color: pick(colors),
		life: 1,
		decay: 0.055,
	});

	anchors.push({
		x,
		y,
		r: 2.2 + Math.random() * 0.8,
		color: pick(colors),
		life: 1,
		decay: 0.055,
	});

	const sparkCount = 4 + Math.floor(Math.random() * 3);
	for (let s = 0; s < sparkCount; s += 1) {
		const sa = Math.random() * Math.PI * 2;
		const ss = 0.6 + Math.random() * 1.4;
		sparks.push({
			x,
			y,
			vx: Math.cos(sa) * ss,
			vy: Math.sin(sa) * ss,
			drag: 0.94,
			r: 1 + Math.random() * 1.1,
			color: Math.random() > 0.4 ? "#fffef9" : pick(colors),
			phase: Math.random() * Math.PI * 2,
			freq: 0.22 + Math.random() * 0.16,
			life: 1,
			decay: 0.015 + Math.random() * 0.008,
		});
	}

	for (let i = 0; i < count; i += 1) {
		const angle = Math.random() * Math.PI * 2;
		const tier = Math.random();
		const speed =
			tier < 0.35
				? 1.1 + Math.random() * 1.1
				: tier < 0.8
					? 2.2 + Math.random() * 1.6
					: 3.8 + Math.random() * 1.4;
		particles.push({
			x,
			y,
			vx: Math.cos(angle) * speed,
			vy: Math.sin(angle) * speed,
			drag: 0.91 + Math.random() * 0.035,
			gravity: 0.015 + Math.random() * 0.015,
			rx: 5.5 + Math.random() * 7.5,
			ry: 0.95 + Math.random() * 0.95,
			angle,
			color: pick(colors),
			alpha: 0.82 + Math.random() * 0.18,
			life: 1,
			decay: 0.014 + Math.random() * 0.005,
			trailTick: 0,
			trailInterval: 3.2 + Math.random() * 2.8,
		});
	}

	if (!rafId) rafId = window.requestAnimationFrame(loop);
}

function loop() {
	if (!ctx) {
		rafId = null;
		return;
	}
	ctx.clearRect(0, 0, width, height);

	for (let fIdx = flashes.length - 1; fIdx >= 0; fIdx -= 1) {
		const f = flashes[fIdx];
		f.life -= f.decay;
		if (f.life <= 0) {
			flashes.splice(fIdx, 1);
			continue;
		}
		const cr = f.maxR * (0.35 + 0.65 * Math.pow(1 - f.life, 0.7));
		const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, cr);
		g.addColorStop(0, "rgba(255, 253, 248, 0.85)");
		g.addColorStop(0.45, f.color);
		g.addColorStop(1, "rgba(255, 255, 255, 0)");
		ctx.save();
		ctx.globalAlpha = f.life * 0.55;
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.arc(f.x, f.y, cr, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}

	for (let i = anchors.length - 1; i >= 0; i -= 1) {
		const a = anchors[i];
		a.life -= a.decay;
		if (a.life <= 0) {
			anchors.splice(i, 1);
			continue;
		}
		ctx.save();
		ctx.globalAlpha = a.life * 0.9;
		ctx.fillStyle = a.color;
		ctx.beginPath();
		ctx.arc(a.x, a.y, a.r * (0.5 + 0.5 * a.life), 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}

	for (let j = particles.length - 1; j >= 0; j -= 1) {
		const p = particles[j];
		p.vx *= p.drag;
		p.vy *= p.drag;
		p.vy += p.gravity;
		p.x += p.vx;
		p.y += p.vy;
		p.life -= p.decay;
		if (p.life <= 0) {
			particles.splice(j, 1);
			continue;
		}

		p.trailTick += 1;
		if (p.trailTick >= p.trailInterval) {
			p.trailTick = 0;
			const isStar = Math.random() < 0.18;
			const offAngle = Math.random() * Math.PI * 2;
			const offR = Math.random() * 1.8;
			trails.push({
				x: p.x + Math.cos(offAngle) * offR,
				y: p.y + Math.sin(offAngle) * offR,
				type: isStar ? "star" : "dot",
				r: isStar ? 2.4 + Math.random() * 2.2 : 0.7 + Math.random() * 0.8,
				rotation: Math.random() * Math.PI,
				spin: (Math.random() - 0.5) * 0.05,
				color: Math.random() < 0.25 ? "#fffef9" : p.color,
				alpha: 0.78 + Math.random() * 0.22,
				life: 1,
				decay: 0.04 + Math.random() * 0.025,
			});
		}

		const sp = Math.hypot(p.vx, p.vy);
		const st = Math.min(1.35, 0.75 + sp * 0.16);
		const el = Math.pow(p.life, 0.85);
		const drx = p.rx * st * (0.25 + 0.75 * el);
		const dry = p.ry * (0.45 + 0.55 * el);
		const da = sp > 0.08 ? Math.atan2(p.vy, p.vx) : p.angle;
		ctx.save();
		ctx.translate(p.x, p.y);
		ctx.rotate(da);
		ctx.globalAlpha = p.alpha * Math.pow(p.life, 0.92);
		ctx.fillStyle = p.color;
		ctx.beginPath();
		ctx.ellipse(0, 0, drx, dry, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.globalAlpha = p.alpha * Math.pow(p.life, 1.1) * 0.75;
		ctx.fillStyle = "#fffef9";
		ctx.beginPath();
		ctx.ellipse(0, 0, drx * 0.48, dry * 0.44, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}

	for (let t = trails.length - 1; t >= 0; t -= 1) {
		const tr = trails[t];
		tr.life -= tr.decay;
		tr.rotation += tr.spin;
		if (tr.life <= 0) {
			trails.splice(t, 1);
			continue;
		}
		const ease = Math.pow(tr.life, 0.9);
		if (tr.type === "star") {
			drawStar(
				tr.x,
				tr.y,
				tr.r * (0.4 + 0.6 * ease),
				tr.rotation,
				tr.alpha * ease,
				tr.color,
			);
		} else {
			ctx.save();
			ctx.globalAlpha = tr.alpha * ease;
			ctx.fillStyle = tr.color;
			ctx.beginPath();
			ctx.arc(tr.x, tr.y, tr.r * (0.5 + 0.5 * ease), 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		}
	}

	for (let k = sparks.length - 1; k >= 0; k -= 1) {
		const sk = sparks[k];
		sk.vx *= sk.drag;
		sk.vy *= sk.drag;
		sk.x += sk.vx;
		sk.y += sk.vy;
		sk.phase += sk.freq;
		sk.life -= sk.decay;
		if (sk.life <= 0) {
			sparks.splice(k, 1);
			continue;
		}
		const tw = 0.45 + 0.55 * Math.sin(sk.phase);
		ctx.save();
		ctx.globalAlpha = sk.life * tw * 0.9;
		ctx.fillStyle = sk.color;
		ctx.beginPath();
		ctx.arc(sk.x, sk.y, sk.r * (0.5 + 0.5 * sk.life), 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}

	if (
		particles.length > 0 ||
		anchors.length > 0 ||
		flashes.length > 0 ||
		sparks.length > 0 ||
		trails.length > 0
	) {
		rafId = window.requestAnimationFrame(loop);
	} else {
		ctx.clearRect(0, 0, width, height);
		rafId = null;
	}
}

function clearAll() {
	if (rafId !== null) {
		window.cancelAnimationFrame(rafId);
		rafId = null;
	}
	particles = [];
	anchors = [];
	flashes = [];
	sparks = [];
	trails = [];
	if (ctx) {
		ctx.clearRect(0, 0, width, height);
	}
}

function syncActive() {
	const flags = resolveFestivalFlags(BUILD_FESTIVAL_FLAGS);
	const mode = resolveEffectiveFestivalMode(
		flags,
		resolveSeasonalState().festivalMode,
	);
	const next = mode === "new-year";
	if (!next) clearAll();
	active = next;
}

function handlePointerDown(event: PointerEvent) {
	if (!active || !ctx) return;
	spawnInk(event.clientX, event.clientY);
}

onMount(() => {
	if (!canvas) return;
	ctx = canvas.getContext("2d");
	if (!ctx) return;

	resize();
	syncActive();
	const stopWatching = watchSeasonalDayChange(() => syncActive());
	window.addEventListener(FESTIVAL_SETTINGS_CHANGE_EVENT, syncActive);
	window.addEventListener("resize", resize);
	document.addEventListener("pointerdown", handlePointerDown, {
		passive: true,
	});

	return () => {
		stopWatching();
		window.removeEventListener(FESTIVAL_SETTINGS_CHANGE_EVENT, syncActive);
		window.removeEventListener("resize", resize);
		document.removeEventListener("pointerdown", handlePointerDown);
		clearAll();
	};
});
</script>

<canvas
	bind:this={canvas}
	class="new-year-click-canvas"
	aria-hidden="true"
></canvas>

<style>
	:global(.new-year-click-canvas) {
		position: fixed;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		z-index: 9999;
		background: transparent;
	}
</style>
