import {getTranslations} from 'next-intl/server';
import styles from './AboutStats.module.css';

type StatItem = {
	value: string;
	label: string;
};

export default async function AboutStats() {
	const t = await getTranslations('about');
	const stats = t.raw('stats') as StatItem[];

	return (
		<section id="about" className="section">
			<div className="container">
				<p className={styles.statement}>
					{t('statementBefore')}
					<span className="highlight-block">{t('statementHighlight')}</span>
					{t('statementAfter')}
				</p>

				<dl className={styles.statsGrid}>
					{stats.map((stat) => (
						<div key={stat.value} className={styles.statCard}>
							<dt className={styles.statValue}>{stat.value}</dt>
							<dd className={styles.statLabel}>{stat.label}</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
