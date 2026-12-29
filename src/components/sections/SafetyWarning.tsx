import {getTranslations} from 'next-intl/server';
import styles from './SafetyWarning.module.css';

export default async function SafetyWarning() {
	const t = await getTranslations('warning');

	return (
		<section className={styles.band} aria-labelledby="safety-warning-heading">
			<div className={`container ${styles.inner}`}>
				<div className={styles.left}>
					<span className={styles.bar} aria-hidden="true" />
					<span className={styles.badge}>{t('badge')}</span>
					<h2 id="safety-warning-heading" className={styles.heading}>
						{t('heading')}
					</h2>
				</div>
				<p className={styles.body}>{t('body')}</p>
			</div>
		</section>
	);
}
