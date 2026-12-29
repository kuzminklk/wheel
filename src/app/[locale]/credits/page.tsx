import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {Link} from '@/i18n/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {imageCredits} from '@/content/credits';
import {pageMetadata} from '@/lib/seo';
import styles from '@/components/layout/InfoPage.module.css';

type CreditsPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: CreditsPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const tMeta = await getTranslations({locale, namespace: 'meta'});
	const t = await getTranslations({locale, namespace: 'credits'});

	return pageMetadata({
		locale,
		path: '/credits',
		siteName: tMeta('siteName'),
		title: t('title'),
		description: t('description'),
		imageAlt: tMeta('ogAlt'),
	});
}

export default async function CreditsPage({params}: CreditsPageProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}
	setRequestLocale(locale);
	const t = await getTranslations('credits');

	return (
		<article className={styles.page}>
			<div className="container">
				<Link href="/" className={styles.backLink}>
					← {t('back')}
				</Link>
				<h1 className={styles.title}>{t('title')}</h1>
				<p className={styles.intro}>{t('intro')}</p>

				<div className={styles.blocks}>
					<section className={styles.block}>
						<h2 className={styles.blockHeading}>{t('designHeading')}</h2>
						<p className={styles.blockBody}>{t('designBody')}</p>
					</section>

					<section className={styles.block}>
						<h2 className={styles.blockHeading}>{t('typeHeading')}</h2>
						<p className={styles.blockBody}>{t('typeBody')}</p>
					</section>
				</div>

				<section style={{marginTop: '48px'}}>
					<h2 className={styles.blockHeading}>{t('imagesHeading')}</h2>
					<ul className={styles.creditList}>
						{imageCredits.map((item) => (
							<li key={item.id} className={styles.creditRow}>
								<div>
									<p className={styles.assetPath}>{item.assetPath}</p>
									<p className={styles.creditTitle}>
										{t(`subjects.${item.subjectKey}`)}
									</p>
								</div>
								<div className={styles.creditMeta}>
									<p>
										{t('sourceLabel')}:{' '}
										<a
											href={item.authorUrl}
											target="_blank"
											rel="noopener noreferrer"
										>
											{item.author}
										</a>{' '}
										({' '}
										<a
											href={item.sourceUrl}
											target="_blank"
											rel="noopener noreferrer"
										>
											{item.sourceName}
										</a>{' '}
										)
									</p>
									<p>
										{t('licenseLabel')}:{' '}
										<a
											href={item.licenseUrl}
											target="_blank"
											rel="noopener noreferrer"
										>
											{item.license}
										</a>
									</p>
									<p>
										{t('treatmentLabel')}:{' '}
										{t(`treatments.${item.treatmentKey}`)}
									</p>
								</div>
							</li>
						))}
					</ul>
				</section>
			</div>
		</article>
	);
}
