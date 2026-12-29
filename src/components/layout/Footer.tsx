import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {site} from '@/lib/site';
import styles from './Footer.module.css';

export default async function Footer() {
	const locale = await getLocale();
	const tNav = await getTranslations('nav');
	const tMeta = await getTranslations('meta');
	const tFooter = await getTranslations('footer');
	const studioUrl = `${site.studio.url}/${locale}`;

	return (
		<footer className={styles.footer}>
			<div className="container">
				<div className={styles.topGrid}>
					<div className={styles.navCol}>
						<Link href="/#about" className={styles.navLink}>
							{tNav('about')}
						</Link>
						<Link href="/#symptoms" className={styles.navLink}>
							{tNav('symptoms')}
						</Link>
					</div>

					<div className={styles.navCol}>
						<Link href="/#benefits" className={styles.navLink}>
							{tNav('benefits')}
						</Link>
						<Link href="/#diagnostics" className={styles.navLink}>
							{tNav('diagnostics')}
						</Link>
					</div>

					<div className={styles.navCol}>
						<Link href="/#faq" className={styles.navLink}>
							{tNav('faq')}
						</Link>
						<Link href="/#booking" className={styles.navLink}>
							{tNav('cta')}
						</Link>
					</div>

					<div className={styles.metaBlock}>
						<p className={styles.metaTitle}>{tFooter('locationTitle')}</p>
						<p className={styles.metaValue}>{tFooter('locationValue')}</p>
						<p className={styles.metaValue}>{tFooter('serviceNote')}</p>
						<p className={`mono ${styles.metaValue}`}>{site.coordinates.display}</p>
					</div>

					<div className={styles.metaBlock}>
						<p className={styles.metaTitle}>{tFooter('phoneTitle')}</p>
						<a href={site.telHref} className={styles.metaPhone}>
							{site.phoneDisplay}
						</a>
						<div className={styles.messengers}>
							<a href={site.viberHref}>Viber</a>
							<a href={site.telegramHref} target="_blank" rel="noopener noreferrer">
								Telegram
							</a>
						</div>
					</div>
				</div>

				<div className={styles.wordmarkWrap} aria-hidden="true">
					<span className={styles.wordmark}>{tMeta('wordmark')}</span>
				</div>

				<div className={styles.bottom}>
					<a
						href={studioUrl}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.studioLink}
					>
						{tFooter('madeBy')}
					</a>

					<div className={styles.legalLinks}>
						<Link href="/credits">{tFooter('credits')}</Link>
						<Link href="/privacy">{tFooter('privacy')}</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}
