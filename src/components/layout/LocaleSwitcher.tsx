'use client';

import {Fragment} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {locales, localeNames, type Locale} from '@/i18n/routing';
import styles from './LocaleSwitcher.module.css';

export default function LocaleSwitcher({onSelect}: {onSelect?: () => void}) {
	const activeLocale = useLocale() as Locale;
	const pathname = usePathname();
	const t = useTranslations('a11y');

	return (
		<nav className={styles.switcher} aria-label={t('localeNav')}>
			{locales.map((locale, idx) => {
				const isCurrent = locale === activeLocale;
				return (
					<Fragment key={locale}>
						{idx > 0 && (
							<span className={styles.sep} aria-hidden="true">
								/
							</span>
						)}
						<Link
							href={pathname || '/'}
							locale={locale}
							onClick={onSelect}
							className={`${styles.item} ${isCurrent ? styles.active : ''}`}
							aria-current={isCurrent ? 'page' : undefined}
							lang={locale}
							title={localeNames[locale].native}
						>
							{localeNames[locale].short}
						</Link>
					</Fragment>
				);
			})}
		</nav>
	);
}
