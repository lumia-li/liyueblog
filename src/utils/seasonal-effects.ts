export type FestivalKey = "midAutumn" | "newYear" | "nationalDay";

export type FestivalMode = "mid-autumn" | "new-year" | "national-day" | "none";

export type FestivalWindow = {
	key: FestivalKey;
	mode: Exclude<FestivalMode, "none">;
	label: string;
	lunar?: { month: number; day: number };
	solar?: { month: number; day: number };
	beforeDays: number;
	afterDays: number;
};

export const FESTIVALS: readonly FestivalWindow[] = [
	{
		key: "newYear",
		mode: "new-year",
		label: "春节",
		lunar: { month: 1, day: 1 },
		beforeDays: 1,
		afterDays: 7,
	},
	{
		key: "midAutumn",
		mode: "mid-autumn",
		label: "中秋",
		lunar: { month: 8, day: 15 },
		beforeDays: 1,
		afterDays: 3,
	},
	{
		key: "nationalDay",
		mode: "national-day",
		label: "国庆",
		solar: { month: 10, day: 1 },
		beforeDays: 1,
		afterDays: 6,
	},
];

export const SNOW_SEASON = {
	label: "飘雪",
	start: { month: 12, day: 21 },
	end: { month: 1, day: 3 },
} as const;

const TIME_ZONE = "Asia/Shanghai";

/**
 * ICU 内置农历与官方农历存在差异的年份校正（键为节日当天的公历年份）。
 * Intl 的 en-u-ca-chinese 用的是自己的天文推算，个别年份会和官方农历差一天：
 * - 2027 年春节：ICU 算成 2 月 7 日，官方为 2 月 6 日
 * - 2030 年春节：ICU 算成 2 月 2 日，官方为 2 月 3 日
 * 表里有记录的年份直接按公历日期匹配，其余年份仍走 Intl 农历换算。
 */
const LUNAR_FESTIVAL_DATE_OVERRIDES: Partial<
	Record<FestivalKey, Record<number, string>>
> = {
	newYear: {
		2027: "2027-02-06",
		2030: "2030-02-03",
	},
};

export type ActiveFestival = {
	window: FestivalWindow;
	offset: number;
	relation: string;
};

export type SeasonalState = {
	dayText: string;
	festival: ActiveFestival | null;
	festivalMode: FestivalMode;
	festivalLabel: string | null;
	festivalRelation: string | null;
	snowEnabled: boolean;
};

export function getBeijingDayText(now: Date = new Date()): string {
	try {
		const parts = new Intl.DateTimeFormat("en-CA", {
			timeZone: TIME_ZONE,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
		}).formatToParts(now);
		const pick = (type: string) =>
			parts.find((part) => part.type === type)?.value ?? "";
		const year = pick("year");
		const month = pick("month");
		const day = pick("day");
		if (year && month && day) return `${year}-${month}-${day}`;
	} catch {
		// 环境不支持 Intl / 该时区时走下面的 UTC+8 兜底
	}
	// 北京时间固定 UTC+8 且无夏令时，直接偏移后取 UTC 日期
	const beijing = new Date(now.getTime() + 8 * 60 * 60 * 1000);
	return beijing.toISOString().slice(0, 10);
}

/** 北京时间当前时分秒，格式 HH:MM:SS */
export function getBeijingTimeText(now: Date = new Date()): string {
	try {
		const parts = new Intl.DateTimeFormat("en-GB", {
			timeZone: TIME_ZONE,
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hourCycle: "h23",
		}).formatToParts(now);
		const pick = (type: string) =>
			parts.find((part) => part.type === type)?.value ?? "";
		const hour = pick("hour");
		const minute = pick("minute");
		const second = pick("second");
		if (hour && minute && second) return `${hour}:${minute}:${second}`;
	} catch {
		// 环境不支持 Intl / 该时区时走下面的 UTC+8 兜底
	}
	const beijing = new Date(now.getTime() + 8 * 60 * 60 * 1000);
	return beijing.toISOString().slice(11, 19);
}

function addDays(dayText: string, days: number): string {
	const [year, month, day] = dayText.split("-").map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));
	date.setUTCDate(date.getUTCDate() + days);
	return date.toISOString().slice(0, 10);
}

let chineseMonthDayFormatter: Intl.DateTimeFormat | null | undefined;

function getChineseMonthDayFormatter(): Intl.DateTimeFormat | null {
	if (chineseMonthDayFormatter !== undefined) return chineseMonthDayFormatter;
	try {
		chineseMonthDayFormatter = new Intl.DateTimeFormat("en-u-ca-chinese", {
			timeZone: TIME_ZONE,
			month: "numeric",
			day: "numeric",
		});
	} catch {
		chineseMonthDayFormatter = null;
	}
	return chineseMonthDayFormatter;
}

function lunarMonthDayOf(
	dayText: string,
): { month: number; day: number } | null {
	const formatter = getChineseMonthDayFormatter();
	if (!formatter) return null;
	try {
		const date = new Date(`${dayText}T12:00:00+08:00`);
		if (Number.isNaN(date.getTime())) return null;
		const parts = formatter.formatToParts(date);
		const month = Number(
			parts.find((part) => part.type === "month")?.value,
		);
		const day = Number(parts.find((part) => part.type === "day")?.value);
		if (!Number.isFinite(month) || !Number.isFinite(day)) return null;
		return { month, day };
	} catch {
		// Intl 不可用或农历解析失败时返回 null，让调用方跳过农历匹配
		return null;
	}
}

function solarMonthDayOf(dayText: string): { month: number; day: number } {
	const [, month, day] = dayText.split("-").map(Number);
	return { month, day };
}

/** 判断某天的公历日期是否正好是该节日的目标日（含官方日期校正） */
function matchesFestivalTarget(
	dayText: string,
	window: FestivalWindow,
): boolean {
	if (window.solar) {
		const current = solarMonthDayOf(dayText);
		return (
			current.month === window.solar.month &&
			current.day === window.solar.day
		);
	}
	if (!window.lunar) return false;
	const year = Number(dayText.slice(0, 4));
	const override = LUNAR_FESTIVAL_DATE_OVERRIDES[window.key]?.[year];
	if (override) return dayText === override;
	const current = lunarMonthDayOf(dayText);
	return (
		current !== null &&
		current.month === window.lunar.month &&
		current.day === window.lunar.day
	);
}

export function findActiveFestival(dayText: string): ActiveFestival | null {
	let hit: { window: FestivalWindow; offset: number; distance: number } | null =
		null;
	for (const window of FESTIVALS) {
		if (!window.lunar && !window.solar) continue;
		for (
			let offset = -window.afterDays;
			offset <= window.beforeDays;
			offset += 1
		) {
			const day = addDays(dayText, offset);
			if (!matchesFestivalTarget(day, window)) continue;
			const distance = Math.abs(offset);
			if (!hit || distance < hit.distance) {
				hit = { window, offset, distance };
			}
		}
	}
	if (!hit) return null;
	const relation =
		hit.offset === 0
			? "节日当天"
			: hit.offset > 0
				? `节前 ${hit.offset} 天`
				: `节后 ${-hit.offset} 天`;
	return { window: hit.window, offset: hit.offset, relation };
}

export function isSnowSeason(dayText: string): boolean {
	const { month, day } = solarMonthDayOf(dayText);
	const current = month * 100 + day;
	const start = SNOW_SEASON.start.month * 100 + SNOW_SEASON.start.day;
	const end = SNOW_SEASON.end.month * 100 + SNOW_SEASON.end.day;
	return start <= end
		? current >= start && current <= end
		: current >= start || current <= end;
}

/** 某时刻按北京时间是否正好落在该节日的当天（与自动开关注册同一套校正） */
export function isFestivalDay(now: Date, key: FestivalKey): boolean {
	const window = getFestivalWindow(key);
	if (!window) return false;
	return matchesFestivalTarget(getBeijingDayText(now), window);
}

export function getFestivalWindow(key: FestivalKey): FestivalWindow | null {
	return FESTIVALS.find((window) => window.key === key) ?? null;
}

export function resolveFestivalMode(key: FestivalKey | null): FestivalMode {
	if (!key) return "none";
	return getFestivalWindow(key)?.mode ?? "none";
}

export function watchSeasonalDayChange(
	onChange: (state: SeasonalState) => void,
	intervalMs = 30_000,
): () => void {
	let lastDay = getBeijingDayText();
	const check = () => {
		const state = resolveSeasonalState();
		if (state.dayText !== lastDay) {
			lastDay = state.dayText;
			onChange(state);
		}
	};
	const timer = window.setInterval(check, intervalMs);
	window.addEventListener("focus", check);
	window.addEventListener("pageshow", check);
	document.addEventListener("visibilitychange", check);
	return () => {
		window.clearInterval(timer);
		window.removeEventListener("focus", check);
		window.removeEventListener("pageshow", check);
		document.removeEventListener("visibilitychange", check);
	};
}

export function resolveSeasonalState(now: Date = new Date()): SeasonalState {
	const dayText = getBeijingDayText(now);
	const festival = findActiveFestival(dayText);
	return {
		dayText,
		festival,
		festivalMode: festival?.window.mode ?? "none",
		festivalLabel: festival?.window.label ?? null,
		festivalRelation: festival?.relation ?? null,
		snowEnabled: isSnowSeason(dayText),
	};
}

export type FestivalCountdown = {
	/** start = 距下一个节日效果开始；end = 距当前节日效果结束 */
	kind: "start" | "end";
	label: string;
	/** 切换发生的时刻（北京时间零点）的毫秒时间戳 */
	targetMs: number;
};

/** 北京时间某天零点的毫秒时间戳 */
function beijingDayStartMs(dayText: string): number {
	const [year, month, day] = dayText.split("-").map(Number);
	return Date.UTC(year, month - 1, day) - 8 * 60 * 60 * 1000;
}

function computeFestivalCountdown(dayText: string): FestivalCountdown | null {
	const active = findActiveFestival(dayText);
	if (active) {
		const festivalDay = addDays(dayText, active.offset);
		const lastActiveDay = addDays(festivalDay, active.window.afterDays);
		return {
			kind: "end",
			label: active.window.label,
			targetMs: beijingDayStartMs(addDays(lastActiveDay, 1)),
		};
	}
	// 当前没有任何节日：向后逐天找第一个进入窗口的日子（窗口开始日 = 节日当天 - beforeDays）
	for (let i = 1; i <= 400; i += 1) {
		const day = addDays(dayText, i);
		for (const window of FESTIVALS) {
			if (!matchesFestivalTarget(day, window)) continue;
			const startDay = addDays(day, -window.beforeDays);
			return {
				kind: "start",
				label: window.label,
				targetMs: beijingDayStartMs(startDay),
			};
		}
	}
	return null;
}

let festivalCountdownCache: {
	dayText: string;
	value: FestivalCountdown | null;
} | null = null;

/** 当前时刻的节日切换倒计时（按北京时间零点切换，结果按天缓存） */
export function getFestivalCountdown(
	now: Date = new Date(),
): FestivalCountdown | null {
	const dayText = getBeijingDayText(now);
	if (!festivalCountdownCache || festivalCountdownCache.dayText !== dayText) {
		festivalCountdownCache = {
			dayText,
			value: computeFestivalCountdown(dayText),
		};
	}
	return festivalCountdownCache.value;
}
