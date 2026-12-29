import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import styles from './BenefitsGrid.module.css';

type BenefitItem = {
	title: string;
	description: string;
	tag: string;
	variant: 'outline' | 'photo';
	image: string;
	imageAlt: string;
};

export default async function BenefitsGrid() {
	const t = await getTranslations('benefits');
	const items = t.raw('items') as BenefitItem[];

	return (
		<section id="benefits" className="section">
			<div className="container">
				<h2 className="section-title">{t('heading')}</h2>

				<div className={styles.notes}>
					<p className={styles.note}>{t('noteLeft')}</p>
					<p className={styles.note}>{t('noteRight')}</p>
				</div>

				<ul className={styles.grid} style={{listStyle: 'none', padding: 0}}>
					{items.map((item) => {
						const isOutline = item.variant === 'outline';
						return (
							<li
								key={item.title}
								className={`${styles.card} ${isOutline ? styles.cardOutline : styles.cardPhoto}`}
							>
								{!isOutline && (
									<>
										<Image
											src={item.image}
											alt={item.imageAlt}
											width={960}
											height={640}
											sizes="(max-width: 620px) 100vw, (max-width: 960px) 50vw, 400px"
											className={styles.bgImage}
										/>
										<span className={styles.scrim} aria-hidden="true" />
									</>
								)}

								<div className={styles.cardBody}>
									<h3 className={styles.cardTitle}>{item.title}</h3>
									<p className={styles.cardDesc}>{item.description}</p>
								</div>

								<div className={styles.cardFoot}>
									<span className={isOutline ? 'tag-outline' : 'tag-invert'}>
										{item.tag}
									</span>
								</div>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
