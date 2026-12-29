import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import styles from './Symptoms.module.css';

type SymptomItem = {
	code: string;
	title: string;
	image: string;
	imageAlt: string;
	points: string[];
};

export default async function Symptoms() {
	const t = await getTranslations('symptoms');
	const items = t.raw('items') as SymptomItem[];

	return (
		<section id="symptoms" className="section">
			<div className="container">
				<div className={styles.head}>
					<h2 className="section-title">{t('heading')}</h2>
					<div className={styles.headRight}>
						<p className={styles.intro}>{t('intro')}</p>
						<Link href="/#booking" className="btn btn-primary">
							{t('cta')}
						</Link>
					</div>
				</div>

				<ol className={styles.list}>
					{items.map((item) => (
						<li key={item.code} className={styles.row}>
							<div className={styles.codeCol}>
								<span className="index-badge">{item.code}</span>
							</div>

							<div className={styles.contentCol}>
								<h3 className={styles.itemTitle}>{item.title}</h3>
								<ul className={styles.points}>
									{item.points.map((point) => (
										<li key={point} className={styles.point}>
											{point}
										</li>
									))}
								</ul>
							</div>

							<div className={styles.mediaCol}>
								<Image
									src={item.image}
									alt={item.imageAlt}
									width={960}
									height={640}
									sizes="(max-width: 560px) 100vw, 310px"
									className={styles.plateImg}
								/>
							</div>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
