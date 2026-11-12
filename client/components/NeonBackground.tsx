export default function NeonBackground() {
	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
			{/* Wireframe globe with spinning orbit */}
			<div className="absolute -right-28 top-24 h-[420px] w-[420px] rounded-full border border-[#3b9eff]/40 shadow-[0_0_60px_rgba(59,158,255,0.18)]">
				<div className="absolute inset-y-0 left-1/2 w-[46%] -translate-x-1/2 rounded-full border border-[#3b9eff]/30" />
				<div className="absolute inset-y-0 left-1/2 w-[80%] -translate-x-1/2 rounded-full border border-[#3b9eff]/20" />
				<div className="absolute inset-x-0 top-1/2 h-[40%] -translate-y-1/2 rounded-full border border-[#3b9eff]/25" />
				<div className="absolute inset-x-0 top-1/2 h-[78%] -translate-y-1/2 rounded-full border border-[#3b9eff]/20" />
				<div className="absolute -inset-8 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-[#a87bff]/50" />
				<div className="absolute -inset-16 animate-[spin_60s_linear_infinite_reverse] rounded-full border border-dotted border-[#2fe0c8]/30" />
			</div>

			{/* AI chip */}
			<div className="absolute left-16 top-40 flex h-20 w-20 items-center justify-center rounded-lg border border-[#3b9eff]/50 shadow-[0_0_24px_rgba(59,158,255,0.3)]">
				<span className="text-sm font-semibold tracking-widest text-[#3b9eff]/80">AI</span>
				{/* chip pins */}
				<div className="absolute -top-3 left-3 right-3 flex justify-between">
					{[0, 1, 2, 3].map((i) => <span key={i} className="h-3 w-px bg-[#3b9eff]/50" />)}
				</div>
				<div className="absolute -bottom-3 left-3 right-3 flex justify-between">
					{[0, 1, 2, 3].map((i) => <span key={i} className="h-3 w-px bg-[#3b9eff]/50" />)}
				</div>
				<div className="absolute -left-3 bottom-3 top-3 flex flex-col justify-between">
					{[0, 1, 2, 3].map((i) => <span key={i} className="h-px w-3 bg-[#3b9eff]/50" />)}
				</div>
				<div className="absolute -right-3 bottom-3 top-3 flex flex-col justify-between">
					{[0, 1, 2, 3].map((i) => <span key={i} className="h-px w-3 bg-[#3b9eff]/50" />)}
				</div>
			</div>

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
				<path d="M220 280 C 380 300, 420 210, 640 230 S 900 300, 1010 250" stroke="rgba(59,158,255,0.18)" strokeWidth="8" />
				<path className="animate-flow" d="M220 280 C 380 300, 420 210, 640 230 S 900 300, 1010 250" stroke="#3b9eff" strokeWidth="1.6" strokeDasharray="10 16" />
				<path d="M120 400 C 160 520, 60 600, 213 640 S 420 700, 497 640 S 700 580, 781 640 S 1000 700, 1065 640 S 1240 560, 1280 600" stroke="rgba(168,123,255,0.2)" strokeWidth="9" />
				<path className="animate-flow" d="M120 400 C 160 520, 60 600, 213 640 S 420 700, 497 640 S 700 580, 781 640 S 1000 700, 1065 640 S 1240 560, 1280 600" stroke="#a87bff" strokeWidth="1.6" strokeDasharray="14 18" />
				<path d="M0 520 C 180 470, 300 470, 497 460 S 900 440, 1065 470 S 1220 520, 1280 470" stroke="rgba(47,224,200,0.16)" strokeWidth="7" />
				<path className="animate-flow" d="M0 520 C 180 470, 300 470, 497 460 S 900 440, 1065 470 S 1220 520, 1280 470" stroke="#2fe0c8" strokeWidth="1.4" strokeDasharray="8 14" />
				<path className="animate-flow" d="M1010 250 C 1100 330, 1150 360, 1180 420" stroke="#ffc247" strokeWidth="1.4" strokeDasharray="6 12" />
				<path d="M136 200 H220 V280" stroke="rgba(59,158,255,0.35)" />
				<circle className="animate-pulse" cx="220" cy="280" r="4.5" fill="#3b9eff" />
				<circle cx="640" cy="230" r="4" fill="#3b9eff" />
				<circle className="animate-pulse" cx="1010" cy="250" r="5" fill="#3b9eff" />
				<circle cx="497" cy="460" r="4" fill="#2fe0c8" />
				<circle className="animate-pulse" cx="1065" cy="470" r="4" fill="#2fe0c8" />
				<circle cx="213" cy="640" r="4" fill="#a87bff" />
				<circle className="animate-pulse" cx="781" cy="640" r="4" fill="#a87bff" />
				<circle cx="1180" cy="420" r="4" fill="#ffc247" />
			</svg>
		</div>
	);
}
