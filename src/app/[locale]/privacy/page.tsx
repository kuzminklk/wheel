import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {Link} from '@/i18n/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import styles from '@/components/layout/InfoPage.module.css';

type PrivacyPageProps = {
	params: Promise<{locale: string}>;
};

type PrivacySection = {
	title: string;
	body: string;
};

export async function generateMetadata({params}: PrivacyPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const tMeta = await getTranslations({locale, namespace: 'meta'});
	const t = await getTranslations({locale, namespace: 'privacy'});

	return pageMetadata({
		locale,
		path: '/privacy',
		siteName: tMeta('siteName'),
		title: t('title'),
		description: t('description'),
		imageAlt: tMeta('ogAlt'),
	});
}

export default async function PrivacyPage({params}: PrivacyPageProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}
	setRequestLocale(locale);
	const t = await getTranslations('privacy');
	const sections = t.raw('sections') as PrivacySection[];

	return (
		<article className={styles.page}>
			<div className="container">
				<Link href="/" className={styles.backLink}>
					← {t('back')}
				</Link>
				<h1 className={styles.title}>{t('title')}</h1>
				<p className={styles.intro}>{t('intro')}</p>

				<div className={styles.blocks}>
					{sections.map((section) => (
						<section key={section.title} className={styles.block}>
							<h2 className={styles.blockHeading}>{section.title}</h2>
							<p className={styles.blockBody}>{section.body}</p>
						</section>
					))}
				</div>
			</div>
		</article>
	);
}
