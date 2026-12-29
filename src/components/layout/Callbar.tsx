import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {site} from '@/lib/site';
import styles from './Callbar.module.css';

export default async function Callbar() {
	const t = await getTranslations('callbar');
	const tA11y = await getTranslations('a11y');

	return (
		<nav className={styles.bar} aria-label={tA11y('quickBar')}>
			<a href={site.telHref} className={`${styles.action} ${styles.primary}`}>
				<svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<path
						d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"
						fill="currentColor"
					/>
				</svg>
				<span>{t('call')}</span>
			</a>

			<a href={site.viberHref} className={styles.action}>
				<svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<path
						d="M12 3C7 3 3.8 5.4 3.8 10.2c0 2.9 1 4.7 2.7 5.8v4.2l3.2-2.5c.7.1 1.5.2 2.3.2 5 0 8.2-2.4 8.2-7.7S17 3 12 3Z"
						stroke="currentColor"
						strokeWidth="1.8"
						strokeLinejoin="miter"
					/>
				</svg>
				<span>{t('viber')}</span>
			</a>

			<a
				href={site.telegramHref}
				target="_blank"
				rel="noopener noreferrer"
				className={styles.action}
			>
				<svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<path
						d="M21.5 4.8L18.5 19.2c-.2 1-.8 1.2-1.6.7l-4.5-3.3-2.2 2.1c-.2.2-.4.4-.9.4l.3-4.6 8.4-7.6c.4-.3-.1-.5-.6-.2L7 13.1l-4.5-1.4c-1-.3-1-1 .2-1.5L20.1 3.5c.8-.3 1.6.2 1.4 1.3Z"
						fill="currentColor"
					/>
				</svg>
				<span>{t('telegram')}</span>
			</a>

			<Link href="/#booking" className={styles.action}>
				<svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<rect
						x="4"
						y="5"
						width="16"
						height="15"
						stroke="currentColor"
						strokeWidth="1.8"
					/>
					<path d="M4 10H20M9 3V6M15 3V6" stroke="currentColor" strokeWidth="1.8" />
				</svg>
				<span>{t('book')}</span>
			</Link>
		</nav>
	);
}
