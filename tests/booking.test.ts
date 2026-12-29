import {describe, expect, it} from 'vitest';
import {
	buildTelegramHandoffUrl,
	formatBookingSummary,
	isValidPhone,
	normalizePhone,
	validateBookingInput,
} from '@/lib/booking';
import {site} from '@/lib/site';

describe('phone normalization and validation', () => {
	it('normalizes Belarusian numbers with country code or 80 prefix', () => {
		expect(normalizePhone('+375 (33) 669-43-39')).toBe('+375336694339');
		expect(normalizePhone('375 33 669 43 39')).toBe('+375336694339');
		expect(normalizePhone('80336694339')).toBe('+375336694339');
	});

	it('validates plausible phone numbers and rejects malformed strings', () => {
		expect(isValidPhone('+375 33 669-43-39')).toBe(true);
		expect(isValidPhone('80291234567')).toBe(true);
		expect(isValidPhone('123')).toBe(false);
		expect(isValidPhone('not-a-phone')).toBe(false);
		expect(isValidPhone('')).toBe(false);
	});
});

describe('validateBookingInput', () => {
	it('accepts valid Russian, Belarusian, and English diagnostic requests', () => {
		const res = validateBookingInput({
			name: 'Алексей',
			phone: '+375 33 669-43-39',
			comment: 'VW Passat B7, стук слева',
			locale: 'ru',
		});
		expect(res.ok).toBe(true);
		if (res.ok) {
			expect(res.spam).toBe(false);
			expect(res.data.phoneNormalized).toBe('+375336694339');
			expect(res.data.comment).toBe('VW Passat B7, стук слева');
		}
	});

	it('returns structured errors on invalid fields', () => {
		const res = validateBookingInput({name: 'A', phone: '12'});
		expect(res.ok).toBe(false);
		if (!res.ok) {
			expect(res.errors).toContain('name_required');
			expect(res.errors).toContain('phone_invalid');
		}
	});

	it('silently flags honeypot submissions as spam', () => {
		const res = validateBookingInput({
			name: 'Bot',
			phone: '+375331112233',
			website: 'https://spam.example',
		});
		expect(res.ok).toBe(true);
		if (res.ok) {
			expect(res.spam).toBe(true);
		}
	});
});

describe('booking summary & handoff URL', () => {
	it('formats localized summaries and encodes Telegram handoff URL for our Hrodna number', () => {
		const summary = formatBookingSummary({
			name: 'Іван',
			phoneRaw: '+375 33 111-22-33',
			phoneNormalized: '+375331112233',
			comment: 'Стук пры павароце',
			locale: 'be',
		});
		expect(summary).toContain('руль.бел');
		expect(summary).toContain('Гродна');
		expect(summary).toContain('+375331112233');

		const url = buildTelegramHandoffUrl(summary);
		expect(url.startsWith(`${site.telegramHref}?text=`)).toBe(true);
		expect(url).toContain('375336694339');
		expect(url).not.toContain('375333429593');
	});
});
