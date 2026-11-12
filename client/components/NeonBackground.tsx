import Train from './Train.tsx'
import SpeedLines from './SpeedLines.tsx'
import Atmosphere from './Atmosphere.tsx'

// AI lens: tilted glowing rings behind the heading
function Lens() {
	return (
		<div className="absolute left-1/2 top-16 -translate-x-1/2 [perspective:900px]">
			<div className="lens-spin relative h-[560px] w-[560px] [transform-style:preserve-3d]">
				<div className="absolute inset-0 rounded-full border-2 border-[#3b9eff]/40 shadow-[0_0_40px_rgba(59,158,255,0.35)]" />
				<div className="absolute inset-[60px] rounded-full border border-dashed border-[#a87bff]/60" />
				<div className="absolute inset-[130px] rounded-full border border-[#2fe0c8]/50 shadow-[0_0_30px_rgba(47,224,200,0.3)]" />
				<div className="absolute inset-[205px] rounded-full border-2 border-dotted border-[#ffc247]/50" />
			</div>
		</div>
	)
}

// Floating wireframe cube
function Cube() {
	const s = 70
	const faces = [
		'rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)',
		'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)',
	]
	return (
		<div className="absolute right-[8%] top-40 [perspective:600px]">
			<div className="cube-spin relative [transform-style:preserve-3d]" style={{ width: s, height: s }}>
				{faces.map((f) => (
					<div
						key={f}
						className="absolute inset-0 border border-[#a87bff]/70 bg-[#a87bff]/5 shadow-[0_0_14px_rgba(168,123,255,0.35)]"
						style={{ transform: `${f} translateZ(${s / 2}px)` }}
					/>
				))}
			</div>
		</div>
	)
}

export default function NeonBackground() {
	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
			  {/* Sky: nebula glow, stars and neon mountains – behind everything */}
      <Atmosphere />

      {/* Speed streaks */}
      <SpeedLines />

			<Lens />
			<Cube />

			{/* Neural network */}
			<svg className="absolute bottom-48 left-4 h-[300px] w-[320px]" viewBox="0 0 320 300" fill="none">
				<g stroke="rgba(168,123,255,0.35)" strokeWidth="1">
					<path d="M30 60 L140 40 M30 60 L140 150 M30 60 L140 250 M30 150 L140 40 M30 150 L140 150 M30 150 L140 250 M30 240 L140 40 M30 240 L140 150 M30 240 L140 250" />
					<path d="M140 40 L270 100 M140 40 L270 200 M140 150 L270 100 M140 150 L270 200 M140 250 L270 100 M140 250 L270 200" />
				</g>
				<g fill="#a87bff">
					<circle cx="30" cy="60" r="5" />
					<circle className="animate-pulse" cx="30" cy="150" r="5" />
					<circle cx="30" cy="240" r="5" />
					<circle className="animate-pulse" cx="140" cy="40" r="6" />
					<circle cx="140" cy="150" r="6" />
					<circle className="animate-pulse" cx="140" cy="250" r="6" />
				</g>
				<circle className="animate-pulse" cx="270" cy="100" r="7" fill="#2fe0c8" />
				<circle cx="270" cy="200" r="7" fill="#3b9eff" />
			</svg>

			{/* Flowing streams */}
			<svg className="absolute inset-0 h-full w-full" viewBox="0 0 1280 900" preserveAspectRatio="none" fill="none">
				<path d="M120 400 C 160 520, 60 600, 213 640 S 420 700, 497 640 S 700 580, 781 640 S 1000 700, 1065 640 S 1240 560, 1280 600" stroke="rgba(168,123,255,0.2)" strokeWidth="9" />
				<path className="animate-flow" d="M120 400 C 160 520, 60 600, 213 640 S 420 700, 497 640 S 700 580, 781 640 S 1000 700, 1065 640 S 1240 560, 1280 600" stroke="#a87bff" strokeWidth="1.6" strokeDasharray="14 18" />
				<path d="M0 720 C 180 680, 300 680, 497 690 S 900 660, 1065 690 S 1220 730, 1280 690" stroke="rgba(47,224,200,0.16)" strokeWidth="7" />
				<path className="animate-flow" d="M0 720 C 180 680, 300 680, 497 690 S 900 660, 1065 690 S 1220 730, 1280 690" stroke="#2fe0c8" strokeWidth="1.4" strokeDasharray="8 14" />
				<circle className="animate-pulse" cx="213" cy="640" r="4" fill="#a87bff" />
				<circle className="animate-pulse" cx="781" cy="640" r="4" fill="#a87bff" />
				<circle cx="497" cy="690" r="4" fill="#2fe0c8" />
			</svg>

			{/* 🚄 The train */}
			<Train />

			{/* Moving 3D grid floor */}
			<div className="absolute inset-x-0 bottom-0 h-64 overflow-hidden [perspective:500px]">
				<div
					className="floor-move absolute -inset-x-1/2 -bottom-28 h-[520px] origin-bottom [transform:rotateX(72deg)]"
					style={{
						backgroundImage:
							'repeating-linear-gradient(90deg, rgba(59,158,255,0.3) 0 1px, transparent 1px 64px), repeating-linear-gradient(0deg, rgba(59,158,255,0.3) 0 1px, transparent 1px 64px)',
					}}
				/>
			</div>
			<div className="absolute inset-x-0 bottom-64 h-px bg-[#3b9eff]/60 shadow-[0_0_18px_rgba(59,158,255,0.7)]" />
		</div>
	)
}
