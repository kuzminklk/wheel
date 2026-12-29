import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {site} from '@/lib/site';
import styles from './Hero.module.css';

export default async function Hero() {
	const t = await getTranslations('hero');
	const tMeta = await getTranslations('meta');

	return (
		<section className={styles.hero}>
			<div className="container">
				<div className={styles.telemetry}>
					<span className={styles.city}>[ {t('cityLabel')} ]</span>
					<span>{site.coordinates.display}</span>
				</div>

				<div className={styles.displayBlock}>
					<span className={styles.wordmark} aria-hidden="true">
						{tMeta('wordmark')}
					</span>
					<h1 className={styles.headline}>
						{t('titlePrefix')}{' '}
						<span className="highlight-block">{t('titleHighlight')}</span>
					</h1>
				</div>

				<div className={styles.subRow}>
					<p className={styles.lead}>{t('lead')}</p>
					<div className={styles.actions}>
						<Link href="/#booking" className="btn btn-primary">
							{t('ctaPrimary')}
						</Link>
						<a href={site.telHref} className="btn btn-outline mono">
							{site.phoneDisplay}
						</a>
					</div>
				</div>

				<figure className={styles.rackFigure}>
					<div className={styles.rackStage}>
						<Image
							src="/images/hero-rack-dark.webp"
							alt={t('rackAlt')}
							width={1600}
							height={467}
							priority
							sizes="(max-width: 1240px) 100vw, 1240px"
							className={`${styles.rackImage} ${styles.rackDark}`}
						/>
						<Image
							src="/images/hero-rack-light.webp"
							alt={t('rackAlt')}
							width={1600}
							height={467}
							priority
							sizes="(max-width: 1240px) 100vw, 1240px"
							className={`${styles.rackImage} ${styles.rackLight}`}
						/>
					</div>
					<figcaption className={styles.dimension}>
						<span
							className={`${styles.dimensionRule} ${styles.dimensionRuleLeft}`}
							aria-hidden="true"
						/>
						<span>{t('dimensionCaption')}</span>
						<span
							className={`${styles.dimensionRule} ${styles.dimensionRuleRight}`}
							aria-hidden="true"
						/>
					</figcaption>
				</figure>
			</div>
		</section>
	);
}
