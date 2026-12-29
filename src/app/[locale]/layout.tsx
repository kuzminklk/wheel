import type {Metadata, Viewport} from 'next';
import {Inter, JetBrains_Mono, Manrope} from 'next/font/google';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {site} from '@/lib/site';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Callbar from '@/components/layout/Callbar';
import '../globals.css';

const manrope = Manrope({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	weight: ['300', '400', '500', '600', '700'],
	variable: '--font-display',
	display: 'swap',
});

const inter = Inter({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	weight: ['400', '500', '600'],
	variable: '--font-sans',
	display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	weight: ['400', '500', '600'],
	variable: '--font-mono',
	display: 'swap',
});

type LocaleLayoutProps = {
	children: React.ReactNode;
	params: Promise<{locale: string}>;
};

type FaqItem = {
	question: string;
	answer: string;
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: [
		{media: '(prefers-color-scheme: dark)', color: '#050505'},
		{media: '(prefers-color-scheme: light)', color: '#f4f4f1'},
	],
	colorScheme: 'dark light',
};

const THEME_INIT_SCRIPT = `(function(){try{var k='wheel-theme',s=localStorage.getItem(k),t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export async function generateMetadata({
	params,
}: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});

	return {
		metadataBase: new URL(site.url),
		title: {
			default: t('title'),
			template: `%s — ${t('siteName')}`,
		},
		description: t('description'),
		keywords: t('keywords'),
		applicationName: t('siteName'),
		authors: [{name: site.studio.authorName, url: site.studio.authorUrl}],
		creator: site.studio.name,
		publisher: t('siteName'),
		formatDetection: {telephone: false, address: false, email: false},
		icons: {
			icon: [
				{url: '/favicon.ico', sizes: 'any'},
				{url: '/favicon.svg', type: 'image/svg+xml'},
				{url: '/icon.png', sizes: '512x512', type: 'image/png'},
			],
			apple: [{url: '/apple-icon.png', sizes: '180x180', type: 'image/png'}],
		},
	};
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);
	const tA11y = await getTranslations('a11y');
	const tMeta = await getTranslations('meta');
	const tFaq = await getTranslations('faq');
	const faqItems = tFaq.raw('items') as FaqItem[];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'AutoRepair',
				'@id': `${site.url}/${locale}#business`,
				name: tMeta('siteName'),
				alternateName: ['руль.бел', 'Wheel'],
				description: tMeta('description'),
				url: `${site.url}/${locale}`,
				telephone: site.phone,
				image: `${site.url}/og/${locale}.png`,
				logo: `${site.url}/icon.png`,
				address: {
					'@type': 'PostalAddress',
					addressLocality: tMeta('city'),
					addressCountry: 'BY',
				},
				geo: {
					'@type': 'GeoCoordinates',
					latitude: site.coordinates.lat,
					longitude: site.coordinates.lon,
				},
				areaServed: {
					'@type': 'City',
					name: tMeta('city'),
				},
				availableLanguage: ['Russian', 'Belarusian', 'English'],
				contactPoint: {
					'@type': 'ContactPoint',
					telephone: site.phone,
					contactType: 'customer service',
					availableLanguage: ['Russian', 'Belarusian', 'English'],
				},
			},
			{
				'@type': 'Service',
				name: tMeta('title'),
				serviceType: 'Steering rack repair and restoration',
				provider: {'@id': `${site.url}/${locale}#business`},
				areaServed: {
					'@type': 'City',
					name: tMeta('city'),
				},
				description: tMeta('description'),
			},
			{
				'@type': 'FAQPage',
				mainEntity: faqItems.map((item) => ({
					'@type': 'Question',
					name: item.question,
					acceptedAnswer: {
						'@type': 'Answer',
						text: item.answer,
					},
				})),
			},
		],
	};

	const fontClasses = `${manrope.variable} ${inter.variable} ${jetbrainsMono.variable}`;

	return (
		<html lang={locale} className={fontClasses} suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{__html: THEME_INIT_SCRIPT}} />
			</head>
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
					}}
				/>
				<NextIntlClientProvider>
					<a className="skip-link" href="#main">
						{tA11y('skipToContent')}
					</a>
					<Header />
					<main id="main">{children}</main>
					<Footer />
					<Callbar />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
