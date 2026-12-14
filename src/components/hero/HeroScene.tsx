import type { HeroScene as Scene } from "@/config/homepage";

/** Original, text-free illustrated backdrops in the brand palette. Swap for licensed photography later. */
export function HeroScene({ scene }: { scene: Scene }) {
  return (
    <svg viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14263f" /><stop offset=".55" stopColor="#3b6a8a" /><stop offset="1" stopColor="#f0a356" />
        </linearGradient>
        <linearGradient id="g-campus" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a4f86" /><stop offset="1" stopColor="#7cc8f5" />
        </linearGradient>
        <linearGradient id="g-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#10243e" /><stop offset="1" stopColor="#1882ff" />
        </linearGradient>
        <linearGradient id="g-dunes" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b283c" /><stop offset=".6" stopColor="#c9693a" /><stop offset="1" stopColor="#ffb300" />
        </linearGradient>
        <linearGradient id="g-city" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1626" /><stop offset="1" stopColor="#2c4a6b" />
        </linearGradient>
      </defs>

      {scene === "sea" && (
        <>
          <rect width="1600" height="760" fill="url(#g-sea)" />
          <circle cx="1180" cy="430" r="70" fill="#ffd54a" opacity=".9" />
          <rect y="470" width="1600" height="290" fill="#1f5b78" opacity=".85" />
          <path d="M0 520q100-22 200 0t200 0 200 0 200 0 200 0 200 0 200 0 200 0v240H0z" fill="#2a7a9b" opacity=".8" />
          <path d="M0 600q120-26 240 0t240 0 240 0 240 0 240 0 240 0 160-10v170H0z" fill="#14455f" opacity=".9" />
          <path d="M1100 440h160" stroke="#ffd54a" strokeWidth="4" opacity=".5" />
        </>
      )}
      {scene === "campus" && (
        <>
          <rect width="1600" height="760" fill="url(#g-campus)" />
          <circle cx="1220" cy="260" r="120" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="3" />
          <ellipse cx="1220" cy="260" rx="50" ry="120" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="3" />
          <path d="M1100 260h240" stroke="#fff" strokeOpacity=".3" strokeWidth="3" />
          <rect x="860" y="470" width="640" height="290" fill="#1b283c" />
          <path d="M840 470l340-110 340 110z" fill="#233650" />
          {[900, 990, 1080, 1170, 1260, 1350, 1440].map((x) => <rect key={x} x={x} y="500" width="28" height="200" fill="#1882ff" opacity=".35" />)}
          <rect x="0" y="690" width="1600" height="70" fill="#14263f" />
        </>
      )}
      {scene === "sky" && (
        <>
          <rect width="1600" height="760" fill="url(#g-sky)" />
          {[[260, 520, 1], [760, 610, 0.8], [1240, 470, 1.2], [1480, 640, .7]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity=".18">
              <ellipse cx="0" cy="0" rx="140" ry="36" /><ellipse cx="70" cy="-26" rx="80" ry="34" /><ellipse cx="-60" cy="-20" rx="60" ry="26" />
            </g>
          ))}
          <g transform="translate(1100 220) scale(3.2)">
            <path d="M0 18 74 0 52 62 36 38z" fill="#ffb300" />
            <path d="M36 38 74 0 52 62z" fill="#ff8a00" />
          </g>
          <path d="M600 400q220-30 440-160" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeDasharray="4 14" fill="none" />
        </>
      )}
      {scene === "dunes" && (
        <>
          <rect width="1600" height="760" fill="url(#g-dunes)" />
          <circle cx="1060" cy="400" r="90" fill="#ffd54a" />
          <path d="M0 520q300-120 620-40t520-30 480 70v240H0z" fill="#a8532f" />
          <path d="M0 600q380-100 780-10t820-20v190H0z" fill="#7d3a22" />
          <path d="M0 690q420-60 900 0t700-20v90H0z" fill="#4e2417" />
        </>
      )}
      {scene === "city" && (
        <>
          <rect width="1600" height="760" fill="url(#g-city)" />
          {[
            [820, 300, 70], [910, 220, 60], [980, 350, 80], [1070, 160, 54], [1130, 300, 90], [1230, 250, 66], [1310, 370, 80], [1400, 300, 70], [1480, 400, 90],
          ].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={760 - y} fill="#1b283c" />
              {Array.from({ length: Math.floor((760 - y) / 46) }, (_, r) => (
                <rect key={r} x={x + 12} y={y + 18 + r * 46} width={w - 24} height="8" fill="#ffd54a" opacity={(i + r) % 3 === 0 ? 0.7 : 0.15} />
              ))}
            </g>
          ))}
          <rect y="700" width="1600" height="60" fill="#0c1626" />
        </>
      )}
    </svg>
  );
}
