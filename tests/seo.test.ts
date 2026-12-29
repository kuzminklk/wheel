import {describe, expect, it} from 'vitest';
import {absoluteUrl, languageAlternates, pageMetadata} from '@/lib/seo';
import {site} from '@/lib/site';

describe('site constants', () => {
	it('uses the verified Hrodna phone number and руль.бел domain', () => {
		expect(site.phone).toBe('+375336694339');
		expect(site.phoneDisplay).toBe('+375 33 669-43-39');
		expect(site.domainUnicode).toBe('руль.бел');
		expect(site.domainPunycode).toBe('xn--k1ajj1b.xn--90ais');
	});
});

describe('SEO helpers', () => {
	it('builds localized URLs and hreflang alternates for ru, be, and en', () => {
		expect(absoluteUrl('ru')).toBe(`${site.url}/ru`);
		expect(absoluteUrl('be', '/privacy')).toBe(`${site.url}/be/privacy`);

		const alternates = languageAlternates('/credits');
		expect(alternates).toEqual({
			ru: `${site.url}/ru/credits`,
			be: `${site.url}/be/credits`,
			en: `${site.url}/en/credits`,
		});
	});

	it('generates canonical, x-default, and locale Open Graph metadata', () => {
		const meta = pageMetadata({
			locale: 'en',
			path: '',
			siteName: 'Wheel — руль.бел',
			title: 'Steering Rack Repair in Hrodna',
			description: 'Free diagnostics and 6-month warranty.',
			imageAlt: 'Wheel steering rack repair',
		});

		expect(meta.alternates?.canonical).toBe(`${site.url}/en`);
		expect(meta.alternates?.languages?.['x-default']).toBe(`${site.url}/ru`);
		expect(meta.openGraph?.locale).toBe('en_US');
	});
});
