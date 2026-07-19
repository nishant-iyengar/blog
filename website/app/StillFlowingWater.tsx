const WAVE =
  "M -40 0 q 10 -7 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0";

// Still on the whole, yet always flowing — the wave layers drift endlessly
// while slow ripples rise and dissolve on a calm surface.
export default function StillFlowingWater() {
  return (
    <svg
      viewBox="0 0 240 140"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Still, flowing water"
      className="w-full max-w-[240px] mx-auto"
    >
      <defs>
        <linearGradient id="sfw-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcebe3" />
          <stop offset="55%" stopColor="#2f7d54" />
          <stop offset="100%" stopColor="#0f3d24" />
        </linearGradient>
        <clipPath id="sfw-clip">
          <rect width="240" height="140" rx="10" />
        </clipPath>
      </defs>

      <g clipPath="url(#sfw-clip)">
        <rect width="240" height="140" fill="url(#sfw-depth)" />

        <g fill="none" stroke="#ffffff" strokeLinecap="round">
          <g opacity="0.18" transform="translate(0 46)">
            <path d={WAVE} strokeWidth="2" />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 46;-40 46"
              dur="8s"
              repeatCount="indefinite"
            />
          </g>
          <g opacity="0.12" transform="translate(0 74)">
            <path d={WAVE} strokeWidth="1.6" />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 74;-40 74"
              dur="11s"
              repeatCount="indefinite"
            />
          </g>
          <g opacity="0.1" transform="translate(0 104)">
            <path d={WAVE} strokeWidth="1.4" />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 104;-40 104"
              dur="15s"
              repeatCount="indefinite"
            />
          </g>
        </g>

        <g fill="none" stroke="#ffffff">
          <circle cx="150" cy="58" r="2" strokeWidth="1.5">
            <animate attributeName="r" values="2;30" dur="7s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0" dur="7s" repeatCount="indefinite" />
          </circle>
          <circle cx="150" cy="58" r="2" strokeWidth="1.5">
            <animate attributeName="r" values="2;30" dur="7s" begin="3.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0" dur="7s" begin="3.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="76" cy="92" r="1" strokeWidth="1.2">
            <animate attributeName="r" values="1;22" dur="9s" begin="1.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0" dur="9s" begin="1.5s" repeatCount="indefinite" />
          </circle>
        </g>
      </g>
    </svg>
  );
}
