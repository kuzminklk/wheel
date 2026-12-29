'use client';

import {useId, useState} from 'react';
import {useTranslations} from 'next-intl';
import styles from './Faq.module.css';

type FaqItem = {
	question: string;
	answer: string;
};

export default function Faq() {
	const t = useTranslations('faq');
	const items = t.raw('items') as FaqItem[];
	const baseId = useId();
	const [openIndex, setOpenIndex] = useState<number | null>(0);

	return (
		<section id="faq" className="section">
			<div className="container">
				<div className={styles.split}>
					<div>
						<h2 className="section-title">{t('heading')}</h2>
						<p className={styles.sub}>{t('sub')}</p>
					</div>

					<div className={styles.list}>
						{items.map((item, idx) => {
							const isOpen = openIndex === idx;
							const btnId = `${baseId}-btn-${idx}`;
							const panelId = `${baseId}-panel-${idx}`;
							return (
								<div key={item.question} className={styles.item}>
									<h3>
										<button
											id={btnId}
											type="button"
											className={styles.trigger}
											aria-expanded={isOpen}
											aria-controls={panelId}
											onClick={() => setOpenIndex(isOpen ? null : idx)}
										>
											<span className={styles.question}>{item.question}</span>
											<span className={styles.arrow} aria-hidden="true">
												{isOpen ? '↑' : '↓'}
											</span>
										</button>
									</h3>
									{isOpen && (
										<div
											id={panelId}
											role="region"
											aria-labelledby={btnId}
											className={styles.panel}
										>
											<p className={styles.answer}>
												<span
													className={styles.bracketMark}
													aria-hidden="true"
												>
													[
												</span>{' '}
												{item.answer}{' '}
												<span
													className={styles.bracketMark}
													aria-hidden="true"
												>
													]
												</span>
											</p>
										</div>
									)}
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}
