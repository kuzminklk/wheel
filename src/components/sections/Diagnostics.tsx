import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import styles from './Diagnostics.module.css';

type DiagnosticStep = {
	code: string;
	title: string;
	description: string;
};

export default async function Diagnostics() {
	const t = await getTranslations('diagnostics');
	const steps = t.raw('steps') as DiagnosticStep[];

	return (
		<section id="diagnostics" className="section">
			<div className="container">
				<div className={styles.split}>
					<figure className={styles.mediaCol}>
						<div className={styles.frame}>
							<Image
								src="/images/plate-diagnostics.webp"
								alt={t('imageAlt')}
								width={1200}
								height={760}
								sizes="(max-width: 900px) 100vw, 560px"
								className={styles.image}
							/>
						</div>
						<figcaption className={styles.caption}>{t('imageCaption')}</figcaption>
						<p className={styles.outro}>{t('outro')}</p>
					</figure>

					<div>
						<h2 className="section-title">{t('heading')}</h2>
						<p className={styles.intro}>{t('intro')}</p>

						<ol className={styles.steps}>
							{steps.map((step) => (
								<li key={step.code} className={styles.step}>
									<span className={styles.stepCode}>{step.code}</span>
									<div>
										<h3 className={styles.stepTitle}>{step.title}</h3>
										<p className={styles.stepDesc}>{step.description}</p>
									</div>
								</li>
							))}
						</ol>
					</div>
				</div>
			</div>
		</section>
	);
}
