'use client';

import {useState, type FormEvent} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {
	buildTelegramHandoffUrl,
	formatBookingSummary,
	validateBookingInput,
	type BookingValidationError,
} from '@/lib/booking';
import {site} from '@/lib/site';
import styles from './BookingSection.module.css';

type SubmissionState =
	| {kind: 'idle'}
	| {kind: 'submitting'}
	| {kind: 'error'; message: string}
	| {
			kind: 'success';
			delivered: boolean;
			phone: string;
			summary: string;
			telegramUrl: string;
	  };

export default function BookingSection() {
	const locale = useLocale() as Locale;
	const t = useTranslations('contact');
	const tA11y = useTranslations('a11y');
	const tFooter = useTranslations('footer');

	const [name, setName] = useState('');
	const [phone, setPhone] = useState('');
	const [comment, setComment] = useState('');
	const [website, setWebsite] = useState('');
	const [copiedPhone, setCopiedPhone] = useState(false);
	const [copiedSummary, setCopiedSummary] = useState(false);
	const [state, setState] = useState<SubmissionState>({kind: 'idle'});

	const copyPhone = async () => {
		try {
			await navigator.clipboard.writeText(site.phoneDisplay);
			setCopiedPhone(true);
			window.setTimeout(() => setCopiedPhone(false), 2400);
		} catch {
			// Ignore clipboard failures in restricted environments.
		}
	};

	const copySummary = async (summary: string) => {
		try {
			await navigator.clipboard.writeText(summary);
			setCopiedSummary(true);
			window.setTimeout(() => setCopiedSummary(false), 2400);
		} catch {
			// Ignore clipboard failures in restricted environments.
		}
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const checked = validateBookingInput({name, phone, comment, locale, website});
		if (!checked.ok) {
			const firstError: BookingValidationError = checked.errors[0];
			setState({kind: 'error', message: t(`form.errors.${firstError}`)});
			return;
		}

		setState({kind: 'submitting'});
		const localSummary = formatBookingSummary(checked.data);
		const localTelegram = buildTelegramHandoffUrl(localSummary);

		try {
			const response = await fetch('/api/booking', {
				method: 'POST',
				headers: {'Content-Type': 'application/json'},
				body: JSON.stringify({name, phone, comment, locale, website}),
			});

			const payload = (await response.json().catch(() => null)) as {
				ok?: boolean;
				delivered?: boolean;
				summary?: string;
				telegramUrl?: string;
				phoneNormalized?: string;
				error?: BookingValidationError;
			} | null;

			if (!response.ok || !payload?.ok) {
				const errKey = payload?.error;
				setState({
					kind: 'error',
					message: errKey ? t(`form.errors.${errKey}`) : t('form.errors.network'),
				});
				return;
			}

			setState({
				kind: 'success',
				delivered: Boolean(payload.delivered),
				phone: payload.phoneNormalized || checked.data.phoneNormalized || site.phoneDisplay,
				summary: payload.summary || localSummary,
				telegramUrl: payload.telegramUrl || localTelegram,
			});
			setName('');
			setPhone('');
			setComment('');
		} catch {
			// Network failure still gives the visitor an instant messenger/copy handoff.
			setState({
				kind: 'success',
				delivered: false,
				phone: checked.data.phoneNormalized || site.phoneDisplay,
				summary: localSummary,
				telegramUrl: localTelegram,
			});
		}
	};

	return (
		<section id="booking" className="section">
			<div className="container">
				<div className={styles.channelsBlock}>
					<h2 className="section-title">{t('channelsHeading')}</h2>
					<div className={styles.channelsBar}>
						<span className={styles.channelArrow} aria-hidden="true">
							↳
						</span>
						<a href={site.telHref} className={styles.channelLink}>
							{t('callLabel')}
						</a>
						<a href={site.viberHref} className={styles.channelLink}>
							{t('viberLabel')}
						</a>
						<a
							href={site.telegramHref}
							target="_blank"
							rel="noopener noreferrer"
							className={styles.channelLink}
						>
							{t('telegramLabel')}
						</a>
					</div>
				</div>

				<div className={styles.bookingGrid}>
					<div className={styles.leftCol}>
						<h2 className="section-title">{t('bookingHeading')}</h2>
						<p className={styles.sub}>{t('bookingSub')}</p>

						<div className={styles.directBox}>
							<span className={styles.directLabel}>{t('directPrompt')}</span>
							<a href={site.telHref} className={styles.bigPhone}>
								{site.phoneDisplay}
							</a>
							<button
								type="button"
								onClick={copyPhone}
								className="btn btn-outline btn-sm"
							>
								{copiedPhone ? tA11y('copiedPhone') : t('copyPhone')}
							</button>
							<span className={styles.locationNote}>{t('locationNote')}</span>
						</div>
					</div>

					<div className={styles.formCard}>
						<form className={styles.form} onSubmit={handleSubmit} noValidate>
							<label className={styles.field}>
								<span className={styles.labelRow}>
									<span>{t('form.nameLabel')}</span>
								</span>
								<input
									name="name"
									type="text"
									autoComplete="name"
									maxLength={60}
									required
									value={name}
									onChange={(event) => setName(event.target.value)}
									placeholder={t('form.namePlaceholder')}
									className={styles.input}
								/>
							</label>

							<label className={styles.field}>
								<span className={styles.labelRow}>
									<span>{t('form.phoneLabel')}</span>
								</span>
								<input
									name="phone"
									type="tel"
									inputMode="tel"
									autoComplete="tel"
									maxLength={30}
									required
									value={phone}
									onChange={(event) => setPhone(event.target.value)}
									placeholder={t('form.phonePlaceholder')}
									className={styles.input}
								/>
							</label>

							<label className={styles.field}>
								<span className={styles.labelRow}>
									<span>{t('form.commentLabel')}</span>
									<span className={styles.optional}>
										— {t('form.commentOptional')}
									</span>
								</span>
								<textarea
									name="comment"
									rows={3}
									maxLength={500}
									value={comment}
									onChange={(event) => setComment(event.target.value)}
									placeholder={t('form.commentPlaceholder')}
									className={styles.textarea}
								/>
							</label>

							<input
								type="text"
								name="website"
								tabIndex={-1}
								autoComplete="off"
								aria-hidden="true"
								value={website}
								onChange={(event) => setWebsite(event.target.value)}
								className={styles.honeypot}
							/>

							<button
								type="submit"
								disabled={state.kind === 'submitting'}
								className="btn btn-primary"
							>
								{state.kind === 'submitting'
									? t('form.submitting')
									: t('form.submit')}
							</button>

							<p className={styles.privacyNote}>
								{t('form.privacyNote')}{' '}
								<Link href="/privacy">{tFooter('privacy')}</Link>.
							</p>

							<div role="status" aria-live="polite">
								{state.kind === 'error' && (
									<div className={`${styles.status} ${styles.statusError}`}>
										{state.message}
									</div>
								)}

								{state.kind === 'success' && (
									<div className={`${styles.status} ${styles.statusSuccess}`}>
										<p>
											{state.delivered
												? t('form.successDelivered', {phone: state.phone})
												: t('form.successReady', {
														phone: site.phoneDisplay,
													})}
										</p>
										<div className={styles.handoffActions}>
											<a
												href={state.telegramUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="btn btn-accent btn-sm"
											>
												{t('form.openTelegram')}
											</a>
											<a
												href={site.viberHref}
												className="btn btn-outline btn-sm"
											>
												{t('form.openViber')}
											</a>
											<button
												type="button"
												onClick={() => copySummary(state.summary)}
												className="btn btn-outline btn-sm"
											>
												{copiedSummary
													? t('form.copiedSummary')
													: t('form.copySummary')}
											</button>
										</div>
									</div>
								)}
							</div>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
}
