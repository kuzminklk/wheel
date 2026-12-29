import {NextRequest, NextResponse} from 'next/server';
import {
	buildTelegramHandoffUrl,
	formatBookingSummary,
	validateBookingInput,
	type BookingInput,
} from '@/lib/booking';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
	const now = Date.now();
	const recent = (requestLog.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
	if (recent.length >= MAX_REQUESTS) {
		requestLog.set(ip, recent);
		return true;
	}
	recent.push(now);
	requestLog.set(ip, recent);
	return false;
}

async function deliverToTelegram(text: string): Promise<boolean> {
	const token = process.env.TELEGRAM_BOT_TOKEN;
	const chatId = process.env.TELEGRAM_CHAT_ID;
	if (!token || !chatId) return false;

	const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
		method: 'POST',
		headers: {'Content-Type': 'application/json'},
		body: JSON.stringify({
			chat_id: chatId,
			text,
			disable_web_page_preview: true,
		}),
	});
	return response.ok;
}

export async function POST(request: NextRequest) {
	const ip =
		request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
		request.headers.get('x-real-ip') ||
		'unknown';

	if (isRateLimited(ip)) {
		return NextResponse.json({ok: false, error: 'network'}, {status: 429});
	}

	let body: BookingInput;
	try {
		body = (await request.json()) as BookingInput;
	} catch {
		return NextResponse.json({ok: false, error: 'phone_required'}, {status: 400});
	}

	const result = validateBookingInput(body);
	if (!result.ok) {
		return NextResponse.json({ok: false, error: result.errors[0]}, {status: 400});
	}

	if (result.spam) {
		return NextResponse.json({ok: true, delivered: true});
	}

	const summary = formatBookingSummary(result.data);
	const telegramUrl = buildTelegramHandoffUrl(summary);

	let delivered = false;
	try {
		delivered = await deliverToTelegram(summary);
	} catch {
		delivered = false;
	}

	return NextResponse.json({
		ok: true,
		delivered,
		phoneNormalized: result.data.phoneNormalized,
		summary,
		telegramUrl,
	});
}
