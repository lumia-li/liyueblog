// 季节效果手动开关配置
// - 全站生效的开关值存在仓库里的 src/data/festival.json（构建时打包进静态页）
// - 站内开发者控制台 /dev 保存后会提交该文件并触发重新部署
// - 保存的同时写一份本机预览，让自己立刻看到效果，等部署完成后自动清理
// - 效果开关是三态：true = 手动强制开启，false = 手动强制关闭，null = 跟随自动定时器
import type { FestivalMode } from "@utils/seasonal-effects";

export type FestivalKey = "midAutumn" | "newYear" | "nationalDay";

/** 单个效果的覆盖值：true = 强制开，false = 强制关，null = 跟随自动定时器 */
export type FestivalOverride = boolean | null;

export type FestivalFlags = {
	midAutumn: FestivalOverride;
	newYear: FestivalOverride;
	nationalDay: FestivalOverride;
	snow: FestivalOverride;
	/** 进入网站就自动播放当前的节日效果（不用手动触发按钮） */
	autoPlay: boolean;
	/** 自动播放的页面范围：false = 只在主页，true = 任何页面进站都播 */
	autoPlayAllPages: boolean;
};

/** 全部配置字段：用于「按字段合并」与「整体比较」，新增字段时只改这一处 */
const FESTIVAL_FLAG_KEYS: readonly (keyof FestivalFlags)[] = [
	"midAutumn",
	"newYear",
	"nationalDay",
	"snow",
	"autoPlay",
	"autoPlayAllPages",
];

const FESTIVAL_OVERRIDE_KEYS: readonly (keyof FestivalFlags)[] = [
	"midAutumn",
	"newYear",
	"nationalDay",
	"snow",
];

const FESTIVAL_SWITCH_KEYS: readonly (keyof FestivalFlags)[] = [
	"autoPlay",
	"autoPlayAllPages",
];

/** 仓库里节日配置文件的路径（构建期读取 + 控制台写入都用它） */
export const FESTIVAL_CONFIG_REPO_PATH = "src/data/festival.json";

/**
 * 本机即时预览用的 localStorage 键
 * 字段增删时换版本号：否则老预览里缺少的新开关会被解析成「关闭」，把构建配置也压掉
 */
export const FESTIVAL_PREVIEW_STORAGE_KEY = "festivalLocalPreviewV4";

/** 旧版本的预览键：读到新键时顺手清掉 */
const LEGACY_FESTIVAL_PREVIEW_KEYS = [
	"festivalLocalPreviewV3",
	"festivalLocalPreviewV2",
	"festivalLocalPreview",
];

/** 控制台保存后广播这个事件，页面里的节日/飘雪组件收到后立刻切换 */
export const FESTIVAL_SETTINGS_CHANGE_EVENT = "festival-settings-change";

function normalizeOverride(value: unknown): FestivalOverride {
	return typeof value === "boolean" ? value : null;
}

export function normalizeFestivalFlags(value: unknown): FestivalFlags | null {
	if (!value || typeof value !== "object") return null;
	const raw = value as Record<string, unknown>;
	const hasKnownKey = [...FESTIVAL_FLAG_KEYS].some((key) => key in raw);
	if (!hasKnownKey) return null;
	return {
		midAutumn: normalizeOverride(raw.midAutumn),
		newYear: normalizeOverride(raw.newYear),
		nationalDay: normalizeOverride(raw.nationalDay),
		snow: normalizeOverride(raw.snow),
		autoPlay: raw.autoPlay === true,
		autoPlayAllPages: raw.autoPlayAllPages === true,
	};
}

function canUseStorage(): boolean {
	try {
		return (
			typeof window !== "undefined" &&
			typeof window.localStorage !== "undefined"
		);
	} catch {
		return false;
	}
}

function clearLegacyFestivalPreview(): void {
	if (!canUseStorage()) return;
	try {
		for (const key of LEGACY_FESTIVAL_PREVIEW_KEYS) {
			localStorage.removeItem(key);
		}
	} catch {
		// 存储不可用时忽略
	}
}

/**
 * 只挑出实际存在的字段：缺失的字段（老预览、以后新加的开关）保持 undefined，
 * 由构建期配置兜底，避免被解析成 false 把新开关压掉
 */
function parseFestivalPreviewFields(
	value: unknown,
): Partial<FestivalFlags> | null {
	if (!value || typeof value !== "object") return null;
	const raw = value as Record<string, unknown>;
	const fields: Record<string, boolean | null> = {};
	for (const key of FESTIVAL_OVERRIDE_KEYS) {
		const field = raw[key];
		if (typeof field === "boolean" || field === null) {
			fields[key] = field;
		}
	}
	for (const key of FESTIVAL_SWITCH_KEYS) {
		const field = raw[key];
		if (typeof field === "boolean") {
			fields[key] = field;
		}
	}
	return Object.keys(fields).length > 0
		? (fields as Partial<FestivalFlags>)
		: null;
}

export function readFestivalPreview(): Partial<FestivalFlags> | null {
	if (!canUseStorage()) return null;
	clearLegacyFestivalPreview();
	try {
		const raw = localStorage.getItem(FESTIVAL_PREVIEW_STORAGE_KEY);
		if (!raw) return null;
		return parseFestivalPreviewFields(JSON.parse(raw));
	} catch {
		return null;
	}
}

export function writeFestivalPreview(flags: FestivalFlags): void {
	if (!canUseStorage()) return;
	try {
		localStorage.setItem(FESTIVAL_PREVIEW_STORAGE_KEY, JSON.stringify(flags));
	} catch {
		// 存储不可用时忽略，不影响线上开关
	}
}

export function clearFestivalPreview(): void {
	if (!canUseStorage()) return;
	try {
		localStorage.removeItem(FESTIVAL_PREVIEW_STORAGE_KEY);
	} catch {
		// 存储不可用时忽略
	}
	clearLegacyFestivalPreview();
}

function isSameFestivalFlags(a: FestivalFlags, b: FestivalFlags): boolean {
	return FESTIVAL_FLAG_KEYS.every((key) => a[key] === b[key]);
}

/**
 * 本机预览优先于构建期配置，但预览里缺的字段沿用构建期配置；
 * 两者完全一致（说明部署已生效）时顺手清掉预览
 */
export function resolveFestivalFlags(buildFlags: FestivalFlags): FestivalFlags {
	const preview = readFestivalPreview();
	if (!preview) return buildFlags;
	const merged: FestivalFlags = { ...buildFlags, ...preview };
	if (isSameFestivalFlags(merged, buildFlags)) {
		clearFestivalPreview();
		return buildFlags;
	}
	return merged;
}

/** 手动强制开启的节日模式；没有强制开启时返回 none */
export function resolveManualFestivalMode(flags: FestivalFlags): FestivalMode {
	if (flags.midAutumn === true) return "mid-autumn";
	if (flags.newYear === true) return "new-year";
	if (flags.nationalDay === true) return "national-day";
	return "none";
}

/** 效果开关的最终模式：手动开启优先，其次手动关闭，最后交给自动定时器 */
export function resolveEffectiveFestivalMode(
	flags: FestivalFlags,
	autoMode: FestivalMode,
): FestivalMode {
	const manual = resolveManualFestivalMode(flags);
	if (manual !== "none") return manual;
	if (autoMode === "mid-autumn" && flags.midAutumn === false) return "none";
	if (autoMode === "new-year" && flags.newYear === false) return "none";
	if (autoMode === "national-day" && flags.nationalDay === false) {
		return "none";
	}
	return autoMode;
}

/** 飘雪最终开关：手动开启/关闭优先，否则跟随自动季节判断 */
export function resolveEffectiveSnowEnabled(
	flags: FestivalFlags,
	autoEnabled: boolean,
): boolean {
	if (flags.snow === true) return true;
	if (flags.snow === false) return false;
	return autoEnabled;
}

export function emitFestivalSettingsChange(): void {
	if (typeof window === "undefined") return;
	window.dispatchEvent(new CustomEvent(FESTIVAL_SETTINGS_CHANGE_EVENT));
}
