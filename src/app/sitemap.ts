import type {MetadataRoute} from 'next';
import {locales} from '@/i18n/routing';
import {absoluteUrl, languageAlternates} from '@/lib/seo';
import {staticRoutes} from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();
	const entries: MetadataRoute.Sitemap = [];

	for (const route of staticRoutes) {
		const alternates = languageAlternates(route);
		for (const locale of locales) {
			entries.push({
				url: absoluteUrl(locale, route),
				lastModified: now,
				changeFrequency: route === '' ? 'weekly' : 'monthly',
				priority: route === '' ? 1 : 0.4,
				alternates: {languages: alternates},
			});
		}
	}

	return entries;
}
