export type CreditEntry = {
	id: string;
	assetPath: string;
	subjectKey: string;
	author: string;
	authorUrl: string;
	sourceName: string;
	sourceUrl: string;
	license: string;
	licenseUrl: string;
	treatmentKey: string;
};

export const imageCredits: CreditEntry[] = [
	{
		id: 'hero-rack',
		assetPath: '/images/hero-rack-dark.webp · /images/hero-rack-light.webp',
		subjectKey: 'heroRack',
		author: 'Рейки.бел (Partner Service)',
		authorUrl: 'https://xn--e1agce1a.xn--90ais/',
		sourceName: 'рейки.бел',
		sourceUrl: 'https://xn--e1agce1a.xn--90ais/',
		license: 'Partner-shared service material',
		licenseUrl: 'https://xn--e1agce1a.xn--90ais/',
		treatmentKey: 'rackCutout',
	},
	{
		id: 'plate-diagnostics',
		assetPath: '/images/plate-diagnostics.webp',
		subjectKey: 'diagnosticsBench',
		author: 'Рейки.бел (Partner Service)',
		authorUrl: 'https://xn--e1agce1a.xn--90ais/',
		sourceName: 'рейки.бел',
		sourceUrl: 'https://xn--e1agce1a.xn--90ais/',
		license: 'Partner-shared service material',
		licenseUrl: 'https://xn--e1agce1a.xn--90ais/',
		treatmentKey: 'crimsonDuotone',
	},
	{
		id: 'plate-steering',
		assetPath: '/images/plate-steering.webp',
		subjectKey: 'bmwWheel',
		author: 'Christian Wiediger',
		authorUrl: 'https://unsplash.com/@christianw',
		sourceName: 'Unsplash',
		sourceUrl: 'https://unsplash.com/photos/black-bmw-car-steering-wheel-O84_bYe3idQ',
		license: 'Unsplash License',
		licenseUrl: 'https://unsplash.com/license',
		treatmentKey: 'crimsonDuotone',
	},
	{
		id: 'plate-chassis',
		assetPath: '/images/plate-chassis.webp',
		subjectKey: 'audiBrake',
		author: 'serjan midili',
		authorUrl: 'https://unsplash.com/@s_midili',
		sourceName: 'Unsplash',
		sourceUrl: 'https://unsplash.com/photos/black-and-silver-round-metal-TLN3xVy3WVM',
		license: 'Unsplash License',
		licenseUrl: 'https://unsplash.com/license',
		treatmentKey: 'crimsonDuotone',
	},
	{
		id: 'plate-wheel-play',
		assetPath: '/images/plate-wheel-play.webp',
		subjectKey: 'mbWheel',
		author: 'Frank Albrecht',
		authorUrl: 'https://unsplash.com/@shotaspot',
		sourceName: 'Unsplash',
		sourceUrl: 'https://unsplash.com/photos/mercedes-benz-steering-wheel-9C-S-MFoVlw',
		license: 'Unsplash License',
		licenseUrl: 'https://unsplash.com/license',
		treatmentKey: 'crimsonDuotone',
	},
	{
		id: 'plate-gauge',
		assetPath: '/images/plate-gauge.webp',
		subjectKey: 'tachometer',
		author: 'Chris Liverani',
		authorUrl: 'https://unsplash.com/@chrisliverani',
		sourceName: 'Unsplash',
		sourceUrl: 'https://unsplash.com/photos/white-and-blue-analog-tachometer-gauge-HUJDz6CJEaM',
		license: 'Unsplash License',
		licenseUrl: 'https://unsplash.com/license',
		treatmentKey: 'crimsonDuotone',
	},
	{
		id: 'plate-hydraulics',
		assetPath: '/images/plate-hydraulics.webp',
		subjectKey: 'engineBay',
		author: 'Tim Meyer',
		authorUrl: 'https://unsplash.com/@timmeyer',
		sourceName: 'Unsplash',
		sourceUrl: 'https://unsplash.com/photos/vehicle-engine-bay-4guIWZBUE7k',
		license: 'Unsplash License',
		licenseUrl: 'https://unsplash.com/license',
		treatmentKey: 'crimsonDuotone',
	},
];
