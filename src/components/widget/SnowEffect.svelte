<script lang="ts">
import {
	FESTIVAL_SETTINGS_CHANGE_EVENT,
	type FestivalFlags,
	resolveEffectiveSnowEnabled,
	resolveFestivalFlags,
} from "@utils/festival-settings";
import {
	resolveSeasonalState,
	watchSeasonalDayChange,
} from "@utils/seasonal-effects";
import { onMount } from "svelte";
import festivalConfig from "../../data/festival.json";

const BUILD_FESTIVAL_FLAGS: FestivalFlags = {
	midAutumn: festivalConfig.midAutumn,
	newYear: festivalConfig.newYear,
	nationalDay: festivalConfig.nationalDay,
	snow: festivalConfig.snow,
	autoPlay: festivalConfig.autoPlay,
	autoPlayAllPages: festivalConfig.autoPlayAllPages,
};

type Snowflake = {
	opacity: number;
	size: number;
	speed: number;
	wind: number;
	x: number;
	y: number;
};

const FLAKE_COUNT = 150;

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let snowflakes: Snowflake[] = [];
let animationFrame: number | null = null;
let enabled = false;
let width = 0;
let height = 0;

function createFlake(): Snowflake {
	return {
		opacity: Math.random() * 0.7 + 0.3,
		size: Math.random() * 3 + 1,
		speed: Math.random() * 2 + 1,
		wind: Math.random() * 0.5 - 0.25,
		x: Math.random() * width,
		y: Math.random() * -height,
	};
}

function measureCanvas(): boolean {
	if (!canvas) return false;
	const rect = canvas.getBoundingClientRect();
	const nextWidth = Math.round(rect.width);
	const nextHeight = Math.round(rect.height);
	if (!nextWidth || !nextHeight) return false;
	if (width > 0 && height > 0) {
		const scaleX = nextWidth / width;
		const scaleY = nextHeight / height;
		for (const flake of snowflakes) {
			flake.x *= scaleX;
			flake.y *= scaleY;
		}
	}
	width = nextWidth;
	height = nextHeight;
	canvas.width = width;
	canvas.height = height;
	return true;
}

function draw() {
	if (!ctx || !enabled) return;
	ctx.clearRect(0, 0, width, height);

	for (let i = 0; i < snowflakes.length; i += 1) {
		const flake = snowflakes[i];
		ctx.beginPath();
		ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
		ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
		ctx.fill();

		flake.y += flake.speed;
		flake.x += flake.wind;

		if (flake.y > height) {
			flake.x = Math.random() * width;
			flake.y = Math.random() * -20;
		}
		if (flake.x < 0) flake.x = width;
		else if (flake.x > width) flake.x = 0;
	}

	animationFrame = window.requestAnimationFrame(draw);
}

function start() {
	if (enabled || !ctx) return;
	if (!measureCanvas()) return;
	enabled = true;
	if (snowflakes.length === 0) {
		snowflakes = Array.from({ length: FLAKE_COUNT }, () => createFlake());
	}
	animationFrame = window.requestAnimationFrame(draw);
}

function stop() {
	if (!enabled) return;
	enabled = false;
	if (animationFrame !== null) {
		window.cancelAnimationFrame(animationFrame);
		animationFrame = null;
	}
	if (ctx) {
		ctx.clearRect(0, 0, width, height);
	}
}

function handleResize() {
	if (!enabled) return;
	measureCanvas();
}

function isSnowEnabled(autoEnabled: boolean): boolean {
	return resolveEffectiveSnowEnabled(
		resolveFestivalFlags(BUILD_FESTIVAL_FLAGS),
		autoEnabled,
	);
}

function syncSnow(autoEnabled = resolveSeasonalState().snowEnabled) {
	if (isSnowEnabled(autoEnabled)) {
		start();
	} else {
		stop();
	}
}

onMount(() => {
	if (!canvas) return;
	ctx = canvas.getContext("2d");
	if (!ctx) return;

	syncSnow();
	const stopWatching = watchSeasonalDayChange((state) => {
		syncSnow(state.snowEnabled);
	});
	const handleSettingsChange = () => syncSnow();
	window.addEventListener(
		FESTIVAL_SETTINGS_CHANGE_EVENT,
		handleSettingsChange,
	);
	window.addEventListener("resize", handleResize);

	return () => {
		stopWatching();
		window.removeEventListener(
			FESTIVAL_SETTINGS_CHANGE_EVENT,
			handleSettingsChange,
		);
		stop();
		window.removeEventListener("resize", handleResize);
	};
});
</script>

<canvas
	bind:this={canvas}
	class="winter-snow-canvas"
	class:active={enabled}
	aria-hidden="true"
></canvas>

<style>
	:global(.winter-snow-canvas) {
		position: fixed;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		opacity: 0;
		transition: opacity 400ms ease-out;
		z-index: -1;
	}

	:global(.winter-snow-canvas.active) {
		opacity: 1;
	}
</style>
