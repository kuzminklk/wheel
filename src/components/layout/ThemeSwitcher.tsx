'use client';

import {useEffect, useSyncExternalStore} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import styles from './ThemeSwitcher.module.css';

type Theme = 'dark' | 'light';

type ThemeSwitcherProps = {
	variant?: 'header' | 'panel';
};

const STORAGE_KEY = 'wheel-theme';
const THEME_EVENT = 'wheel-theme-change';

function resolvePreferredTheme(): Theme {
	if (typeof window === 'undefined') return 'dark';
	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		if (stored === 'light' || stored === 'dark') return stored;
	} catch {
		// Ignore restricted storage modes.
	}
	return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function getSnapshot(): Theme {
	if (typeof document === 'undefined') return 'dark';
	const attr = document.documentElement.dataset.theme;
	if (attr === 'light' || attr === 'dark') return attr;
	return resolvePreferredTheme();
}

function subscribe(callback: () => void): () => void {
	if (typeof window === 'undefined') return () => {};
	const media = window.matchMedia('(prefers-color-scheme: light)');

	const onMediaChange = () => {
		try {
			const stored = window.localStorage.getItem(STORAGE_KEY);
			if (stored === 'light' || stored === 'dark') return;
		} catch {
			// Ignore restricted storage modes.
		}
		document.documentElement.dataset.theme = media.matches ? 'light' : 'dark';
		callback();
	};

	const onStorage = (event: StorageEvent) => {
		if (event.key !== STORAGE_KEY) return;
		const next: Theme =
			event.newValue === 'light' || event.newValue === 'dark'
				? event.newValue
				: media.matches
					? 'light'
					: 'dark';
		document.documentElement.dataset.theme = next;
		callback();
	};

	window.addEventListener(THEME_EVENT, callback);
	window.addEventListener('storage', onStorage);
	media.addEventListener('change', onMediaChange);

	return () => {
		window.removeEventListener(THEME_EVENT, callback);
		window.removeEventListener('storage', onStorage);
		media.removeEventListener('change', onMediaChange);
	};
}

function ThemeGlyph({theme}: {theme: Theme}) {
	if (theme === 'light') {
		return (
			<svg
				className={styles.glyph}
				width={14}
				height={14}
				viewBox="0 0 16 16"
				fill="none"
				aria-hidden="true"
			>
				<circle cx="8" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.5" />
				<path
					d="M8 1.5V3.2M8 12.8V14.5M1.5 8H3.2M12.8 8H14.5M3.4 3.4L4.6 4.6M11.4 11.4L12.6 12.6M12.6 3.4L11.4 4.6M4.6 11.4L3.4 12.6"
					stroke="var(--accent-text)"
					strokeWidth="1.4"
					strokeLinecap="square"
				/>
			</svg>
		);
	}

	return (
		<svg
			className={styles.glyph}
			width={14}
			height={14}
			viewBox="0 0 16 16"
			fill="none"
			aria-hidden="true"
		>
			<path
				d="M12.8 9.9A5.4 5.4 0 0 1 6.1 3.2a5.5 5.5 0 1 0 6.7 6.7Z"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinejoin="miter"
			/>
			<rect x="11.5" y="2.5" width="2" height="2" fill="var(--accent-text)" />
		</svg>
	);
}

export default function ThemeSwitcher({variant = 'header'}: ThemeSwitcherProps) {
	const locale = useLocale();
	const t = useTranslations('a11y');
	const theme = useSyncExternalStore<Theme>(subscribe, getSnapshot, () => 'dark');

	useEffect(() => {
		const target = resolvePreferredTheme();
		if (document.documentElement.dataset.theme !== target) {
			document.documentElement.dataset.theme = target;
			window.dispatchEvent(new Event(THEME_EVENT));
		}
	}, [locale]);

	const toggle = () => {
		const next: Theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = next;
		try {
			window.localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignore storage restrictions.
		}
		window.dispatchEvent(new Event(THEME_EVENT));
	};

	const action = theme === 'dark' ? t('switchToLight') : t('switchToDark');
	const text = theme === 'dark' ? t('themeDark') : t('themeLight');
	// Include visible text in accessible name (WCAG 2.5.3).
	const label = `${text} — ${action}`;

	return (
		<button
			type="button"
			className={`${styles.button} ${variant === 'panel' ? styles.panel : ''}`}
			onClick={toggle}
			aria-label={label}
			aria-pressed={theme === 'light'}
			title={action}
		>
			<ThemeGlyph theme={theme} />
			<span className={styles.label}>{text}</span>
		</button>
	);
}
