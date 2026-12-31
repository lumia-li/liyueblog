import { checkRateLimit, getClientIp } from "@utils/rate-limit";
import { defineMiddleware } from "astro:middleware";

const VERIFY_LIMIT = { limit: 120, windowSec: 300 };
const DEV_API_LIMIT = { limit: 180, windowSec: 60 };

function jsonResponse(status: number, payload: Record<string, unknown>) {
	return new Response(JSON.stringify(payload), {
		status,
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Cache-Control": "no-store",
		},
	});
}

export const onRequest = defineMiddleware(async (context, next) => {
	const pathname = context.url.pathname;

	if (!context.isPrerendered && pathname.startsWith("/api/dev/")) {
		const ip = getClientIp(context.request);
		const isVerify = pathname === "/api/dev/verify";
		const rule = isVerify ? VERIFY_LIMIT : DEV_API_LIMIT;
		const allowed = await checkRateLimit({
			key: `${isVerify ? "dev-verify" : "dev-api"}:${ip}`,
			limit: rule.limit,
			windowSec: rule.windowSec,
		});
		if (!allowed) {
			return jsonResponse(429, {
				ok: false,
				message: "请求太频繁了，请过一会儿再试",
			});
		}
	}

	const response = await next();

	if (pathname.startsWith("/api/")) {
		response.headers.set("X-Content-Type-Options", "nosniff");
		response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
		response.headers.set("X-Frame-Options", "DENY");
	}

	return response;
});
