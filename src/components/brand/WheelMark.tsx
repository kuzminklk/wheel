type WheelMarkProps = {
	size?: number;
	className?: string;
};

/** Crisp geometric steering-wheel emblem matching favicon.svg. */
export default function WheelMark({size = 24, className}: WheelMarkProps) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 64 64"
			fill="none"
			aria-hidden="true"
			focusable="false"
			className={className}
		>
			<rect x="2" y="2" width="60" height="60" stroke="var(--accent)" strokeWidth="3" />
			<circle cx="32" cy="32" r="19" stroke="currentColor" strokeWidth="4.5" />
			<line
				x1="14"
				y1="30"
				x2="27"
				y2="30"
				stroke="currentColor"
				strokeWidth="4"
				strokeLinecap="square"
			/>
			<line
				x1="37"
				y1="30"
				x2="50"
				y2="30"
				stroke="currentColor"
				strokeWidth="4"
				strokeLinecap="square"
			/>
			<line
				x1="32"
				y1="37"
				x2="32"
				y2="50"
				stroke="currentColor"
				strokeWidth="4"
				strokeLinecap="square"
			/>
			<circle cx="32" cy="32" r="5" fill="var(--accent)" />
		</svg>
	);
}
