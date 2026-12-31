// 全局限流工具：优先用 Upstash Redis REST（多实例共享），不可用时退回进程内内存
// 环境变量与访问统计（count.ts）保持一致
type RedisEnv = { url: string; token: string };

const MEMORY_WINDOW_MS = 60_000;
const memoryBuckets = new Map<string, { count: number; resetAt: number }>();

function getRedisEnv(): RedisEnv | null {
	const url =
		import.meta.env.UPSTASH_REDIS_REST_URL ||
		import.meta.env.KV_REST_API_URL ||
		import.meta.env.COUNT_REDIS_URL ||
		"";
	const token =
		import.meta.env.UPSTASH_REDIS_REST_TOKEN ||
		import.meta.env.KV_REST_API_TOKEN ||
		import.meta.env.COUNT_REDIS_TOKEN ||
		"";
	if (!url || !token) return null;
	return { url: String(url).replace(/\/+$/, ""), token: String(token) };
}

export function getClientIp(request: Request): string {
	const forwarded = request.headers.get("x-forwarded-for") || "";
	const first = forwarded.split(",")[0]?.trim();
	if (first) return first;
	return (
		request.headers.get("x-real-ip")?.trim() ||
		request.headers.get("cf-connecting-ip")?.trim() ||
		"unknown"
	);
}

function checkMemoryLimit(
	key: string,
	limit: number,
	windowSec: number,
): boolean {
	const now = Date.now();
	const bucket = memoryBuckets.get(key);
	if (!bucket || now > bucket.resetAt) {
		memoryBuckets.set(key, {
			count: 1,
			resetAt: now + Math.max(windowSec * 1000, MEMORY_WINDOW_MS / 2),
		});
		if (memoryBuckets.size > 5000) {
			for (const [bucketKey, value] of memoryBuckets) {
				if (now > value.resetAt) memoryBuckets.delete(bucketKey);
			}
		}
		return true;
	}
	bucket.count += 1;
	return bucket.count <= limit;
}

/**
 * 返回 true 表示允许本次请求。Redis 出错时自动退回内存限流，保证功能不中断。
 */
export async function checkRateLimit(options: {
	key: string;
	limit: number;
	windowSec: number;
}): Promise<boolean> {
	const { key, limit, windowSec } = options;
	const redis = getRedisEnv();
	if (redis) {
		try {
			const script =
				"local c = redis.call('INCR', KEYS[1]); if c == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end; return c";
			const response = await fetch(redis.url, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${redis.token}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify([
					"EVAL",
					script,
					1,
					`ratelimit:${key}`,
					String(windowSec),
				]),
				signal: AbortSignal.timeout(2000),
			});
			if (response.ok) {
				const payload = (await response.json()) as {
					result?: unknown;
					error?: string;
				};
				if (!payload.error) {
					const count = Number(payload.result);
					if (Number.isFinite(count)) return count <= limit;
				}
			}
		} catch {
			// Redis 不可用时退回内存限流
		}
	}
	return checkMemoryLimit(key, limit, windowSec);
}
