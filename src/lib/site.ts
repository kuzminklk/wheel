/** Language-independent constants for руль.бел (Wheel). */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const site = {
	brandKey: 'wheel',
	domainUnicode: 'руль.бел',
	domainPunycode: 'xn--k1ajj1b.xn--90ais',
	url:
		process.env.NEXT_PUBLIC_SITE_URL ??
		(vercelHost ? `https://${vercelHost}` : 'https://wheel.vercel.app'),
	phone: '+375336694339',
	phoneDisplay: '+375 33 669-43-39',
	telHref: 'tel:+375336694339',
	viberHref: 'viber://chat?number=%2B375336694339',
	telegramHref: 'https://t.me/+375336694339',
	coordinates: {
		lat: 53.6694,
		lon: 23.8131,
		display: '53.6694°N 23.8131°E',
	},
	studio: {
		name: 'Digital Belarus',
		url: 'https://digital-belarus.vercel.app',
		authorName: 'Daniel Kuzmin',
		authorUrl: 'https://kuzminklk.vercel.app/about',
		repoUrl: 'https://github.com/kuzminklk/wheel',
	},
} as const;

export const mainNav = [
	{key: 'about', href: '/#about'},
	{key: 'symptoms', href: '/#symptoms'},
	{key: 'benefits', href: '/#benefits'},
	{key: 'diagnostics', href: '/#diagnostics'},
	{key: 'faq', href: '/#faq'},
] as const;

export const staticRoutes = ['', '/credits', '/privacy'] as const;
