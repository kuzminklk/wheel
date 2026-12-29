import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import styles from '@/components/layout/InfoPage.module.css';

export default async function LocaleNotFound() {
	const t = await getTranslations('notFound');

	return (
		<section className={styles.notFoundWrap}>
			<div className="container">
				<span className="index-badge" style={{marginBottom: '20px'}}>
					{t('code')}
				</span>
				<h1 className={styles.title}>{t('title')}</h1>
				<p className={styles.intro}>{t('description')}</p>
				<Link href="/" className="btn btn-primary">
					{t('backHome')}
				</Link>
			</div>
		</section>
	);
}
