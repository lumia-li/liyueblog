<script lang="ts">
import {
	getBeijingDayText,
	getBeijingTimeText,
	getFestivalCountdown,
	resolveSeasonalState,
	watchSeasonalDayChange,
} from "@utils/seasonal-effects";
import { getDeveloperModeEnabled } from "@utils/setting-utils";
import { onMount } from "svelte";

let devEnabled = false;
let state = resolveSeasonalState();
let timeText = getBeijingTimeText();
let countdownText = "";

function pad2(value: number): string {
	return String(value).padStart(2, "0");
}

function formatRemaining(remainingMs: number): string {
	const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
	const days = Math.floor(totalSeconds / 86400);
	const hours = Math.floor((totalSeconds % 86400) / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;
	const clock = `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
	return days > 0 ? `${days}天 ${clock}` : clock;
}

function updateClock(now: Date) {
	timeText = getBeijingTimeText(now);
	if (state.dayText !== getBeijingDayText(now)) {
		state = resolveSeasonalState(now);
	}
	const countdown = getFestivalCountdown(now);
	if (!countdown) {
		countdownText = "";
		return;
	}
	const prefix =
		countdown.kind === "start" ? `距${countdown.label}开始` : "距结束";
	countdownText = `${prefix} ${formatRemaining(countdown.targetMs - now.getTime())}`;
}

onMount(() => {
	devEnabled = getDeveloperModeEnabled();
	state = resolveSeasonalState();
	updateClock(new Date());
	const timeTimer = window.setInterval(() => {
		updateClock(new Date());
	}, 1000);
	// 页面开着跨过北京时间零点时，刷新状态显示
	const stopWatching = watchSeasonalDayChange((next) => {
		state = next;
		updateClock(new Date());
	});
	return () => {
		stopWatching();
		window.clearInterval(timeTimer);
	};
});

$: festivalText = state.festival
	? `${state.festival.window.label}（${state.festival.relation}）`
	: "无";
$: festivalDisplay = countdownText
	? `${festivalText} · ${countdownText}`
	: festivalText;
$: snowText = state.snowEnabled ? "显示" : "隐藏";
</script>

<div class="card-base seasonal-settings onload-animation">
	<h2 class="seasonal-title">季节效果</h2>
	<p class="seasonal-hint">
		所有季节效果完全由浏览器按北京时间日历实时判断：到点自动开启，过点自动关闭，没有任何手动开关。
	</p>

	{#if !devEnabled}
		<p class="seasonal-hint">请先在「背景设置」面板输入口令解锁开发者模式。</p>
	{:else}
		<div class="seasonal-list">
			<div class="seasonal-row">
				<span class="seasonal-name">北京时间今天</span>
				<span class="seasonal-value">{state.dayText} {timeText}</span>
			</div>
			<div class="seasonal-row">
				<span class="seasonal-name">节日效果</span>
				<span class="seasonal-value">{festivalDisplay}</span>
			</div>
			<div class="seasonal-row">
				<span class="seasonal-name">飘雪</span>
				<span class="seasonal-value">{snowText}</span>
			</div>
		</div>

		<p class="seasonal-hint">
			生效窗口：中秋（农历八月十五，节前 1 天 ~ 节后 3 天）、春节（农历正月初一，节前 1 天 ~ 节后 7 天）、国庆（10 月 1 日，节前 1 天 ~ 节后 6 天）、飘雪（12 月 21 日 ~ 次年 1 月 3 日）。
		</p>
	{/if}
</div>

<style lang="css">
	.seasonal-settings {
		padding: 1rem 1.25rem;
		border-radius: 0.75rem;
	}

	.seasonal-title {
		font-size: 1.0625rem;
		font-weight: 700;
		color: #1f2937;
	}

	.seasonal-hint {
		margin-top: 0.4rem;
		font-size: 0.8125rem;
		line-height: 1.5;
		color: rgba(31, 41, 55, 0.62);
	}

	.seasonal-list {
		margin-top: 0.6rem;
	}

	.seasonal-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.55rem 0;
	}

	.seasonal-row + .seasonal-row {
		border-top: 1px dashed rgba(100, 116, 139, 0.35);
	}

	.seasonal-name {
		font-size: 0.9375rem;
		font-weight: 600;
		color: #1f2937;
	}

	.seasonal-value {
		font-size: 0.8125rem;
		line-height: 1.5;
		text-align: right;
		color: rgba(31, 41, 55, 0.72);
	}

	:global(.dark) .seasonal-title,
	:global(.dark) .seasonal-name {
		color: #f3f4f6;
	}

	:global(.dark) .seasonal-hint,
	:global(.dark) .seasonal-value {
		color: rgba(243, 244, 246, 0.66);
	}

	:global(.dark) .seasonal-row + .seasonal-row {
		border-top-color: rgba(148, 163, 184, 0.3);
	}
</style>
