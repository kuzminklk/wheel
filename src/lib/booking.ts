import type {Locale} from '@/i18n/routing';
import {site} from './site';

export type BookingInput = {
	name: string;
	phone: string;
	comment?: string;
	locale?: Locale;
	website?: string;
};

export type BookingValidationError =
	'name_required' | 'name_too_long' | 'phone_required' | 'phone_invalid' | 'comment_too_long';

export type NormalizedBooking = {
	name: string;
	phoneRaw: string;
	phoneNormalized: string;
	comment: string;
	locale: Locale;
};

export type BookingValidationResult =
	| {ok: true; spam: boolean; data: NormalizedBooking}
	| {ok: false; errors: BookingValidationError[]};

const MAX_NAME = 60;
const MAX_PHONE = 30;
const MAX_COMMENT = 500;

/** Normalize a phone string to digits with an optional leading `+`. */
export function normalizePhone(raw: string): string {
	const trimmed = raw.trim();
	const digits = trimmed.replace(/\D/g, '');
	if (!digits) return '';
	if (digits.startsWith('375') && digits.length === 12) {
		return `+${digits}`;
	}
	if (digits.startsWith('80') && digits.length === 11) {
		return `+375${digits.slice(2)}`;
	}
	return trimmed.startsWith('+') ? `+${digits}` : digits;
}

/** Check whether a normalized phone string has a plausible digit count (7–15 digits). */
export function isValidPhone(raw: string): boolean {
	const trimmed = raw.trim();
	if (!trimmed || trimmed.length > MAX_PHONE) return false;
	if (!/^[+\d\s\-()]+$/.test(trimmed)) return false;
	const digits = trimmed.replace(/\D/g, '');
	return digits.length >= 7 && digits.length <= 15;
}

export function validateBookingInput(input: BookingInput): BookingValidationResult {
	const locale: Locale =
		input.locale === 'be' || input.locale === 'en' || input.locale === 'ru'
			? input.locale
			: 'ru';

	// Honeypot triggered: silently accept as spam so bots receive no signal.
	if (typeof input.website === 'string' && input.website.trim().length > 0) {
		return {
			ok: true,
			spam: true,
			data: {
				name: '',
				phoneRaw: '',
				phoneNormalized: '',
				comment: '',
				locale,
			},
		};
	}

	const name = typeof input.name === 'string' ? input.name.trim() : '';
	const phoneRaw = typeof input.phone === 'string' ? input.phone.trim() : '';
	const comment = typeof input.comment === 'string' ? input.comment.trim() : '';
	const errors: BookingValidationError[] = [];

	if (name.length < 2) {
		errors.push('name_required');
	} else if (name.length > MAX_NAME) {
		errors.push('name_too_long');
	}

	if (!phoneRaw) {
		errors.push('phone_required');
	} else if (!isValidPhone(phoneRaw)) {
		errors.push('phone_invalid');
	}

	if (comment.length > MAX_COMMENT) {
		errors.push('comment_too_long');
	}

	if (errors.length > 0) {
		return {ok: false, errors};
	}

	return {
		ok: true,
		spam: false,
		data: {
			name,
			phoneRaw,
			phoneNormalized: normalizePhone(phoneRaw),
			comment,
			locale,
		},
	};
}

/** Build a clean plain-text diagnostic request summary for Telegram, Viber, or clipboard handoff. */
export function formatBookingSummary(data: NormalizedBooking): string {
	const labels: Record<Locale, {heading: string; name: string; phone: string; comment: string}> =
		{
			ru: {
				heading: 'Заявка на бесплатную диагностику — руль.бел (Гродно)',
				name: 'Имя',
				phone: 'Телефон',
				comment: 'Авто и симптомы',
			},
			be: {
				heading: 'Заяўка на бясплатную дыягностыку — руль.бел (Гродна)',
				name: 'Імя',
				phone: 'Тэлефон',
				comment: 'Аўто і сімптомы',
			},
			en: {
				heading: 'Free steering rack diagnostics request — Wheel / руль.бел (Hrodna)',
				name: 'Name',
				phone: 'Phone',
				comment: 'Car & symptoms',
			},
		};
	const l = labels[data.locale];
	const lines = [l.heading, `${l.name}: ${data.name}`, `${l.phone}: ${data.phoneNormalized}`];
	if (data.comment) {
		lines.push(`${l.comment}: ${data.comment}`);
	}
	return lines.join('\n');
}

export function buildTelegramHandoffUrl(summary: string): string {
	return `${site.telegramHref}?text=${encodeURIComponent(summary)}`;
}
