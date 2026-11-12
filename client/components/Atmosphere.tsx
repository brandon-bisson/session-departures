// Stars in fixed positions (worked out from their number, so they don't jump around)
const stars = Array.from({ length: 45 }, (_, i) => ({
	left: `${(i * 37 + 11) % 100}%`,
	top: `${(i * 53 + 7) % 60}%`,
	size: i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1,
	delay: `${(i % 9) * 0.4}s`,
}))

// One stretch of mountains, drawn twice side by side so it can scroll forever
const ridge =
	'M0 120 L80 70 L130 95 L210 30 L260 60 L320 45 L400 90 L470 20 L540 75 L600 55 L680 95 L760 35 L830 70 L900 50 L960 120 Z'

export default function Atmosphere({ mountainsTop = 385 }: { mountainsTop?: number }) {
	return (
		<div aria-hidden="true" className="absolute inset-0 overflow-hidden">
			{/* Nebula glows */}
			<div className="absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-[#6d28d9]/25 blur-[120px]" />
			<div className="absolute -right-32 top-20 h-[560px] w-[560px] rounded-full bg-[#1d4ed8]/25 blur-[120px]" />
			<div className="absolute bottom-0 left-1/3 h-[520px] w-[720px] rounded-full bg-[#0f766e]/20 blur-[130px]" />

			{/* Starfield */}
			{stars.map((s, i) => (
				<span
					key={i}
					className="twinkle absolute rounded-full bg-white"
					style={{
						left: s.left,
						top: s.top,
						width: s.size,
						height: s.size,
						animationDelay: s.delay,
						boxShadow: s.size > 2 ? '0 0 6px #b3dcff' : undefined,
					}}
				/>
			))}

			{/* Neon mountain range behind the train, scrolling slowly */}
			<div className="absolute inset-x-0 h-[120px] overflow-hidden" style={{ top: mountainsTop }}>
				<div className="mountains-scroll flex h-full w-[200%]">
					{[0, 1].map((n) => (
						<svg key={n} viewBox="0 0 960 120" preserveAspectRatio="none" className="h-full w-1/2" fill="none">
							<path d={ridge} fill="#0a1230" />
							<path
								d={ridge.replace(' Z', '')}
								stroke="#3b9eff"
								strokeOpacity="0.7"
								strokeWidth="2"
								style={{ filter: 'drop-shadow(0 0 6px #3b9eff)' }}
							/>
							{/* snow caps */}
							<path
								d="M195 42 L210 30 L226 42 M455 32 L470 20 L486 32 M745 47 L760 35 L776 47"
								stroke="#ffffff"
								strokeOpacity="0.8"
								strokeWidth="2"
							/>
						</svg>
					))}
				</div>
			</div>
		</div>
	)
}
