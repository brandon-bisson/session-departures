function Bolt({ d, color }: { d: string; color: string }) {
  return (
    <>
      <path d={d} stroke={color} strokeWidth="7" strokeOpacity="0.35" strokeLinejoin="round" />
      <path d={d} stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
    </>
  )
}

const windows = [160, 226, 292, 404, 470, 536, 602]
const wheels = [195, 255, 585, 645]

// fades the track out at the left and right edges
const fadeEdges = {
  maskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
  WebkitMaskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
}

export default function Train({ top = 375 }: { top?: number }) {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 h-[330px]" style={{ top }}>
      {/* ---------- Track ---------- */}
      <div className="absolute inset-x-0 top-[126px]" style={fadeEdges}>
        {/* glow the train sits in */}
        <div className="h-6 bg-[#3b9eff]/10 blur-md" />
        {/* rail */}
        <div className="-mt-3 h-[4px] bg-[#7cc4ff] shadow-[0_0_18px_#3b9eff]" />
        {/* sleepers */}
        <div
          className="h-[10px]"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, rgba(124,196,255,0.55) 0 6px, transparent 6px 34px)',
          }}
        />
        {/* track bed */}
        <div className="h-[2px] bg-[#ffc247]/70 shadow-[0_0_14px_#ffc247]" />
      </div>

      {/* ---------- Shocks from the track down to the cards ---------- */}
      <svg className="absolute inset-x-0 top-[146px] h-[170px] w-full" viewBox="0 0 1280 170" preserveAspectRatio="none" fill="none">
        <g className="flicker"><Bolt d="M260 0 L285 40 L250 75 L290 120 L265 170" color="#3b9eff" /></g>
        <g className="flicker" style={{ animationDelay: '0.9s' }}><Bolt d="M640 0 L620 45 L660 80 L630 130 L650 170" color="#a87bff" /></g>
        <g className="flicker" style={{ animationDelay: '1.7s' }}><Bolt d="M1020 0 L1045 40 L1010 80 L1040 125 L1020 170" color="#ffc247" /></g>
      </svg>

      {/* ---------- The moving bullet train ---------- */}
      <div className="train-run absolute left-0 top-0 w-[960px]">
        <svg viewBox="0 0 960 132" className="w-full" fill="none">
          {/* light trails */}
          <path className="animate-flow" d="M0 62 H130" stroke="#3b9eff" strokeWidth="3" strokeDasharray="40 12" />
          <path className="animate-flow" d="M20 86 H130" stroke="#ffc247" strokeWidth="2" strokeDasharray="26 12" />
          <path className="animate-flow" d="M40 108 H130" stroke="#a87bff" strokeWidth="2" strokeDasharray="20 10" />

          {/* body with sloped nose */}
          <path
            d="M130 112 V40 C130 30 138 22 150 22 H700 C790 22 880 56 930 92 C944 102 940 112 924 112 Z"
            fill="#101a38"
            stroke="#7cc4ff"
            strokeWidth="2"
            style={{ filter: 'drop-shadow(0 0 10px #3b9eff)' }}
          />
          <path d="M150 22 H700 C760 22 820 38 868 60" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
          <path d="M400 22 L420 8 L440 22 M420 8 H470" stroke="#9fb3d8" strokeWidth="2" />

          {windows.map((x) => (
            <rect key={x} x={x} y="40" width="54" height="24" rx="5" fill="#ffd27a" />
          ))}
          <rect x="370" y="36" width="20" height="58" rx="3" stroke="#7cc4ff" strokeWidth="1.5" />
          <line x1="365" y1="22" x2="365" y2="112" stroke="#060a1a" strokeWidth="3" />
          <path d="M690 38 H740 C790 40 830 56 858 74 H690 Z" fill="#7cc4ff" fillOpacity="0.85" />

          <path d="M130 80 H760 C820 80 880 92 920 104" stroke="#2fe0c8" strokeWidth="5" />
          <path d="M130 92 H760 C810 92 860 100 900 110" stroke="#ffc247" strokeWidth="2" />

          {/* bogies */}
          <rect x="170" y="108" width="110" height="12" rx="4" fill="#1b2748" />
          <rect x="560" y="108" width="110" height="12" rx="4" fill="#1b2748" />

          {/* spinning wheels sitting on the rail */}
          {wheels.map((cx) => (
            <g key={cx} className="wheel-spin">
              <circle cx={cx} cy="122" r="9" fill="#0b1222" stroke="#7cc4ff" strokeWidth="1.5" />
              <path d={`M${cx - 9} 122 H${cx + 9} M${cx} 113 V131`} stroke="#7cc4ff" strokeWidth="1.2" />
            </g>
          ))}

          {/* headlight + beam */}
          <path d="M922 100 L960 90 L960 112 Z" fill="#ffffff" fillOpacity="0.25" />
          <circle cx="918" cy="100" r="5" fill="#ffffff" style={{ filter: 'drop-shadow(0 0 10px #ffffff)' }} />
        </svg>
      </div>
    </div>
  )
}
