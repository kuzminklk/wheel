import Link from 'next/link';

export default function GlobalNotFound() {
	return (
		<html lang="ru">
			<body
				style={{
					margin: 0,
					minHeight: '100vh',
					display: 'grid',
					placeItems: 'center',
					background: '#050505',
					color: '#f0f0ee',
					fontFamily: 'system-ui, sans-serif',
					padding: '24px',
				}}
			>
				<main style={{maxWidth: '480px', textAlign: 'left'}}>
					<p
						style={{
							display: 'inline-block',
							padding: '4px 10px',
							background: '#e10613',
							color: '#ffffff',
							fontFamily: 'monospace',
							marginBottom: '16px',
						}}
					>
						[ 404 ]
					</p>
					<h1 style={{margin: '0 0 12px', fontSize: '32px', fontWeight: 500}}>
						Страница не найдена
					</h1>
					<p style={{margin: '0 0 24px', color: '#b6b6bc'}}>
						Вернитесь на главную руль.бел — ремонт и бесплатная диагностика рулевых реек
						в Гродно.
					</p>
					<Link
						href="/ru"
						style={{
							display: 'inline-block',
							padding: '12px 20px',
							background: '#f2f2f0',
							color: '#050505',
							textDecoration: 'none',
							fontWeight: 500,
						}}
					>
						На главную →
					</Link>
				</main>
			</body>
		</html>
	);
}
