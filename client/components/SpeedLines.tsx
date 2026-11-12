const lines = [
	{ top: '8%', width: 220, dur: 1.4, delay: 0, color: '#3b9eff' },
	{ top: '14%', width: 140, dur: 1.9, delay: 0.6, color: '#a87bff' },
	{ top: '22%', width: 260, dur: 1.2, delay: 0.3, color: '#7cc4ff' },
	{ top: '29%', width: 180, dur: 1.7, delay: 1.1, color: '#2fe0c8' },
	{ top: '36%', width: 300, dur: 1.0, delay: 0.2, color: '#3b9eff' },
	{ top: '41%', width: 160, dur: 1.5, delay: 0.9, color: '#ffc247' },
	{ top: '48%', width: 240, dur: 1.3, delay: 0.5, color: '#7cc4ff' },
	{ top: '55%', width: 200, dur: 1.8, delay: 1.4, color: '#a87bff' },
	{ top: '63%', width: 280, dur: 1.1, delay: 0.1, color: '#3b9eff' },
	{ top: '71%', width: 150, dur: 1.6, delay: 0.7, color: '#2fe0c8' },
	{ top: '79%', width: 220, dur: 1.4, delay: 1.2, color: '#7cc4ff' },
	{ top: '88%', width: 190, dur: 1.9, delay: 0.4, color: '#ffc247' },
]

export default function SpeedLines() {
	return (
		<div aria-hidden="true" className="absolute inset-0 overflow-hidden">
			{lines.map((line, i) => (
				<span
					key={i}
					className="speed-line absolute left-0 h-px opacity-60"
					style={{
						top: line.top,
						width: line.width,
						animationDuration: `${line.dur}s`,
						animationDelay: `${line.delay}s`,
						background: `linear-gradient(90deg, ${line.color}, transparent)`,
						boxShadow: `0 0 6px ${line.color}`,
					}}
				/>
			))}
		</div>
	)
}
