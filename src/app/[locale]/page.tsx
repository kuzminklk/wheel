import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import Hero from '@/components/sections/Hero';
import AboutStats from '@/components/sections/AboutStats';
import Symptoms from '@/components/sections/Symptoms';
import BenefitsGrid from '@/components/sections/BenefitsGrid';
import Diagnostics from '@/components/sections/Diagnostics';
import SafetyWarning from '@/components/sections/SafetyWarning';
import Faq from '@/components/sections/Faq';
import BookingSection from '@/components/sections/BookingSection';

type HomePageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: HomePageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});

	return pageMetadata({
		locale,
		path: '',
		siteName: t('siteName'),
		title: t('title'),
		description: t('description'),
		imageAlt: t('ogAlt'),
	});
}

export default async function HomePage({params}: HomePageProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}
	setRequestLocale(locale);

	return (
		<>
			<Hero />
			<AboutStats />
			<Symptoms />
			<BenefitsGrid />
			<Diagnostics />
			<SafetyWarning />
			<Faq />
			<BookingSection />
		</>
	);
}
