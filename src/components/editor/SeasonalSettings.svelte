<script lang="ts">
import { readStoredDevCredential } from "@utils/dev-auth-client";
import {
	clearFestivalPreview,
	emitFestivalSettingsChange,
	type FestivalFlags,
	type FestivalKey,
	normalizeFestivalFlags,
	readFestivalPreview,
	resolveEffectiveFestivalMode,
	resolveEffectiveSnowEnabled,
	writeFestivalPreview,
} from "@utils/festival-settings";
import {
	getBeijingDayText,
	getBeijingTimeText,
	getFestivalCountdown,
	resolveSeasonalState,
	watchSeasonalDayChange,
} from "@utils/seasonal-effects";
import { getDeveloperModeEnabled } from "@utils/setting-utils";
import { onMount } from "svelte";
import buildFlags from "../../data/festival.json";

type StatusKind = "info" | "success" | "error";

type Status = {
	kind: StatusKind;
	text: string;
};

// 构建期打包进来的手动开关配置，作为首屏默认值
const BUILD_FLAGS: FestivalFlags = {
	midAutumn: buildFlags.midAutumn,
	newYear: buildFlags.newYear,
	nationalDay: buildFlags.nationalDay,
	snow: buildFlags.snow,
	autoPlay: buildFlags.autoPlay,
	autoPlayAllPages: buildFlags.autoPlayAllPages,
};

let devEnabled = false;
let loading = true;
let saving = false;
let flags: FestivalFlags = { ...BUILD_FLAGS };
let remoteFlags: FestivalFlags = { ...BUILD_FLAGS };
let status: Status = { kind: "info", text: "" };
let previewActive = false;

// 右侧自动定时器状态
let state = resolveSeasonalState();
let timeText = getBeijingTimeText();
let countdownText = "";

$: dirty =
	flags.midAutumn !== remoteFlags.midAutumn ||
	flags.newYear !== remoteFlags.newYear ||
	flags.nationalDay !== remoteFlags.nationalDay ||
	flags.snow !== remoteFlags.snow ||
	flags.autoPlay !== remoteFlags.autoPlay ||
	flags.autoPlayAllPages !== remoteFlags.autoPlayAllPages;

// 开关展示的是「实际生效状态」：默认跟随右侧自动定时器，手动拨动后以手动覆盖为准
$: effectiveFestivalMode = resolveEffectiveFestivalMode(
	flags,
	state.festivalMode,
);
$: snowSwitchOn = resolveEffectiveSnowEnabled(flags, state.snowEnabled);
$: hasManualOverride =
	flags.midAutumn !== null ||
	flags.newYear !== null ||
	flags.nationalDay !== null ||
	flags.snow !== null;

$: festivalText = state.festival
	? `${state.festival.window.label}（${state.festival.relation}）`
	: "无";
$: festivalDisplay = countdownText
	? `${festivalText} · ${countdownText}`
	: festivalText;
$: snowText = state.snowEnabled ? "显示" : "隐藏";

function describeFlags(value: FestivalFlags): string {
	const parts: string[] = [];
	const describeOverride = (name: string, flag: boolean | null) => {
		if (flag === true) parts.push(`${name}开`);
		else if (flag === false) parts.push(`${name}关`);
	};
	describeOverride("中秋", value.midAutumn);
	describeOverride("春节", value.newYear);
	describeOverride("国庆", value.nationalDay);
	describeOverride("飘雪", value.snow);
	const mode =
		parts.length > 0
			? `手动覆盖：${parts.join("、")}`
			: "全部跟随自动定时器";
	if (!value.autoPlay) return mode;
	return `${mode}（自动播放：${value.autoPlayAllPages ? "所有页面" : "仅主页"}）`;
}

function refreshPreviewState() {
	previewActive = readFestivalPreview() !== null;
}

function setStatus(kind: StatusKind, text: string) {
	status = { kind, text };
}

// 三个节日互斥：开启一个会清掉另外两个的手动覆盖；再点一下当前开启的节日 = 手动强制关闭
function toggleFestival(key: FestivalKey) {
	const modeOfKey =
		key === "midAutumn"
			? "mid-autumn"
			: key === "newYear"
				? "new-year"
				: "national-day";
	if (effectiveFestivalMode === modeOfKey) {
		flags = { ...flags, [key]: false };
		return;
	}
	flags = {
		...flags,
		midAutumn: key === "midAutumn" ? true : null,
		newYear: key === "newYear" ? true : null,
		nationalDay: key === "nationalDay" ? true : null,
	};
}

// 飘雪开关同步实际状态：开着点一下 = 手动强制关闭，关着点一下 = 手动强制开启
function toggleSnow() {
	flags = { ...flags, snow: snowSwitchOn ? false : true };
}

// 清除所有手动覆盖，四个效果重新交回自动定时器
function restoreAuto() {
	flags = {
		...flags,
		midAutumn: null,
		newYear: null,
		nationalDay: null,
		snow: null,
	};
}

// 进站自动播放：独立开关，随便什么时候都能拨
function toggleAutoPlay() {
	flags = { ...flags, autoPlay: !flags.autoPlay };
}

// 自动播放范围：关 = 只在主页播，开 = 所有页面都播
function toggleAutoPlayAllPages() {
	flags = { ...flags, autoPlayAllPages: !flags.autoPlayAllPages };
}

async function readResponseFlags(response: Response) {
	const data = (await response.json().catch(() => null)) as {
		ok?: boolean;
		message?: string;
		flags?: unknown;
		deployed?: boolean;
	} | null;
	const parsed = data?.flags ? normalizeFestivalFlags(data.flags) : null;
	return { data, parsed };
}

async function loadRemote() {
	const credential = readStoredDevCredential();
	if (!credential) {
		loading = false;
		setStatus("error", "没找到开发者口令，请重新解锁");
		return;
	}
	try {
		const response = await fetch(
			`/api/dev/festival?devCodeHash=${encodeURIComponent(credential)}`,
			{ headers: { Accept: "application/json" } },
		);
		const { data, parsed } = await readResponseFlags(response);
		if (!response.ok || !data?.ok || !parsed) {
			setStatus("error", data?.message || `读取失败（${response.status}）`);
			return;
		}
		remoteFlags = parsed;
		flags = { ...parsed };
		setStatus("info", `线上：${describeFlags(parsed)}`);
	} catch {
		setStatus("error", "读取失败，请检查网络");
	} finally {
		loading = false;
	}
}

async function save() {
	const credential = readStoredDevCredential();
	if (!credential) {
		setStatus("error", "没找到开发者口令，请重新解锁");
		return;
	}
	saving = true;
	try {
		const response = await fetch("/api/dev/festival", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ ...flags, devCodeHash: credential }),
		});
		const { data, parsed } = await readResponseFlags(response);
		if (!response.ok || !data?.ok || !parsed) {
			setStatus("error", data?.message || `保存失败（${response.status}）`);
			return;
		}

		remoteFlags = parsed;
		flags = { ...parsed };
		// 先在本机即时生效，访客等部署完成
		writeFestivalPreview(parsed);
		emitFestivalSettingsChange();
		refreshPreviewState();

		if (data.deployed) {
			setStatus("success", "已提交，全站约 1~2 分钟后生效");
		} else {
			setStatus("success", "已保存到本地（未触发部署）");
		}
	} catch {
		setStatus("error", "保存失败，请检查网络");
	} finally {
		saving = false;
	}
}

function clearPreview() {
	clearFestivalPreview();
	emitFestivalSettingsChange();
	refreshPreviewState();
	setStatus("info", "已清除本机预览");
}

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
	refreshPreviewState();
	updateClock(new Date());
	const timeTimer = window.setInterval(() => {
		updateClock(new Date());
	}, 1000);
	// 页面开着跨过北京时间零点时，刷新状态显示
	const stopWatching = watchSeasonalDayChange((next) => {
		state = next;
		updateClock(new Date());
	});
	if (devEnabled) {
		void loadRemote();
	} else {
		loading = false;
	}
	return () => {
		stopWatching();
		window.clearInterval(timeTimer);
	};
});
</script>

<div class="card-base seasonal-settings onload-animation">
	<h2 class="seasonal-title">季节效果</h2>
	<p class="seasonal-hint">
		左侧手动开关会覆盖右侧的自动判定；手动开关全部关闭时，由浏览器按北京时间自动开启/关闭。
	</p>

	{#if !devEnabled}
		<p class="seasonal-hint">请先在「背景设置」面板输入口令解锁开发者模式。</p>
	{:else}
		<div class="seasonal-columns">
			<!-- 左：手动开关 -->
			<section class="seasonal-col">
				<h3 class="seasonal-col-title">手动开关</h3>
				<p class="seasonal-hint">
					开关展示当前实际生效状态：未手动拨动时跟随右侧自动定时器，手动拨动后会覆盖自动结果。三个节日互斥，飘雪独立。
				</p>

				<div class="seasonal-list">
					<div class="seasonal-row">
						<span class="seasonal-name">中秋效果 🌕</span>
						<button
							type="button"
							class="seasonal-switch"
							class:is-on={effectiveFestivalMode === "mid-autumn"}
							role="switch"
							aria-checked={effectiveFestivalMode === "mid-autumn"}
							aria-label="中秋效果"
							disabled={loading || saving}
							on:click={() => toggleFestival("midAutumn")}
						>
							<span class="seasonal-switch-knob"></span>
						</button>
					</div>

					<div class="seasonal-row">
						<span class="seasonal-name">春节效果 🏮</span>
						<button
							type="button"
							class="seasonal-switch"
							class:is-on={effectiveFestivalMode === "new-year"}
							role="switch"
							aria-checked={effectiveFestivalMode === "new-year"}
							aria-label="春节效果"
							disabled={loading || saving}
							on:click={() => toggleFestival("newYear")}
						>
							<span class="seasonal-switch-knob"></span>
						</button>
					</div>

					<div class="seasonal-row">
						<span class="seasonal-name">国庆效果 🌼</span>
						<button
							type="button"
							class="seasonal-switch"
							class:is-on={effectiveFestivalMode === "national-day"}
							role="switch"
							aria-checked={effectiveFestivalMode === "national-day"}
							aria-label="国庆效果"
							disabled={loading || saving}
							on:click={() => toggleFestival("nationalDay")}
						>
							<span class="seasonal-switch-knob"></span>
						</button>
					</div>

					<div class="seasonal-row">
						<span class="seasonal-name">飘雪效果 ❄️</span>
						<button
							type="button"
							class="seasonal-switch"
							class:is-on={snowSwitchOn}
							role="switch"
							aria-checked={snowSwitchOn}
							aria-label="飘雪效果"
							disabled={loading || saving}
							on:click={toggleSnow}
						>
							<span class="seasonal-switch-knob"></span>
						</button>
					</div>
				</div>

				<div class="seasonal-list">
					<div class="seasonal-row">
						<span class="seasonal-name">进站自动播放</span>
						<button
							type="button"
							class="seasonal-switch"
							class:is-on={flags.autoPlay}
							role="switch"
							aria-checked={flags.autoPlay}
							aria-label="进站自动播放"
							disabled={loading || saving}
							on:click={toggleAutoPlay}
						>
							<span class="seasonal-switch-knob"></span>
						</button>
					</div>

					<div class="seasonal-row">
						<span class="seasonal-name">所有页面都播</span>
						<button
							type="button"
							class="seasonal-switch"
							class:is-on={flags.autoPlayAllPages}
							role="switch"
							aria-checked={flags.autoPlayAllPages}
							aria-label="所有页面都自动播放"
							disabled={loading || saving || !flags.autoPlay}
							on:click={toggleAutoPlayAllPages}
						>
							<span class="seasonal-switch-knob"></span>
						</button>
					</div>
				</div>

				<p class="seasonal-hint">
					关掉「所有页面都播」时，只有主页进站会自动播放（春节这类全站挂灯笼的效果建议打开）。
				</p>

				<div class="seasonal-actions">
					<button
						class="seasonal-btn seasonal-btn-primary"
						type="button"
						disabled={loading || saving || !dirty}
						on:click={save}
					>
						{saving ? "保存中…" : "保存并部署"}
					</button>
					{#if hasManualOverride}
						<button
							class="seasonal-btn"
							type="button"
							disabled={loading || saving}
							on:click={restoreAuto}
						>
							恢复自动
						</button>
					{/if}
					{#if previewActive}
						<button
							class="seasonal-btn"
							type="button"
							disabled={saving}
							on:click={clearPreview}
						>
							清除本机预览
						</button>
					{/if}
				</div>

				{#if status.text}
					<p
						class="seasonal-status"
						class:is-error={status.kind === "error"}
						class:is-success={status.kind === "success"}
					>
						{status.text}
					</p>
				{/if}
			</section>

			<!-- 右：自动定时器 -->
			<section class="seasonal-col">
				<h3 class="seasonal-col-title">自动定时器</h3>
				<p class="seasonal-hint">
					只按浏览器实时北京时间判定，不受左侧手动开关影响。
				</p>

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
			</section>
		</div>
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

	.seasonal-columns {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
		margin-top: 0.75rem;
	}

	.seasonal-col {
		min-width: 0;
		padding: 0.85rem 1rem;
		border: 1px dashed rgba(100, 116, 139, 0.35);
		border-radius: 0.75rem;
	}

	.seasonal-col-title {
		font-size: 0.9375rem;
		font-weight: 700;
		color: #1f2937;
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

	/* 胶囊开关：颜色跟随主题色 */
	.seasonal-switch {
		position: relative;
		flex: none;
		width: 2.6rem;
		height: 1.45rem;
		padding: 0;
		border: none;
		border-radius: 9999px;
		background-color: var(--btn-regular-bg-hover);
		cursor: pointer;
		transition: background-color 0.2s ease;
	}

	.seasonal-switch.is-on {
		background-color: var(--primary);
	}

	.seasonal-switch:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.seasonal-switch-knob {
		position: absolute;
		top: 0.175rem;
		left: 0.175rem;
		width: 1.1rem;
		height: 1.1rem;
		border-radius: 9999px;
		background-color: #fff;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28);
		transition: transform 0.2s ease;
	}

	.seasonal-switch.is-on .seasonal-switch-knob {
		transform: translateX(1.15rem);
	}

	.seasonal-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.9rem;
	}

	.seasonal-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.5rem 1.05rem;
		line-height: 1;
		border: 1px solid var(--primary);
		border-radius: 12px;
		background-color: var(--btn-regular-bg);
		color: var(--btn-content);
		font-size: 0.8125rem;
		font-weight: 700;
		cursor: pointer;
		transition:
			transform 0.2s ease,
			background-color 0.2s ease,
			filter 0.2s ease,
			opacity 0.2s ease;
	}

	.seasonal-btn:hover:not(:disabled) {
		background-color: var(--btn-regular-bg-hover);
		transform: translateY(-1px);
	}

	.seasonal-btn:disabled {
		opacity: 0.55;
		filter: saturate(0.75);
		cursor: not-allowed;
	}

	.seasonal-btn-primary {
		background-color: var(--primary);
		color: #fff;
		box-shadow: 0 8px 20px
			color-mix(in oklab, var(--primary) 22%, transparent);
	}

	.seasonal-btn-primary:hover:not(:disabled) {
		background-color: var(--primary);
		filter: brightness(1.05);
	}

	.seasonal-status {
		margin-top: 0.75rem;
		font-size: 0.8125rem;
		line-height: 1.5;
		color: rgba(31, 41, 55, 0.72);
	}

	.seasonal-status.is-error {
		color: #dc2626;
	}

	.seasonal-status.is-success {
		color: #16a34a;
	}

	@media (max-width: 767px) {
		.seasonal-columns {
			grid-template-columns: 1fr;
		}
	}

	:global(.dark) .seasonal-title,
	:global(.dark) .seasonal-col-title,
	:global(.dark) .seasonal-name {
		color: #f3f4f6;
	}

	:global(.dark) .seasonal-hint,
	:global(.dark) .seasonal-value {
		color: rgba(243, 244, 246, 0.66);
	}

	:global(.dark) .seasonal-col {
		border-color: rgba(148, 163, 184, 0.3);
	}

	:global(.dark) .seasonal-row + .seasonal-row {
		border-top-color: rgba(148, 163, 184, 0.3);
	}

	:global(.dark) .seasonal-status {
		color: rgba(243, 244, 246, 0.72);
	}

	:global(.dark) .seasonal-status.is-error {
		color: #f87171;
	}

	:global(.dark) .seasonal-status.is-success {
		color: #4ade80;
	}
</style>
