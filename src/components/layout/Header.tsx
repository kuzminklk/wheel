'use client';

import {useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {mainNav, site} from '@/lib/site';
import WheelMark from '@/components/brand/WheelMark';
import LocaleSwitcher from './LocaleSwitcher';
import ThemeSwitcher from './ThemeSwitcher';
import styles from './Header.module.css';

export default function Header() {
	const tNav = useTranslations('nav');
	const tMeta = useTranslations('meta');
	const tA11y = useTranslations('a11y');
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		if (!menuOpen) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setMenuOpen(false);
		};
		document.body.style.overflow = 'hidden';
		window.addEventListener('keydown', onKey);
		return () => {
			document.body.style.overflow = '';
			window.removeEventListener('keydown', onKey);
		};
	}, [menuOpen]);

	return (
		<>
			<header className={styles.header}>
				<div className={`container ${styles.inner}`}>
					<div className={styles.left}>
						<Link
							href="/"
							className={styles.brand}
							aria-label={tA11y('homeLink')}
							onClick={() => setMenuOpen(false)}
						>
							<WheelMark size={24} />
							<span>{tMeta('wordmark')}</span>
						</Link>
						<span
							className={`${styles.divider} ${styles.desktopOnly}`}
							aria-hidden="true"
						/>
						<div className={styles.desktopOnly}>
							<LocaleSwitcher />
						</div>
					</div>

					<nav className={styles.nav} aria-label={tA11y('mainNav')}>
						{mainNav.map((item) => (
							<Link key={item.key} href={item.href} className={styles.navLink}>
								{tNav(item.key)}
							</Link>
						))}
					</nav>

					<div className={styles.right}>
						<a href={site.telHref} className={styles.phone}>
							{site.phoneDisplay}
						</a>
						<div className={styles.desktopOnly}>
							<ThemeSwitcher variant="header" />
						</div>
						<Link
							href="/#booking"
							className={`btn btn-primary btn-sm ${styles.desktopOnly}`}
						>
							{tNav('cta')}
						</Link>
						<button
							type="button"
							className={styles.menuToggle}
							aria-expanded={menuOpen}
							aria-controls="mobile-menu-drawer"
							aria-label={menuOpen ? tA11y('closeMenu') : tA11y('openMenu')}
							onClick={() => setMenuOpen((prev) => !prev)}
						>
							{menuOpen ? (
								<svg
									width={18}
									height={18}
									viewBox="0 0 18 18"
									fill="none"
									aria-hidden="true"
								>
									<path
										d="M3 3L15 15M15 3L3 15"
										stroke="currentColor"
										strokeWidth="1.6"
										strokeLinecap="square"
									/>
								</svg>
							) : (
								<svg
									width={18}
									height={18}
									viewBox="0 0 18 18"
									fill="none"
									aria-hidden="true"
								>
									<path
										d="M2 4.5H16M2 9H16M2 13.5H16"
										stroke="currentColor"
										strokeWidth="1.6"
										strokeLinecap="square"
									/>
								</svg>
							)}
						</button>
					</div>
				</div>
			</header>

			{menuOpen && (
				<div
					id="mobile-menu-drawer"
					className={styles.drawer}
					role="dialog"
					aria-modal="true"
				>
					<nav className={styles.drawerNav} aria-label={tA11y('mainNav')}>
						{mainNav.map((item) => (
							<Link
								key={item.key}
								href={item.href}
								className={styles.drawerLink}
								onClick={() => setMenuOpen(false)}
							>
								<span>{tNav(item.key)}</span>
								<span className="mono" aria-hidden="true">
									→
								</span>
							</Link>
						))}
					</nav>

					<div className={styles.drawerMeta}>
						<div className={styles.drawerRow}>
							<LocaleSwitcher onSelect={() => setMenuOpen(false)} />
							<a href={site.telHref} className={styles.drawerPhone}>
								{site.phoneDisplay}
							</a>
						</div>
						<ThemeSwitcher variant="panel" />
						<Link
							href="/#booking"
							className="btn btn-accent"
							onClick={() => setMenuOpen(false)}
						>
							{tNav('cta')}
						</Link>
					</div>
				</div>
			)}
		</>
	);
}
