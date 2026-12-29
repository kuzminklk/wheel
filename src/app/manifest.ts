import type {MetadataRoute} from 'next';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'руль.бел — Ремонт рулевых реек в Гродно',
		short_name: 'руль.бел',
		description: 'Ремонт и бесплатная диагностика рулевых реек в Гродно. Гарантия 6 месяцев.',
		start_url: '/ru',
		display: 'standalone',
		background_color: '#050505',
		theme_color: '#e10613',
		icons: [
			{
				src: '/icon.png',
				sizes: '512x512',
				type: 'image/png',
			},
			{
				src: '/apple-icon.png',
				sizes: '180x180',
				type: 'image/png',
			},
		],
	};
}
